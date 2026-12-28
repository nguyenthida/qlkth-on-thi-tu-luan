// Ứng dụng Ôn & Thi Tự Luận môn Quản lý Kinh tế hộ và Trang trại (QLKTH)
(() => {
  'use strict';

  const STORAGE_MASTERED = 'qlkth_mastered_ids_v1';
  const STORAGE_HISTORY = 'qlkth_exam_history_v1';
  const STORAGE_DRAFT_PREFIX = 'qlkth_draft_';

  const state = {
    currentView: 'outline',
    activeChapter: 'all',
    searchQuery: '',
    statusFilter: 'all',
    flashMode: false,
    examTagFilter: 'all',
    mastered: loadJSON(STORAGE_MASTERED, []),
    history: loadJSON(STORAGE_HISTORY, []),
    generatedExam: null,
    activeExam: null,
    examSubmitted: false,
    timerInterval: null,
    timerSecondsLeft: 0,
    timerPaused: false,
    timerStartedAt: null
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  // =========================================================
  // 1. Dark Mode Two-State Toggle (Modern Web Guidance)
  // =========================================================
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const btn = document.getElementById('theme-toggle');
    if (!meta || !btn) return;

    const getSystemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
    const getStored = () => {
      try { return localStorage.getItem('color-scheme'); } catch { return null; }
    };

    btn.addEventListener('click', () => {
      const stored = getStored();
      const systemScheme = getSystemDark() ? 'dark' : 'light';
      const currentRendered = stored || systemScheme;
      const target = currentRendered === 'dark' ? 'light' : 'dark';

      try {
        if (target !== systemScheme) {
          localStorage.setItem('color-scheme', target);
          meta.content = target;
        } else {
          localStorage.removeItem('color-scheme');
          meta.content = 'light dark';
        }
      } catch {
        meta.content = target;
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'color-scheme') {
        meta.content = e.newValue ?? 'light dark';
      }
    });
  }

  // =========================================================
  // 2. Navigation between Views
  // =========================================================
  function switchView(viewId) {
    state.currentView = viewId;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.hidden = sec.id !== `view-${viewId}`;
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      if (btn.dataset.view === viewId) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
    if (viewId !== 'exam-room') {
      stopTimer();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNav() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.view);
        if (btn.dataset.view === 'history') renderHistory();
        if (btn.dataset.view === 'exams') renderExamGrid();
      });
    });
  }

  // =========================================================
  // 3. Progress Bar & Mastered Count
  // =========================================================
  function updateProgressUI() {
    const total = window.QLKTH_QUESTIONS.length;
    const count = state.mastered.length;
    const elCount = document.getElementById('mastered-count');
    const elBar = document.getElementById('mastered-bar');
    const elHistCount = document.getElementById('history-count');
    if (elCount) elCount.textContent = String(count);
    if (elBar) elBar.style.inlineSize = `${Math.round((count / total) * 100)}%`;
    if (elHistCount) elHistCount.textContent = String(state.history.length);
  }

  // =========================================================
  // 4. Outline View (49 Questions + Accordion + Search)
  // =========================================================
  function renderChapterPills() {
    const container = document.getElementById('chapter-pills');
    container.innerHTML = window.QLKTH_CHAPTERS.map((ch) => `
      <button type="button" class="pill ${state.activeChapter === ch.id ? 'active' : ''}" data-chapter="${ch.id}">
        ${ch.short}
      </button>
    `).join('');

    container.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activeChapter = pill.dataset.chapter;
        renderChapterPills();
        renderOutlineList();
      });
    });
  }

  function getFilteredQuestions() {
    const qNorm = normalizeText(state.searchQuery.trim());
    return window.QLKTH_QUESTIONS.filter((item) => {
      if (state.activeChapter !== 'all' && item.chapter !== state.activeChapter) return false;
      const isMastered = state.mastered.includes(item.id);
      if (state.statusFilter === 'mastered' && !isMastered) return false;
      if (state.statusFilter === 'unmastered' && isMastered) return false;
      if (state.statusFilter === 'important' && item.difficulty === 'Cơ bản') return false;

      if (qNorm) {
        const hay = normalizeText(`${item.number} ${item.title} ${item.subtopic} ${item.keywords.join(' ')} ${item.outline.join(' ')}`);
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function syncToggleAllButton() {
    const list = document.getElementById('outline-list');
    const btn = document.getElementById('toggle-all-btn');
    if (!list || !btn) return;
    const items = list.querySelectorAll(':scope > details');
    const allOpen = items.length > 0 && Array.prototype.every.call(items, (d) => d.open);
    btn.setAttribute('aria-expanded', String(allOpen));
  }

  function renderOutlineList() {
    const list = document.getElementById('outline-list');
    const countEl = document.getElementById('outline-count');
    const filtered = getFilteredQuestions();
    countEl.textContent = `Hiển thị ${filtered.length} / ${window.QLKTH_QUESTIONS.length} câu hỏi`;

    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.</div>`;
      syncToggleAllButton();
      return;
    }

    list.innerHTML = filtered.map((item) => {
      const isMastered = state.mastered.includes(item.id);
      const diffClass = item.difficulty === 'Cơ bản' ? 'badge-diff-base' : 'badge-diff-high';
      return `
        <details class="question-card ${isMastered ? 'is-mastered' : ''}" data-qid="${item.id}">
          <summary>
            <div class="summary-body">
              <div class="summary-meta">
                <span class="badge badge-chapter">${item.number}</span>
                <span class="badge ${diffClass}">${item.difficulty}</span>
                <span class="muted">${item.subtopic}</span>
                ${isMastered ? '<span class="badge badge-mastered">✓ Đã thuộc</span>' : ''}
              </div>
              <span class="summary-title">${item.title}</span>
            </div>
          </summary>
          <div class="question-content">
            <div class="keywords-row">
              ${item.keywords.map((kw) => `<span class="keyword-tag"># ${kw}</span>`).join('')}
            </div>
            <div class="quick-outline">
              <p class="quick-outline-title">📌 Dàn ý nhớ nhanh khi đi thi:</p>
              <ul>
                ${item.outline.map((o) => `<li>${o}</li>`).join('')}
              </ul>
            </div>
            <div class="full-answer">${item.answerHtml}</div>
            <div class="question-footer">
              <label class="mastered-label">
                <input type="checkbox" class="mastered-checkbox" data-qid="${item.id}" ${isMastered ? 'checked' : ''}>
                <span>Đánh dấu đã thuộc câu này</span>
              </label>
              <button type="button" class="btn btn-secondary btn-sm reveal-btn" data-qid="${item.id}">
                👁️ Hiện / Ẩn đáp án chi tiết
              </button>
            </div>
          </div>
        </details>
      `;
    }).join('');

    list.querySelectorAll('.mastered-checkbox').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        const id = e.target.dataset.qid;
        if (e.target.checked) {
          if (!state.mastered.includes(id)) state.mastered.push(id);
        } else {
          state.mastered = state.mastered.filter((x) => x !== id);
        }
        saveJSON(STORAGE_MASTERED, state.mastered);
        updateProgressUI();
        const card = list.querySelector(`details[data-qid="${id}"]`);
        if (card) {
          card.classList.toggle('is-mastered', e.target.checked);
          const meta = card.querySelector('.summary-meta');
          const existing = meta.querySelector('.badge-mastered');
          if (e.target.checked && !existing) {
            meta.insertAdjacentHTML('beforeend', '<span class="badge badge-mastered">✓ Đã thuộc</span>');
          } else if (!e.target.checked && existing) {
            existing.remove();
          }
        }
      });
    });

    list.querySelectorAll('.reveal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = list.querySelector(`details[data-qid="${btn.dataset.qid}"]`);
        if (card) card.classList.toggle('reveal-answer');
      });
    });

    syncToggleAllButton();
  }

  function initOutlineControls() {
    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderOutlineList();
    });

    document.getElementById('status-filter').addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      renderOutlineList();
    });

    document.getElementById('flash-mode-toggle').addEventListener('change', (e) => {
      state.flashMode = e.target.checked;
      document.body.classList.toggle('flash-mode', state.flashMode);
    });

    document.getElementById('toggle-all-btn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const expand = btn.getAttribute('aria-expanded') !== 'true';
      document.querySelectorAll('#outline-list > details').forEach((d) => {
        d.open = expand;
      });
      syncToggleAllButton();
    });

    document.getElementById('outline-list').addEventListener('toggle', () => {
      syncToggleAllButton();
    }, { capture: true });
  }

  // =========================================================
  // 5. 15 Preset 3-Question Exams Grid
  // =========================================================
  function getBestScoreForExam(examId) {
    const records = state.history.filter((h) => h.examId === examId);
    if (!records.length) return null;
    return Math.max(...records.map((r) => r.score));
  }

  function renderExamGrid() {
    const grid = document.getElementById('exam-grid');
    const filtered = window.QLKTH_EXAMS.filter((ex) => {
      if (state.examTagFilter === 'all') return true;
      if (state.examTagFilter === 'Chuyên sâu') return ex.tag.startsWith('Chuyên sâu');
      return ex.tag === state.examTagFilter;
    });

    grid.innerHTML = filtered.map((ex) => {
      const best = getBestScoreForExam(ex.id);
      return `
        <article class="exam-card">
          <div class="exam-card-top">
            <span class="exam-code">${ex.code}</span>
            <span class="badge badge-chapter">${ex.tag}</span>
          </div>
          <h3>${ex.title}</h3>
          <p class="exam-focus">Trọng tâm: ${ex.focus}${best !== null ? ` · <strong>Cao nhất: ${best.toFixed(2)}/10</strong>` : ''}</p>
          <ol class="exam-preview-list">
            ${ex.questions.map((q) => `<li><strong>(${q.points}đ)</strong> ${stripHtml(q.prompt).slice(0, 88)}…</li>`).join('')}
          </ol>
          <div class="exam-card-actions">
            <button type="button" class="btn btn-primary btn-sm start-exam-btn" data-exam-id="${ex.id}">✍️ Thi thử (${ex.duration}p)</button>
            <button type="button" class="btn btn-secondary btn-sm review-exam-btn" data-exam-id="${ex.id}">📖 Xem đề &amp; Đáp án</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.start-exam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = window.QLKTH_EXAMS.find((e) => e.id === btn.dataset.examId);
        if (ex) openExamRoom(ex, false);
      });
    });

    grid.querySelectorAll('.review-exam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = window.QLKTH_EXAMS.find((e) => e.id === btn.dataset.examId);
        if (ex) openExamRoom(ex, true);
      });
    });
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  function initExamFilters() {
    document.querySelectorAll('#exam-tag-pills .pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.examTagFilter = pill.dataset.tag;
        document.querySelectorAll('#exam-tag-pills .pill').forEach((p) => p.classList.toggle('active', p === pill));
        renderExamGrid();
      });
    });
  }

  // =========================================================
  // 6. Random 3-Question Exam Generator
  // =========================================================
  function pickRandom(arr, excludeIds = []) {
    const pool = arr.filter((x) => !excludeIds.includes(x.id));
    const source = pool.length ? pool : arr;
    return source[Math.floor(Math.random() * source.length)];
  }

  function questionToExamItem(q, num, points) {
    const stepPts = +(points / Math.max(q.outline.length, 1)).toFixed(2);
    const rubric = q.outline.map((line, idx) => ({
      text: line,
      points: idx === q.outline.length - 1
        ? +(points - stepPts * (q.outline.length - 1)).toFixed(2)
        : stepPts
    }));
    return {
      num,
      points,
      sourceRef: q.id,
      prompt: `${q.title}`,
      rubric,
      solutionHtml: q.answerHtml
    };
  }

  function generateRandomExam() {
    const q1Src = document.getElementById('gen-q1').value;
    const q2Src = document.getElementById('gen-q2').value;
    const q3Src = document.getElementById('gen-q3').value;
    const duration = parseInt(document.getElementById('gen-duration').value, 10);

    const ch1 = window.QLKTH_QUESTIONS.filter((q) => q.chapter === 'ch1');
    const ch2 = window.QLKTH_QUESTIONS.filter((q) => q.chapter === 'ch2' && !q.subtopic.includes('Liên hệ'));
    const ch5 = window.QLKTH_QUESTIONS.filter((q) => q.chapter === 'ch5');

    const pool1 = q1Src === 'ch1' ? ch1 : q1Src === 'ch2' ? ch2 : [...ch1, ...ch2];
    const pool2 = q2Src === 'ch5' ? ch5 : q2Src === 'ch2-ch5' ? [...ch2, ...ch5] : [...ch1, ...ch2, ...ch5];

    const picked1 = pickRandom(pool1);
    const picked2 = pickRandom(pool2, [picked1.id]);

    // Pool Câu 3 lấy từ các câu 3 bài tập/tình huống thực tế trong 15 đề thi (rất phong phú & chuẩn định lượng)
    const allQ3FromExams = window.QLKTH_EXAMS.map((ex) => ({ ...ex.questions[2], examCode: ex.code, tag: ex.tag }));
    let pool3 = allQ3FromExams;
    if (q3Src === 'excel-only') {
      pool3 = allQ3FromExams.filter((x) => x.sourceRef.startsWith('bt-'));
    } else if (q3Src === 'case-only') {
      pool3 = allQ3FromExams.filter((x) => !x.sourceRef.startsWith('bt-'));
    }
    const picked3 = pickRandom(pool3);

    const nowCode = `Đề Ngẫu Nhiên #${Math.floor(100 + Math.random() * 900)}`;
    state.generatedExam = {
      id: `rand-${Date.now()}`,
      code: nowCode,
      title: `${nowCode} – Chuẩn Form 3 Câu Tự Luận`,
      tag: 'Đề sinh ngẫu nhiên',
      duration,
      focus: `${picked1.chapterLabel} + ${picked2.chapterLabel} + Vận dụng / Bài tập`,
      questions: [
        questionToExamItem(picked1, 1, 3.0),
        questionToExamItem(picked2, 2, 3.0),
        {
          num: 3,
          points: 4.0,
          sourceRef: picked3.sourceRef,
          prompt: picked3.prompt,
          rubric: picked3.rubric,
          solutionHtml: picked3.solutionHtml
        }
      ]
    };

    const preview = document.getElementById('generated-preview');
    preview.hidden = false;
    preview.innerHTML = `
      <div class="exam-card-top" style="margin-bottom:0.75rem">
        <span class="exam-code">${state.generatedExam.code}</span>
        <span class="badge badge-chapter">${duration > 0 ? duration + ' phút' : 'Không giới hạn'} · 10 điểm</span>
      </div>
      ${state.generatedExam.questions.map((q) => `
        <div style="margin-bottom:0.9rem;padding-bottom:0.75rem;border-bottom:1px solid var(--border)">
          <strong>Câu ${q.num} (${q.points.toFixed(1)} điểm):</strong>
          <p style="margin:0.3rem 0 0">${q.prompt}</p>
        </div>
      `).join('')}
    `;
    document.getElementById('btn-start-generated').disabled = false;
  }

  function initGenerator() {
    document.getElementById('btn-generate-exam').addEventListener('click', generateRandomExam);
    document.getElementById('btn-start-generated').addEventListener('click', () => {
      if (state.generatedExam) openExamRoom(state.generatedExam, false);
    });
  }

  // =========================================================
  // 7. Formulas Cheat Sheet View
  // =========================================================
  function renderFormulas() {
    const grid = document.getElementById('formulas-grid');
    grid.innerHTML = window.QLKTH_FORMULAS.map((grp) => `
      <article class="formula-group-card">
        <h3>${grp.group}</h3>
        ${grp.items.map((it) => `
          <div class="formula-item">
            <div class="formula-item-name">${it.name}</div>
            <div class="formula-box">${it.formula}</div>
            <p class="formula-item-note">${it.note}</p>
          </div>
        `).join('')}
      </article>
    `).join('');
  }

  // =========================================================
  // 8. Interactive Exam Room (Timer, Drafts, Rubric Grading)
  // =========================================================
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startTimer(minutes) {
    stopTimer();
    const display = document.getElementById('timer-display');
    const pauseBtn = document.getElementById('btn-pause-timer');
    if (!minutes || minutes <= 0) {
      display.textContent = '∞';
      pauseBtn.hidden = true;
      return;
    }
    pauseBtn.hidden = false;
    pauseBtn.textContent = 'Tạm dừng';
    state.timerPaused = false;
    state.timerSecondsLeft = minutes * 60;
    display.textContent = formatTime(state.timerSecondsLeft);

    state.timerInterval = setInterval(() => {
      if (state.timerPaused) return;
      state.timerSecondsLeft = Math.max(0, state.timerSecondsLeft - 1);
      display.textContent = formatTime(state.timerSecondsLeft);
      if (state.timerSecondsLeft === 0) {
        stopTimer();
        submitActiveExam();
      }
    }, 1000);
  }

  function countWords(text) {
    const trimmed = (text || '').trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function openExamRoom(exam, reviewOnly = false) {
    state.activeExam = exam;
    state.examSubmitted = reviewOnly;
    state.timerStartedAt = Date.now();

    document.getElementById('room-exam-title').textContent = exam.title;
    document.getElementById('room-exam-meta').textContent =
      `Thời gian: ${exam.duration > 0 ? exam.duration + ' phút' : 'Không giới hạn'} · Form 3 câu tự luận (3đ + 3đ + 4đ = 10đ)`;

    const container = document.getElementById('exam-questions-container');
    const savedDraft = loadJSON(STORAGE_DRAFT_PREFIX + exam.id, {});

    container.innerHTML = exam.questions.map((q, qIdx) => {
      const val = savedDraft[`q${qIdx}`] || '';
      return `
        <article class="exam-q-card">
          <div class="exam-q-head">
            <span class="exam-q-title">Câu ${q.num}</span>
            <span class="exam-q-points">${q.points.toFixed(1)} điểm</span>
          </div>
          <div class="exam-q-prompt">${q.prompt}</div>
          <label for="essay-q-${qIdx}" class="sr-only">Bài làm Câu ${q.num}</label>
          <textarea id="essay-q-${qIdx}" class="essay-textarea" data-qidx="${qIdx}" placeholder="Nhập bài làm tự luận hoặc dàn ý cho Câu ${q.num} tại đây (tự động lưu nháp)...">${val}</textarea>
          <div class="word-count-bar">
            <span>Số từ: <strong id="wc-${qIdx}">${countWords(val)}</strong></span>
            <span>Tự động lưu nháp</span>
          </div>

          <div class="solution-panel" id="sol-${qIdx}" ${reviewOnly ? '' : 'hidden'}>
            <div class="rubric-box">
              <h4>🎯 Thang điểm tự chấm Câu ${q.num} (${q.points.toFixed(1)} điểm)</h4>
              ${q.rubric.map((r, rIdx) => `
                <label class="rubric-item">
                  <input type="checkbox" class="rubric-cb" data-points="${r.points}" data-qidx="${qIdx}" data-ridx="${rIdx}">
                  <span><strong>(+${r.points.toFixed(2)}đ)</strong> ${r.text}</span>
                </label>
              `).join('')}
            </div>
            <div class="model-answer-box">
              <h4>✅ Đáp án chuẩn &amp; Hướng dẫn giải</h4>
              ${q.solutionHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.essay-textarea').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        const idx = e.target.dataset.qidx;
        document.getElementById(`wc-${idx}`).textContent = String(countWords(e.target.value));
        const draft = loadJSON(STORAGE_DRAFT_PREFIX + exam.id, {});
        draft[`q${idx}`] = e.target.value;
        saveJSON(STORAGE_DRAFT_PREFIX + exam.id, draft);
      });
    });

    container.querySelectorAll('.rubric-cb').forEach((cb) => {
      cb.addEventListener('change', recalcSelfScore);
    });

    document.getElementById('grading-summary').hidden = !reviewOnly;
    document.getElementById('btn-submit-exam').hidden = reviewOnly;
    recalcSelfScore();

    switchView('exam-room');
    if (!reviewOnly) {
      startTimer(exam.duration);
    } else {
      stopTimer();
      document.getElementById('timer-display').textContent = 'Đang xem đáp án';
      document.getElementById('btn-pause-timer').hidden = true;
    }
  }

  function recalcSelfScore() {
    let total = 0;
    document.querySelectorAll('#exam-questions-container .rubric-cb:checked').forEach((cb) => {
      total += parseFloat(cb.dataset.points || '0');
    });
    total = Math.min(10, Math.round(total * 100) / 100);
    document.getElementById('self-score-value').textContent = `${total.toFixed(2).replace('.', ',')} / 10`;
    return total;
  }

  function submitActiveExam() {
    if (!state.activeExam) return;
    state.examSubmitted = true;
    stopTimer();
    document.querySelectorAll('.solution-panel').forEach((el) => { el.hidden = false; });
    document.getElementById('grading-summary').hidden = false;
    document.getElementById('btn-submit-exam').hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveCurrentExamToHistory() {
    if (!state.activeExam) return;
    const score = recalcSelfScore();
    const answers = [];
    let totalWords = 0;
    state.activeExam.questions.forEach((_, idx) => {
      const val = document.getElementById(`essay-q-${idx}`)?.value || '';
      answers.push(val);
      totalWords += countWords(val);
    });
    const elapsedMin = state.timerStartedAt
      ? Math.max(1, Math.round((Date.now() - state.timerStartedAt) / 60000))
      : 0;

    state.history.unshift({
      id: `hist-${Date.now()}`,
      examId: state.activeExam.id,
      examCode: state.activeExam.code,
      examTitle: state.activeExam.title,
      date: new Date().toLocaleString('vi-VN'),
      score,
      totalWords,
      elapsedMin,
      answers
    });
    saveJSON(STORAGE_HISTORY, state.history);
    updateProgressUI();

    const btn = document.getElementById('btn-save-history');
    const oldText = btn.textContent;
    btn.textContent = '✓ Đã lưu vào Lịch sử!';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = oldText;
      btn.disabled = false;
    }, 1800);
  }

  function initExamRoomControls() {
    document.getElementById('btn-exit-exam').addEventListener('click', () => {
      switchView('exams');
      renderExamGrid();
    });

    document.getElementById('btn-pause-timer').addEventListener('click', (e) => {
      state.timerPaused = !state.timerPaused;
      e.currentTarget.textContent = state.timerPaused ? 'Tiếp tục' : 'Tạm dừng';
    });

    document.getElementById('btn-print-exam').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btn-submit-exam').addEventListener('click', submitActiveExam);
    document.getElementById('btn-save-history').addEventListener('click', saveCurrentExamToHistory);

    document.getElementById('btn-retake-exam').addEventListener('click', () => {
      if (!state.activeExam) return;
      try { localStorage.removeItem(STORAGE_DRAFT_PREFIX + state.activeExam.id); } catch {}
      openExamRoom(state.activeExam, false);
    });
  }

  // =========================================================
  // 9. History View
  // =========================================================
  function renderHistory() {
    const list = document.getElementById('history-list');
    if (!state.history.length) {
      list.innerHTML = `<div class="empty-state">Bạn chưa lưu bài thi thử nào. Hãy chọn 1 trong 15 đề thi hoặc sinh đề ngẫu nhiên để bắt đầu luyện viết!</div>`;
      return;
    }

    list.innerHTML = state.history.map((h) => `
      <article class="history-item">
        <div>
          <strong>${h.examTitle}</strong>
          <div class="muted" style="font-size:0.84rem">Ngày thi: ${h.date} · Số từ đã viết: ${h.totalWords} từ · Thời gian: ~${h.elapsedMin} phút</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.85rem">
          <span class="history-score">${h.score.toFixed(2)} / 10</span>
        </div>
      </article>
    `).join('');
  }

  function initHistoryControls() {
    document.getElementById('btn-clear-history').addEventListener('click', () => {
      if (!state.history.length) return;
      state.history = [];
      saveJSON(STORAGE_HISTORY, []);
      updateProgressUI();
      renderHistory();
    });
  }

  // =========================================================
  // Init App
  // =========================================================
  function init() {
    initThemeToggle();
    initNav();
    initOutlineControls();
    initExamFilters();
    initGenerator();
    initExamRoomControls();
    initHistoryControls();

    renderChapterPills();
    renderOutlineList();
    renderExamGrid();
    renderFormulas();
    renderHistory();
    updateProgressUI();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

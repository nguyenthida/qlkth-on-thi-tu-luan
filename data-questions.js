// Kho đề cương tự luận toàn diện môn Quản lý Kinh tế hộ và Trang trại (QLKTH)
// Nguồn: Bai_lam_QLKT_ho_va_trang_trai hoc.docx, Dap_an_QLKT_ho_va_trang_trai.docx & 2 file Excel đã sửa

window.QLKTH_CHAPTERS = [
  { id: 'all', label: 'Tất cả (49 câu)', short: 'Tất cả' },
  { id: 'ch1', label: 'Chương 1: Tổng quan QLKTH & TT (13 câu)', short: 'Chương 1' },
  { id: 'ch2', label: 'Chương 2: PHSX & Quy mô SX (11 câu)', short: 'Chương 2' },
  { id: 'ch5', label: 'Chương 5: Quản lý YTSX (21 câu)', short: 'Chương 5' },
  { id: 'bt', label: 'Phần B: Bài tập tính toán Excel (4 dạng)', short: 'Bài tập' }
];

window.QLKTH_QUESTIONS = [
  // ==================== CHƯƠNG 1 (13 CÂU) ====================
  {
    id: 'c1-01',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Khái niệm cơ bản',
    number: 'Chương 1 – Câu 1',
    title: 'Khái niệm hộ, hộ nông dân và kinh tế hộ nông dân (KTHND)?',
    difficulty: 'Trọng tâm',
    keywords: ['Ngân quỹ chung', 'F. Ellis (1988)', 'Nghị quyết 10 BCT (5/4/1988)', 'Đơn vị kinh tế tự chủ'],
    outline: [
      '4 quan niệm về Hộ (LHQ, GS. Mc Gê, Nhóm hệ thống thế giới, Quan niệm mới – bắt buộc chung ngân quỹ)',
      'Hộ nông dân (F. Ellis 1988 & NQ 10 BCT 5/4/1988)',
      'Kinh tế hộ nông dân: đất đai & TLSX của hộ, chủ yếu lao động gia đình, tham gia từng phần vào thị trường'
    ],
    answerHtml: `
      <h4>1. Khái niệm Hộ</h4>
      <ul>
        <li><strong>Từ điển kinh tế, Thống kê LHQ:</strong> “Hộ” gồm những người sống chung dưới một mái nhà, cùng ăn chung, làm chung và có chung một ngân quỹ.</li>
        <li><strong>GS. Mc Gê:</strong> Nhóm người cùng hoặc không cùng huyết tộc, ở trong một mái nhà và ăn chung một mâm cơm.</li>
        <li><strong>Nhóm hệ thống thế giới:</strong> Hộ là đơn vị kinh tế như các công ty, xí nghiệp khác (chung sở hữu, chung quyền lợi).</li>
        <li><strong>Quan niệm mới (xã hội phát triển):</strong> Hộ có thể sống chung hoặc không sống chung một mái nhà, cùng hoặc không cùng huyết tộc, cùng hoặc không cùng sản xuất, ăn chung hoặc không, <em>nhưng bắt buộc phải có chung một ngân quỹ</em> (mọi nguồn thu tập trung lại một nơi để chi cho hoạt động của hộ).</li>
      </ul>
      <h4>2. Khái niệm Hộ nông dân</h4>
      <p>Theo <strong>F. Ellis (1988)</strong>: Hộ nông dân là hộ có phương tiện kiếm sống từ ruộng đất, sử dụng chủ yếu lao động gia đình vào sản xuất và luôn nằm trong một hệ thống kinh tế rộng lớn hơn.</p>
      <p>Tại Việt Nam, <strong>Nghị quyết 10 Bộ Chính trị (5/4/1988)</strong> xác định hộ nông dân là <em>đơn vị kinh tế tự chủ</em>.</p>
      <h4>3. Khái niệm Kinh tế hộ nông dân (KTHND)</h4>
      <p>Là đơn vị kinh tế có đất đai và tư liệu sản xuất thuộc sở hữu và sử dụng của hộ, sử dụng chủ yếu sức lao động của hộ để sản xuất, thường nằm trong hệ thống kinh tế lớn hơn, tham gia từng phần vào thị trường với mức độ hoàn chỉnh không cao.</p>
    `
  },
  {
    id: 'c1-02',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Phân loại hộ',
    number: 'Chương 1 – Câu 2',
    title: 'Phân loại hộ nông dân?',
    difficulty: 'Cơ bản',
    keywords: ['Nông hộ', '3 căn cứ phân loại', 'Định canh – định cư', 'Tự cấp – hàng hóa', 'Thuần nông – kiêm – chuyên'],
    outline: [
      'Phân biệt hộ nói chung: nông hộ, hộ nông dân, hộ nông thôn',
      '3 căn cứ phân loại hộ nông dân: Tính ổn định SX-đời sống; Lượng sản phẩm tiêu thụ; Tính chất của hộ',
      'Lưu ý: Hộ có thể chuyển hóa giữa các loại theo thời gian và không gian'
    ],
    answerHtml: `
      <p>Trước hết hộ nói chung chia thành: hộ công nghiệp, thương nghiệp, nông nghiệp, tiểu thủ công nghiệp… Trong đó: <strong>nông hộ</strong> là hộ nông nghiệp; <strong>hộ nông dân</strong> làm cả nông nghiệp và phi nông nghiệp; <strong>hộ nông thôn</strong> gồm hộ nông nghiệp và hộ có liên quan đến nông nghiệp.</p>
      <p><strong>Hộ nông dân được phân loại theo 3 căn cứ:</strong></p>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân loại hộ nông dân">
        <table>
          <thead><tr><th>Căn cứ phân loại</th><th>Các loại hộ</th></tr></thead>
          <tbody>
            <tr><th>Tính ổn định của sản xuất, đời sống</th><td>Hộ định canh – định cư; hộ du canh – định cư; hộ định canh – du cư; hộ du canh – du cư</td></tr>
            <tr><th>Lượng sản phẩm tiêu thụ</th><td>Hộ tự cấp, tự túc hoàn toàn (TC–TT); hộ bán tự cấp (bán một phần, phần còn lại tự tiêu dùng); hộ sản xuất hàng hóa</td></tr>
            <tr><th>Tính chất của hộ</th><td>Hộ thuần nông; hộ kiêm (nông nghiệp + ngành khác); hộ chuyên (chuyên một ngành nghề); hộ khác</td></tr>
          </tbody>
        </table>
      </div>
      <p class="note-box"><strong>Lưu ý:</strong> Theo thời gian và không gian, hộ có thể chuyển từ loại này sang loại khác (ví dụ: hộ tự cấp → hộ sản xuất hàng hóa).</p>
    `
  },
  {
    id: 'c1-03',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'So sánh khái niệm',
    number: 'Chương 1 – Câu 3',
    title: 'Phân biệt hộ và gia đình?',
    difficulty: 'Cơ bản',
    keywords: ['Cơ sở kinh tế vs Xã hội', 'Độc lập vs Phụ thuộc', 'Chung ngân quỹ vs Huyết thống'],
    outline: [
      'So sánh theo 3 tiêu chí: Xuất phát điểm nhìn nhận, Tính chất, Thành viên',
      'Mối quan hệ: Gia đình là loại hình hộ cơ bản tạo ra lực lượng lao động mới'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân biệt hộ và gia đình">
        <table>
          <thead><tr><th>Tiêu chí</th><th>Hộ</th><th>Gia đình</th></tr></thead>
          <tbody>
            <tr><th>Xuất phát điểm nhìn nhận</th><td>Phương diện cơ sở kinh tế (chung ngân quỹ, sản xuất, tiêu dùng)</td><td>Phương diện xã hội, hôn nhân, huyết thống</td></tr>
            <tr><th>Tính chất</th><td>Mang tính độc lập của một đơn vị kinh tế</td><td>Mang tính phụ thuộc vào tổ chức khác</td></tr>
            <tr><th>Thành viên</th><td>Có thể gồm cả người không cùng huyết tộc nhưng có chung ngân quỹ</td><td>Gắn với quan hệ hôn nhân, huyết thống</td></tr>
          </tbody>
        </table>
      </div>
      <p class="note-box"><strong>Mối quan hệ:</strong> Hai khái niệm có tiêu chí tương tự nhau; <strong>gia đình được coi là loại hình hộ cơ bản</strong>, vì tạo ra lực lượng lao động mới, là cơ sở cho sự tồn tại và phát triển của hộ.</p>
    `
  },
  {
    id: 'c1-04',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Kinh tế trang trại',
    number: 'Chương 1 – Câu 4',
    title: 'Khái niệm, đặc trưng, phân loại kinh tế trang trại (và tiêu chí TT 02/2020)?',
    difficulty: 'Trọng tâm',
    keywords: ['NQ 03/2000/NQ-CP', 'Tỷ trọng hàng hóa > 95%', 'TT 02/2020/TT-BNNPTNT', 'Trang trại chuyên ngành & tổng hợp'],
    outline: [
      'Khái niệm theo NQ 03/2000/NQ-CP (2/2/2000)',
      '4 đặc trưng cơ bản của KTTT (chủ TT, KHKT, quy mô đất/giá trị, hàng hóa > 95% & thuê LĐ)',
      'Phân loại theo lĩnh vực (TT 02/2020), theo tính chất, sở hữu tài sản và phân loại ở châu Á',
      'Bảng tiêu chí công nhận trang trại theo TT 02/2020/TT-BNNPTNT'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p>Theo <strong>Nghị quyết 03/2000/NQ-CP (2/2/2000)</strong>: Kinh tế trang trại là hình thức tổ chức sản xuất hàng hóa trong nông nghiệp, nông thôn, chủ yếu dựa vào kinh tế hộ gia đình, nhằm mở rộng quy mô và nâng cao hiệu quả sản xuất trong trồng trọt, chăn nuôi, nuôi trồng thủy sản, trồng rừng, gắn với sản xuất – chế biến – tiêu thụ nông, lâm, thủy sản.</p>
      <h4>2. Đặc trưng cơ bản</h4>
      <ul>
        <li>Chủ trang trại có ý chí, nghị lực, muốn làm giàu từ đất đai; có trình độ chuyên môn, nghiệp vụ quản lý.</li>
        <li>Luôn tìm kiếm, đưa tiến bộ kỹ thuật mới vào sản xuất; dám chấp nhận rủi ro.</li>
        <li>Có quy mô đất đai bảo đảm theo tiêu chí quy định; bảo đảm tiêu chí giá trị sản xuất bình quân hàng năm.</li>
        <li>Tỷ trọng giá trị sản phẩm hàng hóa cao (<strong>trên 95%</strong>); có sử dụng lao động làm thuê.</li>
      </ul>
      <h4>3. Phân loại</h4>
      <ul>
        <li><strong>Theo lĩnh vực sản xuất (TT 27/2011; TT 02/2020/TT-BNNPTNT):</strong>
          <em>Trang trại chuyên ngành</em> (trồng trọt, chăn nuôi, lâm nghiệp, nuôi trồng thủy sản, sản xuất muối) – có 1 lĩnh vực chiếm <strong>trên 50%</strong> cơ cấu giá trị sản xuất trong năm; <em>Trang trại tổng hợp</em> – không lĩnh vực nào chiếm trên 50%.</li>
        <li><strong>Theo tính chất (thế giới):</strong> Trang trại liên doanh, hợp doanh, hợp danh.</li>
        <li><strong>Theo mức độ sở hữu tài sản:</strong> Sở hữu toàn bộ; thuê một phần và cho thuê một phần; thuê toàn bộ.</li>
        <li><strong>Ở châu Á:</strong> Nông trại gia đình nhỏ tự cấp; nhỏ có một phần hàng hóa; nhỏ chuyên môn hóa độc lập; nhỏ chuyên môn hóa phụ thuộc; nông trại gia đình hàng hóa quy mô lớn; trang trại sản xuất hàng hóa.</li>
      </ul>
      <h4>4. Tiêu chí kinh tế trang trại (TT 02/2020/TT-BNNPTNT)</h4>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Tiêu chí trang trại theo TT 02/2020">
        <table>
          <thead><tr><th>Loại hình trang trại</th><th>Giá trị SX bình quân/năm</th><th>Quy mô diện tích / chăn nuôi</th></tr></thead>
          <tbody>
            <tr><th>Trồng trọt</th><td>≥ 1,0 tỷ đồng</td><td>≥ 1,0 ha</td></tr>
            <tr><th>Nuôi trồng thủy sản</th><td>≥ 2,0 tỷ đồng</td><td>≥ 1,0 ha</td></tr>
            <tr><th>Chăn nuôi</th><td>≥ 2,0 tỷ đồng</td><td>Đạt quy mô chăn nuôi quy định</td></tr>
            <tr><th>Lâm nghiệp</th><td>≥ 1,0 tỷ đồng</td><td>≥ 10,0 ha</td></tr>
            <tr><th>Sản xuất muối</th><td>≥ 0,35 tỷ đồng</td><td>≥ 1,0 ha</td></tr>
            <tr><th>Tổng hợp</th><td>≥ 2,0 tỷ đồng</td><td>≥ 1,0 ha</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 'c1-05',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'So sánh khái niệm',
    number: 'Chương 1 – Câu 5',
    title: 'Phân biệt trang trại và kinh tế trang trại (KTTT)?',
    difficulty: 'Cơ bản',
    keywords: ['Không gian cơ sở vật chất', 'Phạm trù kinh tế', 'FAO', 'Điều kiện đạt chuẩn'],
    outline: [
      'So sánh theo 3 tiêu chí: Bản chất, Nội dung, Điều kiện',
      'Kết luận: Mọi KTTT đều gắn với một trang trại, nhưng không phải trang trại nào cũng là KTTT'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Phân biệt trang trại và kinh tế trang trại">
        <table>
          <thead><tr><th>Tiêu chí</th><th>Trang trại</th><th>Kinh tế trang trại (KTTT)</th></tr></thead>
          <tbody>
            <tr><th>Bản chất</th><td>Là không gian, cơ sở vật chất: mảnh đất, nơi kết hợp các yếu tố vật chất của sản xuất (đất, vốn, lao động, TLSX) và là chủ thể của các quan hệ kinh tế</td><td>Là phạm trù kinh tế – hình thức tổ chức sản xuất hàng hóa trong nông nghiệp, nông thôn dựa chủ yếu vào kinh tế hộ gia đình</td></tr>
            <tr><th>Nội dung</th><td>Đối tượng cụ thể (đơn vị sản xuất) gắn với đất đai, nhà xưởng, chuồng trại…</td><td>Các quan hệ sản xuất – trao đổi – phân phối, kết quả và hiệu quả kinh tế diễn ra trong trang trại</td></tr>
            <tr><th>Điều kiện</th><td>Theo FAO, nông trại có thể là quy mô nhỏ, tự cấp tự túc</td><td>Phải đạt các tiêu chí về quy mô đất, giá trị sản lượng hàng hóa, lao động làm thuê… theo quy định</td></tr>
          </tbody>
        </table>
      </div>
      <p class="note-box"><strong>Kết luận:</strong> Mọi KTTT đều gắn với một trang trại, nhưng không phải trang trại nào cũng đạt tiêu chuẩn là KTTT.</p>
    `
  },
  {
    id: 'c1-06',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'So sánh khái niệm',
    number: 'Chương 1 – Câu 6',
    title: 'So sánh sự giống và khác nhau giữa KTHND và KTTT?',
    difficulty: 'Trọng tâm',
    keywords: ['Đơn vị tự chủ', 'Quy mô đất vốn TLSX', 'Lao động thuê ngoài', 'Tỷ lệ hàng hóa > 95%'],
    outline: [
      'Giống nhau: 6 điểm (đơn vị tự chủ, sở hữu/sử dụng TLSX, chủ hộ vừa QL vừa LĐ, LĐ gia đình, quan hệ huyết thống, chịu chi phối thị trường & tự nhiên)',
      'Khác nhau: 6 tiêu chí (Mục tiêu SX, Quy mô, Lao động, Trình độ chủ hộ, Ứng dụng KHKT & thị trường, Hiệu quả & thu nhập)'
    ],
    answerHtml: `
      <h4>1. Giống nhau</h4>
      <ul>
        <li>Đều là đơn vị kinh tế tự chủ dựa trên hộ gia đình.</li>
        <li>Đất đai, tư liệu sản xuất thuộc sở hữu hoặc quyền sử dụng của hộ.</li>
        <li>Chủ hộ vừa là người quản lý vừa là người trực tiếp lao động.</li>
        <li>Sử dụng lao động gia đình là nền tảng; gắn với quan hệ huyết thống – hôn nhân giữa các thành viên.</li>
        <li>Đều chịu sự chi phối của quy luật thị trường và điều kiện tự nhiên.</li>
      </ul>
      <h4>2. Khác nhau</h4>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="So sánh KTHND và KTTT">
        <table>
          <thead><tr><th>Tiêu chí</th><th>Kinh tế hộ nông dân (KTHND)</th><th>Kinh tế trang trại (KTTT)</th></tr></thead>
          <tbody>
            <tr><th>Mục tiêu sản xuất</th><td>Chủ yếu phục vụ nhu cầu của hộ; tự cấp, bán một phần</td><td>Sản xuất hàng hóa là hướng chính, tỷ lệ hàng hóa cao (&gt; 95%)</td></tr>
            <tr><th>Quy mô đất, vốn, TLSX</th><td>Nhỏ, manh mún, tản mạn</td><td>Lớn, tập trung, đạt tiêu chí về diện tích và giá trị sản xuất</td></tr>
            <tr><th>Lao động</th><td>Chủ yếu lao động của hộ</td><td>Có thuê lao động (thường ≥ 2 lao động/năm)</td></tr>
            <tr><th>Trình độ chủ hộ</th><td>Đa số thấp, dựa vào kinh nghiệm</td><td>Có kiến thức, trình độ chuyên môn, quản lý; dám chấp nhận rủi ro</td></tr>
            <tr><th>Ứng dụng KHKT, thị trường</th><td>Hạn chế; tham gia từng phần vào thị trường</td><td>Chủ động ứng dụng tiến bộ kỹ thuật, gắn sản xuất – chế biến – tiêu thụ</td></tr>
            <tr><th>Hiệu quả, thu nhập</th><td>Thấp, ít tích lũy</td><td>Cao hơn, thu nhập vượt trội so với trung bình kinh tế hộ ở địa phương</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 'c1-07',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Thực trạng KTHND',
    number: 'Chương 1 – Câu 7',
    title: 'Khó khăn, thách thức trong quá trình phát triển KTHND ở nước ta?',
    difficulty: 'Cơ bản',
    keywords: ['Manh mún', 'Sản phẩm thô', 'Chênh lệch NSLĐ', 'Thiếu vốn tích lũy', 'HTX chưa hiệu quả'],
    outline: [
      'Quy mô nhỏ, manh mún, đất nông nghiệp giảm dần',
      'Trình độ lao động thấp, sản xuất theo kinh nghiệm',
      'Chất lượng sản phẩm thấp, bán thô, chưa nắm thị trường',
      'Chênh lệch NSLĐ và thu nhập nông thôn – thành thị',
      'Dễ tổn thương bởi thiên tai/thị trường; thiếu vốn; khâu sơ chế – chế biến & HTX yếu'
    ],
    answerHtml: `
      <ul>
        <li>Sản xuất quy mô nhỏ, manh mún, tự cấp tự túc; diện tích đất nông nghiệp có xu hướng giảm dần.</li>
        <li>Trình độ học vấn, tay nghề của lao động thấp, sản xuất chủ yếu dựa vào kinh nghiệm.</li>
        <li>Chất lượng sản phẩm chưa cao, chủ yếu bán sản phẩm thô nên giá thấp; chưa nắm bắt được nhu cầu thị trường.</li>
        <li>Chênh lệch lớn về năng suất lao động giữa công nghiệp, dịch vụ và nông nghiệp; chênh lệch thu nhập nông thôn – thành thị ngày càng lớn (phân hóa giàu nghèo).</li>
        <li>Dễ bị tổn thương trước điều kiện tự nhiên khắc nghiệt và quy luật thị trường.</li>
        <li>Vốn tích lũy ít, khác biệt lớn giữa các loại hình sản xuất; khó tiếp cận các yếu tố sản xuất (vốn, kỹ thuật, giống…) và tiêu thụ sản phẩm.</li>
        <li>Khó khăn trong sơ chế, chế biến sau thu hoạch; hợp tác xã chưa hoạt động hiệu quả, thiết thực.</li>
        <li>Sản xuất nhỏ chưa thích ứng với yêu cầu của kinh tế thị trường và hội nhập quốc tế.</li>
      </ul>
    `
  },
  {
    id: 'c1-08',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Xu hướng phát triển',
    number: 'Chương 1 – Câu 8',
    title: 'Phân tích các xu hướng phát triển KTHND ở nước ta? Tại sao từ KTHND phát triển thành KTTT là tất yếu khách quan?',
    difficulty: 'Trọng tâm',
    keywords: ['Sản xuất hàng hóa', 'Dịch vụ nghề nông', 'Phi nông nghiệp hóa', 'Tích tụ ruộng đất', 'Tất yếu khách quan'],
    outline: [
      '4 xu hướng phát triển KTHND (hàng hóa, dịch vụ kỹ thuật, phi nông nghiệp hóa, chuyển dịch KT nông thôn)',
      '5 lý do KTHND → KTTT là tất yếu khách quan (KTTT & hội nhập; LLSX đòi hỏi QHSX phù hợp; thoát tự cấp; chính sách Nhà nước; khai thác nội lực & hỗ trợ của HTX)'
    ],
    answerHtml: `
      <h4>1. Các xu hướng phát triển KTHND ở nước ta</h4>
      <ul>
        <li>Hình thành các cơ sở sản xuất hàng hóa nông nghiệp (chuyển từ tự cấp sang hàng hóa).</li>
        <li>Hình thành các dịch vụ kinh tế, kỹ thuật phục vụ nghề nông (giống, vật tư, tưới tiêu, làm đất, tiêu thụ…).</li>
        <li>Quá trình phi nông nghiệp hóa, giải phóng dần cư dân khỏi lĩnh vực nông nghiệp – nông thôn.</li>
        <li>Chuyển dịch kinh tế nông thôn truyền thống sang kinh tế hàng hóa.</li>
      </ul>
      <h4>2. Vì sao KTHND phát triển thành KTTT là tất yếu khách quan?</h4>
      <ol>
        <li><strong>Yêu cầu của kinh tế thị trường và hội nhập:</strong> Đòi hỏi sản xuất hàng hóa quy mô đủ lớn, chất lượng ổn định; quy mô nhỏ lẻ, tự cấp của hộ không đáp ứng và không cạnh tranh nổi.</li>
        <li><strong>Quy luật phát triển của lực lượng sản xuất:</strong> Khoa học – công nghệ, cơ giới hóa phát triển đòi hỏi quan hệ sản xuất phù hợp – tích tụ ruộng đất, vốn, lao động ở những hộ giỏi làm kinh tế.</li>
        <li><strong>Xu thế thoát khỏi tự cấp tự túc:</strong> Ngày càng nhiều hộ chuyển sang sản xuất hàng hóa, tạo cơ sở cho trang trại gia đình phát triển mạnh và đạt hiệu quả kinh tế cao.</li>
        <li><strong>Chủ trương, chính sách của Nhà nước:</strong> Giao quyền sử dụng đất lâu dài, khuyến khích tích tụ ruộng đất, Nghị quyết 03/2000 tạo hành lang pháp lý và động lực.</li>
        <li><strong>Khai thác nội lực & chuyển dịch cơ cấu:</strong> Khai thác tốt đất đai, lao động, vốn; tạo việc làm, thúc đẩy chuyển dịch cơ cấu nông nghiệp – nông thôn (cùng sự bổ sung, hỗ trợ của HTX nông nghiệp).</li>
      </ol>
    `
  },
  {
    id: 'c1-09',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Thực trạng KTTT',
    number: 'Chương 1 – Câu 9',
    title: 'Những thành quả và tồn tại của kinh tế trang trại gia đình ở nước ta?',
    difficulty: 'Cơ bản',
    keywords: ['Phát huy nội lực', 'Chuyển dịch cơ cấu', 'Vượt hạn điền', 'Thiếu vốn & hạ tầng'],
    outline: [
      '4 thành quả chính (phát huy nội lực, chuyển dịch cơ cấu & vùng chuyên canh, tạo việc làm, hợp tác liên kết)',
      '6 tồn tại chính (trình độ quản lý, lúng túng PHSX, pháp lý & vượt hạn điền, quan hệ chưa rõ, thiếu vốn/hạ tầng, giá cả bất ổn)'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Thành quả và tồn tại của KTTT gia đình">
        <table>
          <thead><tr><th>Thành quả đạt được</th><th>Tồn tại, hạn chế</th></tr></thead>
          <tbody>
            <tr>
              <td>
                <ul>
                  <li>Góp phần phát huy nội lực, khơi dậy tiềm năng đất đai, lao động, vốn.</li>
                  <li>Thúc đẩy chuyển dịch cơ cấu kinh tế nông nghiệp, nông thôn; hình thành các vùng tập trung, chuyên canh sản xuất hàng hóa.</li>
                  <li>Tạo việc làm cho người lao động nông thôn.</li>
                  <li>Các trang trại hợp tác, liên kết với nhau và với kinh tế nhà nước về nhiều mặt để cạnh tranh và giải quyết nhu cầu xã hội của người lao động.</li>
                </ul>
              </td>
              <td>
                <ul>
                  <li>Trình độ quản lý của chủ trang trại còn hạn chế; lao động làm thuê thiếu kiến thức.</li>
                  <li>Nhiều trang trại lúng túng về phương hướng sản xuất.</li>
                  <li>Chưa được thừa nhận đầy đủ về mặt pháp lý; có quy mô ruộng đất vượt hạn điền.</li>
                  <li>Quan hệ giữa trang trại và các đối tượng khác chưa rõ ràng.</li>
                  <li>Thiếu vốn nghiêm trọng, thiếu kỹ thuật, cơ sở hạ tầng yếu kém.</li>
                  <li>Thị trường, giá cả nông sản chưa ổn định.</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 'c1-10',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Quản lý trang trại',
    number: 'Chương 1 – Câu 10',
    title: 'Khái niệm và tầm quan trọng của quản lý trang trại (QLTT)?',
    difficulty: 'Cơ bản',
    keywords: ['Getting things done by others', '4 chức năng quản lý', 'Nâng cao hiệu quả SXKD', 'Hạn chế rủi ro'],
    outline: [
      'Khái niệm quản lý nói chung và quản lý kinh tế hộ, trang trại',
      '3 ý nghĩa / tầm quan trọng của QLTT (nắm bắt kịp thời, nâng cao hiệu quả & cạnh tranh, sử dụng tiết kiệm nguồn lực & hạn chế rủi ro)'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p><strong>Quản lý (quản trị)</strong> là việc làm cho công việc được thực hiện thông qua nỗ lực của người khác (<em>management is getting things done by others</em>); là quá trình lập kế hoạch, tổ chức, chỉ huy – điều khiển, kiểm tra – giám sát – đánh giá các thành viên và sử dụng các nguồn lực sẵn có để đạt mục tiêu của tổ chức.</p>
      <p><strong>Quản lý kinh tế hộ và trang trại</strong> là quá trình thực hiện các chức năng, hoạt động quản lý trong hộ và trang trại nhằm đạt mục tiêu SXKD đề ra; hay là sự vận dụng kiến thức quản lý, kiến thức và kinh nghiệm của chủ trang trại để tác động vào các yếu tố sản xuất nhằm đạt mục tiêu.</p>
      <h4>2. Tầm quan trọng</h4>
      <ul>
        <li>Giúp chủ trang trại nắm bắt kịp thời diễn biến trong trang trại để có biện pháp xử lý kịp thời.</li>
        <li>Tạo điều kiện nâng cao hiệu quả kinh tế trong SXKD, tăng năng lực cạnh tranh của hộ và trang trại.</li>
        <li>Sử dụng hợp lý, tiết kiệm đất đai, vốn, lao động, TLSX; hạn chế rủi ro, bảo đảm trang trại phát triển liên tục.</li>
      </ul>
    `
  },
  {
    id: 'c1-11',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Quản lý trang trại',
    number: 'Chương 1 – Câu 11',
    title: 'Phân tích nội dung (chức năng) của quản lý trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Hoạch định', 'Tổ chức – phối hợp – điều khiển', 'Kiểm tra – giám sát', 'Điều chỉnh – thúc đẩy'],
    outline: [
      '1. Hoạch định (chức năng đầu tiên, nền tảng)',
      '2. Tổ chức, phối hợp và điều khiển (thường xuyên ra quyết định)',
      '3. Kiểm tra, giám sát (giấy tờ sổ sách + kiểm tra thực tế)',
      '4. Điều chỉnh, thúc đẩy (sửa bất hợp lý, đôn đốc tiến độ)'
    ],
    answerHtml: `
      <ol>
        <li><strong>Hoạch định:</strong> Xác định mục tiêu, nhiệm vụ của trang trại và phương pháp tốt nhất để thực hiện (xác định phương hướng sản xuất, quy mô, kế hoạch sử dụng đất – vốn – lao động, kế hoạch tiêu thụ…). Đây là <em>chức năng đầu tiên</em>, làm cơ sở cho các chức năng còn lại.</li>
        <li><strong>Tổ chức, phối hợp và điều khiển:</strong> Phối kết hợp các yếu tố sản xuất, phân công công việc, hướng dẫn, đôn đốc, động viên người lao động làm việc tốt nhất để đạt mục tiêu với hiệu quả cao; muốn vậy chủ trang trại phải thường xuyên ra quyết định.</li>
        <li><strong>Kiểm tra, giám sát:</strong> Xác định thực chất công việc đã làm so với mục tiêu: kiểm tra giấy tờ, sổ sách và <em>kiểm tra thực tế</em> (rất cần thiết), đánh giá mức độ hoàn thành, rút kinh nghiệm cho kế hoạch năm sau.</li>
        <li><strong>Điều chỉnh, thúc đẩy:</strong> Điều chỉnh những bất hợp lý cho phù hợp thực tế; đôn đốc, động viên, tạo điều kiện để hoạt động SXKD diễn ra đúng nội dung, đúng tiến độ, bảo đảm chất lượng.</li>
      </ol>
    `
  },
  {
    id: 'c1-12',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Quản lý trang trại',
    number: 'Chương 1 – Câu 12',
    title: 'Phân tích các nhân tố ảnh hưởng đến quản lý kinh tế hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Hướng & quy mô SX', 'Tập trung/phân tán đất', 'Trình độ chủ TT', 'Ý thức thành viên', 'Hạ tầng & phương tiện QL'],
    outline: [
      '6 nhân tố: Hướng & quy mô SX; Sự tập trung/phân tán đất đai; Trình độ chủ TT; Nhận thức thành viên; Cơ sở hạ tầng; Phương tiện phục vụ quản lý'
    ],
    answerHtml: `
      <ul>
        <li><strong>Hướng sản xuất và quy mô sản xuất:</strong> Càng đa dạng ngành nghề, quy mô càng lớn thì công tác quản lý càng phức tạp.</li>
        <li><strong>Sự tập trung hay phân tán đất đai:</strong> Đất phân tán manh mún gây khó khăn cho điều hành, kiểm tra, đi lại, làm tăng chi phí quản lý.</li>
        <li><strong>Trình độ, năng lực chuyên môn, nghiệp vụ của chủ trang trại:</strong> Quyết định trực tiếp đến chất lượng các quyết định quản lý.</li>
        <li><strong>Nhận thức, hiểu biết, ý thức của các thành viên:</strong> Ảnh hưởng đến mức độ chấp hành, tính tự giác và hiệu quả phối hợp công việc.</li>
        <li><strong>Hệ thống cơ sở hạ tầng:</strong> Đường giao thông, điện, thủy lợi, nhà xưởng… tạo thuận lợi cho tổ chức sản xuất và tiêu thụ.</li>
        <li><strong>Các phương tiện phục vụ quản lý:</strong> Máy vi tính, điện thoại, camera… giúp thu thập thông tin và giám sát nhanh, chính xác.</li>
      </ul>
    `
  },
  {
    id: 'c1-13',
    chapter: 'ch1',
    chapterLabel: 'Chương 1',
    subtopic: 'Quản lý trang trại',
    number: 'Chương 1 – Câu 13',
    title: 'Các phương pháp quản lý trang trại có thể áp dụng trong hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Phương pháp kinh tế', 'Phương pháp tâm lý – giáo dục', 'Phương pháp hành chính – tổ chức'],
    outline: [
      'Phương pháp kinh tế (lợi ích vật chất: tiền công, thưởng, cải thiện đời sống)',
      'Phương pháp tâm lý – giáo dục (truyền thống gia đình, ý thức lao động, tiết kiệm, bảo vệ môi trường)',
      'Bổ sung: Phương pháp hành chính – tổ chức (nội quy, hợp đồng, phân công) – cần vận dụng đồng bộ, linh hoạt'
    ],
    answerHtml: `
      <ul>
        <li><strong>Phương pháp kinh tế:</strong> Chủ trang trại tác động vào thành viên bằng lợi ích kinh tế (tiền công, thưởng, cải thiện bữa ăn, mua sắm quần áo, phương tiện đi lại, sửa chữa, xây dựng nhà cửa…) để tăng tính tự giác và nhiệt tình với công việc được giao.</li>
        <li><strong>Phương pháp tâm lý – giáo dục:</strong> Tác động thông qua giáo dục truyền thống gia đình, ý thức lao động, thực hành tiết kiệm, không sống buông thả, chấp hành pháp luật, bảo vệ môi trường; giúp mọi người biết phân biệt đúng sai, phải trái, trên kính dưới nhường, đồng lòng xây dựng kinh tế hộ và trang trại.</li>
        <li><strong>Bổ sung – Phương pháp hành chính – tổ chức:</strong> Phân công nhiệm vụ rõ ràng, nội quy, hợp đồng lao động… thường được kết hợp với hai phương pháp trên; trong thực tế cần vận dụng đồng bộ và linh hoạt.</li>
      </ul>
    `
  },

  // ==================== CHƯƠNG 2 (11 CÂU: 8 LÝ THUYẾT + 3 THỰC TIỄN) ====================
  {
    id: 'c2-01',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Phương hướng sản xuất',
    number: 'Chương 2 – Câu 1',
    title: 'Khái niệm, ý nghĩa của phương hướng sản xuất (PHSX) trong hộ, trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Chuyên môn hóa', 'Phát triển toàn diện (đa dạng hóa)', 'Hạn chế tính thời vụ', 'Hạn chế rủi ro'],
    outline: [
      'Khái niệm PHSX: Chuyên môn hóa kết hợp với phát triển toàn diện các ngành',
      'Làm rõ Chuyên môn hóa và Kết hợp các ngành (đa dạng hóa)',
      'Ý nghĩa của PHSX đúng và đặc điểm bao trùm'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p><strong>Phương hướng sản xuất (PHSX)</strong> của hộ, trang trại là hướng <em>chuyên môn hóa kết hợp với phát triển toàn diện</em> các ngành sản xuất trong hộ và trang trại (xác định số lượng ngành và quy mô từng ngành).</p>
      <ul>
        <li><strong>Chuyên môn hóa:</strong> Quá trình tập trung lực lượng sản xuất của đơn vị để sản xuất một hay một số sản phẩm hàng hóa phù hợp với điều kiện của đơn vị và nhu cầu thị trường (theo vùng, ngành, sản phẩm, công đoạn).</li>
        <li><strong>Kết hợp các ngành (đa dạng hóa):</strong> Phát triển đồng thời các ngành bổ trợ nhằm khai thác tổng hợp nguồn lực.</li>
      </ul>
      <h4>2. Ý nghĩa</h4>
      <ul>
        <li>Nâng cao năng suất, sản lượng, chất lượng sản phẩm; nâng cao năng suất lao động; lựa chọn được phương thức sản xuất phù hợp.</li>
        <li><strong>Đặc điểm bao trùm:</strong> Chuyên môn hóa luôn gắn với phát triển toàn diện các ngành nhằm sử dụng hợp lý điều kiện tự nhiên – kinh tế; hạn chế tính thời vụ của các yếu tố sản xuất; hạn chế rủi ro do thị trường gây ra.</li>
      </ul>
    `
  },
  {
    id: 'c2-02',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Phương hướng sản xuất',
    number: 'Chương 2 – Câu 2',
    title: 'Phân tích các căn cứ để xác định phương hướng sản xuất cho hộ, trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Nhu cầu thị trường', 'Chi phí cơ hội', 'Khả năng của hộ/TT', 'Ngành nghề truyền thống', 'Kết cấu hạ tầng'],
    outline: [
      '5 căn cứ: Nhu cầu thị trường (quan trọng nhất); Chi phí cơ hội; Khả năng nội tại của hộ/TT; Ngành nghề truyền thống & phong tục; Kết cấu hạ tầng'
    ],
    answerHtml: `
      <ol>
        <li><strong>Nhu cầu thị trường (và nhu cầu của hộ, TT):</strong> Sản xuất cái thị trường cần với số lượng, chất lượng, giá cả có lợi – đây là <em>căn cứ quan trọng nhất</em>.</li>
        <li><strong>Chi phí cơ hội:</strong> Khi chọn ngành này phải từ bỏ thu nhập của ngành khác tốt nhất; phải chọn phương án có thu nhập cao hơn chi phí cơ hội.</li>
        <li><strong>Khả năng của hộ, TT:</strong> Quỹ đất đai, vốn, lao động, trình độ của chủ hộ, tư liệu sản xuất, kinh nghiệm thực tế.</li>
        <li><strong>Ngành nghề truyền thống, phong tục địa phương:</strong> Tận dụng kinh nghiệm, tay nghề, thương hiệu và tập quán sản xuất của vùng.</li>
        <li><strong>Kết cấu hạ tầng:</strong> Điện, đường, chợ, thủy lợi, cơ sở chế biến… ảnh hưởng trực tiếp đến khả năng tổ chức sản xuất và tiêu thụ sản phẩm.</li>
      </ol>
    `
  },
  {
    id: 'c2-03',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Phương hướng sản xuất',
    number: 'Chương 2 – Câu 3',
    title: 'Phân tích nội dung lựa chọn phương hướng sản xuất cho hộ, trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Ngành sản xuất chính', 'Ngành sản xuất bổ sung', 'Ngành sản xuất phụ', 'Cơ cấu 70-20-10'],
    outline: [
      'Kết hợp đồng bộ 3 loại ngành: Ngành chính (quyết định hướng SX), Ngành bổ sung (tận dụng phụ phẩm, bổ trợ ngành chính), Ngành phụ (tận dụng thời gian nhàn rỗi)',
      'Ví dụ cơ cấu hợp lý: 70% chính – 20% bổ sung – 10% phụ'
    ],
    answerHtml: `
      <p>Nội dung lựa chọn PHSX là chọn nhóm ngành sản xuất gồm <strong>3 loại ngành</strong> kết hợp chặt chẽ với nhau:</p>
      <ul>
        <li><strong>Ngành sản xuất chính:</strong> Ngành mang tính chuyên môn hóa, chiếm tỷ trọng lớn nhất về giá trị sản lượng, thu nhập, vốn, lao động; quyết định hướng sản xuất của hộ, TT. <em>Ví dụ: trồng lúa, cây ăn quả, nuôi lợn…</em></li>
        <li><strong>Ngành sản xuất bổ sung:</strong> Ngành tận dụng sản phẩm phụ, phụ phẩm, đất đai, lao động của ngành chính, bổ trợ cho ngành chính và hạn chế tính thời vụ, rủi ro. <em>Ví dụ: hộ trồng lúa nuôi thêm lợn, gà, cá để tận dụng cám, rơm, phụ phẩm và lấy phân bón ruộng.</em></li>
        <li><strong>Ngành sản xuất phụ:</strong> Ngành tận dụng lao động, thời gian nhàn rỗi, nguyên liệu tại chỗ; quy mô và tỷ trọng nhỏ. <em>Ví dụ: chế biến nông sản, thủ công mỹ nghệ, dịch vụ.</em></li>
      </ul>
      <p class="note-box"><strong>Ví dụ cơ cấu hợp lý theo giá trị sản lượng:</strong> Ngành chính 70% – Ngành bổ sung 20% – Ngành phụ 10%.</p>
    `
  },
  {
    id: 'c2-04',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Quy mô sản xuất',
    number: 'Chương 2 – Câu 4',
    title: 'Khái niệm quy mô sản xuất và phân tích các yếu tố ảnh hưởng đến quy mô của hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Quy mô YTSX', 'Quy mô kinh doanh', '5 yếu tố ảnh hưởng'],
    outline: [
      'Phân biệt Quy mô sản xuất (YTSX) và Quy mô kinh doanh (khối lượng/giá trị SP trong 1 năm)',
      '5 yếu tố ảnh hưởng: PHSX; Cơ sở vật chất – kỹ thuật; Nhân tố con người (chủ hộ); Diện tích đất canh tác; Vốn sản xuất'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <ul>
        <li><strong>Quy mô sản xuất (quy mô các YTSX):</strong> Là số lượng các yếu tố sản xuất trong hộ, TT lớn hay nhỏ; quy mô hộ, TT là tổng hợp quy mô sản xuất các ngành trong hộ.</li>
        <li><strong>Quy mô kinh doanh:</strong> Là khối lượng hay giá trị sản phẩm thu được trong một khoảng thời gian (thường là 1 năm).</li>
      </ul>
      <h4>2. Năm yếu tố ảnh hưởng đến quy mô</h4>
      <ol>
        <li><strong>PHSX được lựa chọn:</strong> Là cơ sở để xác định quy mô phù hợp.</li>
        <li><strong>Trình độ trang bị cơ sở vật chất – kỹ thuật:</strong> Công cụ, máy móc tác động tích cực, cho phép mở rộng quy mô.</li>
        <li><strong>Nhân tố con người (đặc biệt là chủ hộ, TT):</strong> Sự năng động, linh hoạt, ý chí, kiến thức và năng lực quản lý.</li>
        <li><strong>Diện tích đất canh tác:</strong> Tùy thuộc quỹ đất của địa phương và khả năng tích tụ đất.</li>
        <li><strong>Vốn sản xuất:</strong> Số vốn chủ hộ có và huy động được quyết định trực tiếp đến quy mô sản xuất.</li>
      </ol>
    `
  },
  {
    id: 'c2-05',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Phương hướng sản xuất',
    number: 'Chương 2 – Câu 5',
    title: 'Những lưu ý đối với chủ trang trại trong lựa chọn PHSX cho hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Thông tin thị trường', 'Đánh giá đúng tiềm năng', 'Ứng dụng KH-CN'],
    outline: [
      'Tiếp cận, xử lý kịp thời & năng động các yếu tố thị trường',
      'Phân tích, đánh giá đúng tiềm năng nội tại của hộ/TT',
      'Mạnh dạn đưa tiến bộ khoa học – công nghệ vào sản xuất'
    ],
    answerHtml: `
      <ul>
        <li>Chủ hộ, trang trại cần <strong>tiếp cận, xử lý kịp thời và năng động các yếu tố thị trường</strong> (cung – cầu, giá cả, đối thủ cạnh tranh).</li>
        <li><strong>Phân tích và đánh giá đúng tiềm năng của hộ, trang trại</strong> (đất đai, vốn, lao động, trình độ, điều kiện tự nhiên, hạ tầng) để lựa chọn PHSX và xây dựng quy mô sản xuất hợp lý.</li>
        <li><strong>Mạnh dạn đưa tiến bộ khoa học – công nghệ</strong> vào sản xuất nhằm nâng cao năng suất, chất lượng và khả năng cạnh tranh.</li>
      </ul>
    `
  },
  {
    id: 'c2-06',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Phương hướng sản xuất',
    number: 'Chương 2 – Câu 6',
    title: 'Tại sao điều chỉnh, bổ sung PHSX trong trang trại là thường xuyên, còn thay đổi PHSX là hãn hữu?',
    difficulty: 'Trọng tâm',
    keywords: ['Điều chỉnh tỷ trọng', 'Thay đổi mục tiêu SX', 'Chi phí TSCĐ', 'Rủi ro cao'],
    outline: [
      'Điều chỉnh, bổ sung: Không đổi mục tiêu, chỉ tăng/giảm quy mô ngành (70/20/10 → 60/30/10), chi phí thấp, thích ứng nhanh → thường xuyên',
      'Thay đổi PHSX: Đổi mục tiêu/ngành chính (70/20/10 → 40/50/10), phải đầu tư lại toàn bộ TSCĐ, đào tạo lại LĐ, tìm thị trường mới, rủi ro cao → hãn hữu'
    ],
    answerHtml: `
      <ul>
        <li><strong>Điều chỉnh, bổ sung PHSX là thường xuyên:</strong> Không làm thay đổi hướng và mục tiêu sản xuất, chỉ tăng hoặc giảm số lượng ngành và quy mô từng ngành (<em>ví dụ: ngành chính 70% → 60%; chăn nuôi 20% → 30%; phụ 10%</em>). Chi phí thấp, dễ thực hiện, giúp trang trại thích ứng nhanh với biến động giá cả, thị trường, thời tiết, dịch bệnh, nguồn vốn → <strong>diễn ra thường xuyên</strong>.</li>
        <li><strong>Thay đổi PHSX là hãn hữu:</strong> Làm thay đổi mục tiêu và ngành sản xuất chính (<em>ví dụ: ngành chính 70% → 40%; chăn nuôi 20% → 50%</em>). Khi đó phải đầu tư lại toàn bộ TSCĐ (chuồng trại, vườn cây, máy móc), đào tạo lại lao động, tìm lại thị trường tiêu thụ, mất thời gian thu hồi vốn, rủi ro rất cao → rất tốn kém, chủ hộ phải cân nhắc kỹ nên <strong>chỉ xảy ra hãn hữu</strong> (khi thị trường hoặc điều kiện tự nhiên thay đổi căn bản).</li>
      </ul>
    `
  },
  {
    id: 'c2-07',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Hệ thống chỉ tiêu',
    number: 'Chương 2 – Câu 7',
    title: 'Hệ thống chỉ tiêu đánh giá trình độ chuyên môn hóa (CMH) và sự phối hợp các ngành trong PHSX của hộ, trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['K = 1 / Σ(Pi × i)', 'Chỉ tiêu trực tiếp & gián tiếp', 'GO, IC, VA, MI, LN'],
    outline: [
      'Hệ số CMH: K = 1 / Σ(Pi × i) kèm ví dụ tính (70%, 20%, 10% → K = 0,71)',
      'Chỉ tiêu đánh giá sự phối hợp các ngành (trực tiếp & gián tiếp)',
      'Chỉ tiêu đánh giá kết quả, hiệu quả PHSX (GO, IC, VA, TC, MI, LN và các tỷ suất)'
    ],
    answerHtml: `
      <h4>1. Chỉ tiêu đánh giá mức độ chuyên môn hóa (CMH)</h4>
      <div class="formula-box">K = 1 / Σ(P<sub>i</sub> × i)</div>
      <p>Trong đó: <code>P<sub>i</sub></code> là tỷ trọng (dạng số thập phân) của ngành <em>i</em> (theo giá trị sản lượng, giá trị hàng hóa, diện tích…) đã xếp theo <strong>thứ tự giảm dần</strong>; <code>i</code> là số thứ tự của ngành (1, 2, 3…). <code>K</code> càng gần 1 thì mức CMH càng cao (1 ngành chiếm 100% → <code>K = 1</code>).</p>
      <p class="note-box"><strong>Ví dụ:</strong> Ngành 1 chiếm 70%, ngành 2 chiếm 20%, ngành 3 chiếm 10% → Σ = 0,7×1 + 0,2×2 + 0,1×3 = 1,4 → <strong>K = 1 / 1,4 ≈ 0,71</strong>.</p>
      <h4>2. Chỉ tiêu đánh giá sự phối hợp các ngành</h4>
      <ul>
        <li><strong>Chỉ tiêu trực tiếp:</strong> Cơ cấu giá trị sản lượng; cơ cấu giá trị sản phẩm hàng hóa.</li>
        <li><strong>Chỉ tiêu gián tiếp:</strong> Cơ cấu diện tích đất canh tác; cơ cấu hao phí lao động; cơ cấu vốn đầu tư cho các ngành.</li>
      </ul>
      <h4>3. Chỉ tiêu đánh giá kết quả, hiệu quả PHSX</h4>
      <p>Số lượng và giá trị sản phẩm các loại/năm (GO); giá trị sản phẩm hàng hóa; năng suất cây trồng/suất sản phẩm gia súc, trọng lượng thịt hơi xuất chuồng; giá trị gia tăng <code>VA = GO − IC</code>; tổng chi phí sản xuất (TC), chi phí trung gian (IC); giá thành sản phẩm; thu nhập hỗn hợp (MI); lợi nhuận <code>LN = GO − TC</code>; các tỷ suất <code>LN/TC</code>, <code>LN/IC</code>, <code>LN/công LĐ</code>; <code>MI/TC</code>, <code>MI/IC</code>, <code>MI/công LĐ</code>.</p>
    `
  },
  {
    id: 'c2-08',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Hệ thống chỉ tiêu',
    number: 'Chương 2 – Câu 8',
    title: 'Hệ thống chỉ tiêu đánh giá quy mô sản xuất của hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Chỉ tiêu trực tiếp', 'Chỉ tiêu gián tiếp', 'Khối lượng & giá trị SP', 'Đất – LĐ – TLSX – Vốn'],
    outline: [
      'Chỉ tiêu trực tiếp: Khối lượng/giá trị SP và SP hàng hóa trong 1 năm',
      'Chỉ tiêu gián tiếp: Diện tích đất/mặt nước, số lượng lao động, số lượng TLSX, tổng số vốn'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Hệ thống chỉ tiêu đánh giá quy mô sản xuất">
        <table>
          <thead><tr><th>Nhóm chỉ tiêu</th><th>Nội dung cụ thể</th></tr></thead>
          <tbody>
            <tr><th>Chỉ tiêu trực tiếp</th><td>Khối lượng sản phẩm, khối lượng sản phẩm hàng hóa; giá trị sản phẩm, giá trị sản phẩm hàng hóa (trong 1 năm)</td></tr>
            <tr><th>Chỉ tiêu gián tiếp</th><td>Số lượng diện tích (đất canh tác, mặt nước…); số lượng lao động; số lượng TLSX (máy móc, chuồng trại, đàn gia súc…); tổng số vốn</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 'c2-09',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Liên hệ thực tiễn',
    number: 'Chương 2 – Câu 9 (Mở rộng)',
    title: 'Chuyên môn hóa, đa dạng hóa là gì? Lấy ví dụ cụ thể. Tại sao phải chuyên môn hóa kết hợp với các ngành?',
    difficulty: 'Vận dụng cao',
    keywords: ['Phân công lao động xã hội', 'Đa dạng hóa sản phẩm', '5 lý do kết hợp ngành'],
    outline: [
      'Khái niệm Chuyên môn hóa sản xuất & Kết hợp các ngành (đa dạng hóa)',
      'Ví dụ cụ thể (công nghiệp nhựa / thực phẩm hoặc nông nghiệp)',
      '5 lý do phải kết hợp CMH và đa dạng hóa'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <ul>
        <li><strong>Chuyên môn hóa sản xuất:</strong> Là hình thức biểu hiện sự phân công lao động xã hội để sản xuất ra sản phẩm theo yêu cầu của xã hội; xác định cho một ngành, vùng, doanh nghiệp, trang trại hay hộ sản xuất loại sản phẩm gì.</li>
        <li><strong>Kết hợp các ngành (đa dạng hóa):</strong> Mỗi trang trại lựa chọn một vài nông sản chính (cây trồng, vật nuôi) làm sản phẩm hàng hóa chủ yếu, đồng thời kết hợp sản xuất một số sản phẩm khác để khai thác hiệu quả hơn các điều kiện sẵn có của trang trại.</li>
      </ul>
      <h4>2. Ví dụ cụ thể</h4>
      <ul>
        <li><strong>Chuyên môn hóa:</strong> Trong công nghiệp sản xuất nhựa, kỹ sư chuyên môn hóa áp dụng công nghệ và quy trình nhựa chuyên sâu để tạo sản phẩm chất lượng cao; hoặc trong nông nghiệp, trang trại chuyên canh dâu tây công nghệ cao.</li>
        <li><strong>Đa dạng hóa:</strong> Một công ty thực phẩm mở rộng từ 1 sản phẩm sang thực phẩm đóng gói sẵn, thực phẩm hữu cơ, thực phẩm làm đẹp tự nhiên để tăng sức cạnh tranh và mở rộng khách hàng.</li>
      </ul>
      <h4>3. Tại sao phải chuyên môn hóa kết hợp với các ngành?</h4>
      <ol>
        <li>Đầu ra (phụ phẩm) của ngành này là đầu vào của ngành khác.</li>
        <li>Giảm thiểu rủi ro (thị trường, giá cả, dịch bệnh).</li>
        <li>Hạn chế tính thời vụ trong sử dụng lao động, đất đai và máy móc.</li>
        <li>Giúp hộ/trang trại khai thác tối đa điều kiện tự nhiên và nguồn lực sẵn có.</li>
        <li>Nâng cao năng suất lao động và hiệu quả kinh tế chung.</li>
      </ol>
    `
  },
  {
    id: 'c2-10',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Liên hệ thực tiễn',
    number: 'Chương 2 – Câu 10 (Case Study)',
    title: 'Phân tích mô hình thực tế “Trang trại dâu tây” (Chủ trang trại Trần Lan Hương – Hải Dương)',
    difficulty: 'Vận dụng cao',
    keywords: ['Trần Lan Hương – Hải Dương', 'Quy mô 2 ha', 'Doanh thu 3,61 tỷ', 'Vốn 6 tỷ', 'Bán trực tiếp & chế biến'],
    outline: [
      'Thông tin chung: Chủ TT Trần Lan Hương (26 tuổi, 6 năm KN), 13 LĐ (mùa vụ 25 người), Hưng Thái – Ninh Giang – Hải Dương',
      'PHSX: Chính (dâu tây), Phụ (chế biến mứt/nước ép), Bổ sung (cà chua, dưa lưới, hoa hồng)',
      'Quy mô 2 ha; Vốn gần 4 tỷ đối ứng + > 2 tỷ huy động; Doanh thu 3,61 tỷ/năm',
      'Kế hoạch tiêu thụ đa kênh & khó khăn tiêu thụ (quả mềm, không chất bảo quản, thời gian thu hoạch ngắn)'
    ],
    answerHtml: `
      <ul>
        <li><strong>Chủ trang trại:</strong> Trần Lan Hương (26 tuổi, 6 năm kinh nghiệm), địa điểm tại Hưng Thái, Ninh Giang, Hải Dương.</li>
        <li><strong>Lao động:</strong> 13 lao động thường xuyên (vào mùa vụ khoảng 25 người).</li>
        <li><strong>Hướng chuyên môn hóa & cơ cấu ngành:</strong>
          <ul>
            <li><em>Ngành sản xuất chính:</em> Sản xuất dâu tây.</li>
            <li><em>Ngành sản xuất phụ:</em> Chế biến mứt dâu, nước ép đóng gói bán lẻ và bán trực tuyến.</li>
            <li><em>Ngành sản xuất bổ sung:</em> Trồng rau củ quả khác (cà chua, dưa lưới, hoa hồng).</li>
          </ul>
        </li>
        <li><strong>Quy mô & Tài chính:</strong> Diện tích <strong>2 ha</strong>; vốn đối ứng nhà đầu tư gần <strong>4 tỷ đồng</strong>, vốn huy động hơn <strong>2 tỷ đồng</strong>; tổng doanh thu hàng năm <strong>3.610.000.000 đồng</strong> (đạt vượt chuẩn TT 02/2020 cho trang trại trồng trọt: ≥ 1 ha và ≥ 1 tỷ/năm).</li>
        <li><strong>Kế hoạch tiêu thụ:</strong> Kết hợp 2 hình thức: (1) Cho khách tham quan hái trực tiếp tại vườn; (2) Bán buôn, bán lẻ tại địa phương và các tỉnh lân cận (hợp đồng mua bán, cửa hàng thực phẩm sạch ở TP lớn, hệ thống siêu thị, chế biến mứt sấy khô đóng hộp, cấp đông dâu tây tươi).</li>
        <li><strong>Khó khăn tiêu thụ:</strong> Thời gian thu hoạch ngắn và yêu cầu nghiêm ngặt về an toàn thực phẩm; quả mềm, không dùng chất bảo quản nên khó vận chuyển xa vì dễ dập nát, hư hỏng.</li>
      </ul>
    `
  },
  {
    id: 'c2-11',
    chapter: 'ch2',
    chapterLabel: 'Chương 2',
    subtopic: 'Liên hệ thực tiễn',
    number: 'Chương 2 – Câu 11 (Ví dụ)',
    title: 'Lấy ví dụ thực tế về ngành sản xuất chính, ngành sản xuất phụ và ngành sản xuất bổ sung trong trang trại',
    difficulty: 'Cơ bản',
    keywords: ['Mô hình ông Lộc – Bắc Giang', 'Nuôi cá & trồng lúa', 'Nuôi lợn – cây ăn quả', 'Đinh lăng – bồ câu – thỏ'],
    outline: [
      'Mô hình SXKD của ông Lộc tại tỉnh Bắc Giang',
      'Ngành chính: Nuôi cá, trồng lúa',
      'Ngành phụ/bổ trợ: Nuôi lợn (lấy phân nuôi cá), trồng cây ăn quả',
      'Ngành bổ sung: Đinh lăng, kim tiền thảo, nuôi bồ câu, nuôi thỏ'
    ],
    answerHtml: `
      <p><strong>Ví dụ về hoạt động sản xuất kinh doanh của ông Lộc tại tỉnh Bắc Giang:</strong></p>
      <ul>
        <li><strong>Ngành sản xuất chính:</strong> Nuôi cá, trồng lúa.</li>
        <li><strong>Ngành sản xuất phụ (theo bài học):</strong> Nuôi lợn (lấy phân nuôi cá), trồng cây ăn quả (đu đủ, táo Đài Loan, bưởi, dưa hấu).</li>
        <li><strong>Ngành sản xuất bổ sung:</strong> Trồng cây dược liệu (đinh lăng, kim tiền thảo), nuôi bồ câu, nuôi thỏ.</li>
      </ul>
      <p class="note-box"><strong>Gợi ý khi làm bài thi:</strong> Có thể kết hợp phân tích mối liên kết tuần hoàn trong mô hình này (phụ phẩm lúa làm thức ăn chăn nuôi, phân lợn làm thức ăn cho cá, cây ăn quả và dược liệu tận dụng đất bờ ao và lao động nhàn rỗi).</p>
    `
  },

  // ==================== CHƯƠNG 5 (21 CÂU) ====================
  {
    id: 'c5-01',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Đất đai',
    number: 'Chương 5 – Câu 1',
    title: 'Vai trò, đặc điểm của đất đai trong trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Luật Đất đai 2022', 'TLSX chủ yếu không thay thế', 'Số lượng có hạn', 'Khả năng tái tạo độ màu mỡ'],
    outline: [
      '3 nhóm đất theo Luật Đất đai 2022 (nông nghiệp, phi nông nghiệp, chưa sử dụng)',
      '2 vai trò của đất đai trong trang trại',
      '2 nhóm đặc điểm: Nguồn gốc đất đai & Đặc tính tự nhiên (có hạn, cố định, tái tạo được độ phì)'
    ],
    answerHtml: `
      <h4>1. Phân nhóm đất theo Luật Đất đai 2022</h4>
      <p>Gồm 3 nhóm: <strong>đất nông nghiệp</strong> (đất trồng cây hàng năm gồm trồng lúa và cây hàng năm khác; đất trồng cây lâu năm; rừng sản xuất, rừng phòng hộ, rừng đặc dụng; đất nuôi trồng thủy sản; đất làm muối; đất nông nghiệp khác), <strong>đất phi nông nghiệp</strong> và <strong>đất chưa sử dụng</strong>.</p>
      <h4>2. Vai trò của đất đai</h4>
      <ol>
        <li>Là <strong>tư liệu sản xuất chủ yếu, không thể thay thế</strong> trong nông nghiệp (cây trồng, vật nuôi, thủy sản đều gắn với đất và mặt nước).</li>
        <li>Là <strong>chỗ dựa, địa điểm</strong> xây dựng các công trình của trang trại (nhà ở, kho, chuồng trại, đường nội bộ, thủy lợi…).</li>
      </ol>
      <h4>3. Đặc điểm của đất đai</h4>
      <ul>
        <li><strong>Về nguồn gốc đất đai:</strong> Có đất giao, đất thuê, đất nhận chuyển nhượng, đất khai hoang… nên quyền và nghĩa vụ sử dụng khác nhau.</li>
        <li><strong>Về tự nhiên – kinh tế:</strong> Số lượng có hạn, vị trí cố định, nhưng <em>khả năng tái tạo độ màu mỡ rất lớn</em> nếu sử dụng và bồi dưỡng hợp lý (khác với các TLSX khác bị hao mòn dần).</li>
      </ul>
    `
  },
  {
    id: 'c5-02',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Đất đai',
    number: 'Chương 5 – Câu 2',
    title: 'Mục đích, yêu cầu tổ chức sử dụng đất đai trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Chi phí thấp nhất', 'Lượng đất ít nhất', 'Quy hoạch vùng', 'Bảo vệ & tái tạo đất'],
    outline: [
      '3 mục đích tổ chức sử dụng đất',
      '4 yêu cầu tổ chức sử dụng đất trong trang trại'
    ],
    answerHtml: `
      <h4>1. Mục đích</h4>
      <ul>
        <li>Sản xuất ngày càng nhiều sản phẩm với chi phí thấp nhất.</li>
        <li>Đáp ứng tốt nhất các yêu cầu của quá trình sản xuất với lượng đất ít nhất.</li>
        <li>Khai thác phù hợp với yêu cầu thị trường, nâng cao hiệu quả sử dụng đất.</li>
      </ul>
      <h4>2. Yêu cầu</h4>
      <ul>
        <li>Sử dụng đất đầy đủ và có hiệu quả.</li>
        <li>Đặt việc tổ chức sử dụng đất của trang trại trong quá trình tổ chức sử dụng đất của cả vùng.</li>
        <li>Chú ý bố trí đất sản xuất các loại sản phẩm cũng như từng loại sản phẩm trong trang trại.</li>
        <li>Gắn việc sử dụng với bảo vệ, tái tạo và khôi phục chất lượng đất đai.</li>
      </ul>
    `
  },
  {
    id: 'c5-03',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Đất đai',
    number: 'Chương 5 – Câu 3',
    title: 'Các cách phân loại đất đai trong tổ chức sử dụng đất đai của trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['8 cách phân loại', 'Mục đích', 'Tưới tiêu', 'Độ phì', 'Cơ giới', 'Vị trí', 'Nguồn gốc', 'Tính chất'],
    outline: [
      '8 căn cứ phân loại: Luật Đất đai 2022; Mục đích sử dụng; Tình hình tưới tiêu; Chất lượng/độ phì; Thành phần cơ giới; Vị trí; Nguồn gốc; Tính chất đất'
    ],
    answerHtml: `
      <ol>
        <li><strong>Theo Luật Đất đai 2022:</strong> Đất nông nghiệp, đất phi nông nghiệp, đất chưa sử dụng (và các loại đất chi tiết trong nhóm đất nông nghiệp).</li>
        <li><strong>Căn cứ mục đích sử dụng đất.</strong></li>
        <li><strong>Căn cứ tình hình tưới tiêu:</strong> Đất chủ động tưới tiêu, đất phụ thuộc nước trời…</li>
        <li><strong>Căn cứ chất lượng đất:</strong> Tốt, trung bình, xấu / theo độ phì.</li>
        <li><strong>Căn cứ thành phần cơ giới đất:</strong> Đất cát, đất thịt, đất sét…</li>
        <li><strong>Căn cứ vị trí của đất:</strong> Xa/gần nhà, đường giao thông, nguồn nước.</li>
        <li><strong>Căn cứ nguồn gốc đất đai:</strong> Đất được giao, thuê, nhận chuyển nhượng, đất khai hoang…</li>
        <li><strong>Căn cứ tính chất của đất:</strong> Đất chua, mặn, phèn, bạc màu…</li>
      </ol>
    `
  },
  {
    id: 'c5-04',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Đất đai',
    number: 'Chương 5 – Câu 4',
    title: 'Nội dung bố trí sử dụng đất đai của trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Đất nào cây, con ấy', 'Xác định ranh giới', '6 bước tiến hành'],
    outline: [
      'Nguyên tắc: “Đất nào cây, con ấy”',
      'Nội dung bố trí: ranh giới, đất trồng trọt/thủy sản, đất xây dựng',
      '6 bước tiến hành theo trình tự từ phân loại đất đến cải tạo, bồi dưỡng đất'
    ],
    answerHtml: `
      <ul>
        <li><strong>Nguyên tắc:</strong> <em>“Đất nào cây, con ấy”</em> – bố trí cây trồng, vật nuôi phù hợp với đặc tính của từng loại đất.</li>
        <li><strong>Nội dung bố trí:</strong> Xác định ranh giới đất đai; bố trí đất trồng trọt, đất nuôi trồng thủy sản; bố trí đất xây dựng (nhà ở, khu phục vụ sản xuất, công trình).</li>
        <li><strong>Các bước tiến hành:</strong> Phân loại đất → Xác định quy mô đất (quy mô tối ưu, quy mô có thể làm giàu) → Xác định cơ cấu cây trồng, vật nuôi → Bố trí đất đai cho từng loại → Bố trí đất xây dựng → Cải tạo, bảo vệ, bồi dưỡng đất.</li>
      </ul>
    `
  },
  {
    id: 'c5-05',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Đất đai',
    number: 'Chương 5 – Câu 5',
    title: 'Nội dung tổ chức sử dụng đất trồng trọt và nuôi trồng thủy sản của trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Cơ cấu diện tích', 'Bố trí từng loại cây/thủy sản', 'Đất xây dựng công trình', 'Cải tạo trực tiếp & gián tiếp'],
    outline: [
      '4 nội dung: Xác định cơ cấu diện tích; Bố trí đất cho từng loại cây & thủy sản; Bố trí đất xây dựng công trình; Cải tạo, bảo vệ & bồi dưỡng đất (trực tiếp + gián tiếp)'
    ],
    answerHtml: `
      <ol>
        <li><strong>Xác định cơ cấu diện tích trồng trọt và nuôi trồng thủy sản:</strong> Căn cứ PHSX, nhu cầu thị trường, điều kiện đất đai, vốn, lao động.</li>
        <li><strong>Bố trí đất đai phù hợp</strong> với từng loại cây trồng và đối tượng nuôi trồng thủy sản.</li>
        <li><strong>Bố trí đất xây dựng công trình:</strong> Đất xây dựng nhà ở, các khu phục vụ sản xuất và công trình hỗ trợ (kho, chuồng trại, sân phơi, đường nội bộ, hệ thống tưới tiêu…).</li>
        <li><strong>Cải tạo, bảo vệ và bồi dưỡng đất:</strong>
          <ul>
            <li><em>Tác động trực tiếp:</em> Thông qua biện pháp canh tác (làm đất, bón phân hữu cơ/vô cơ hợp lý…).</li>
            <li><em>Tác động gián tiếp:</em> Hạn chế ảnh hưởng xấu đến đất (chống xói mòn, ô nhiễm, bảo vệ rừng đầu nguồn…).</li>
          </ul>
        </li>
      </ol>
    `
  },
  {
    id: 'c5-06',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Vốn',
    number: 'Chương 5 – Câu 6',
    title: 'Khái niệm, phân loại vốn và mối quan hệ giữa vốn cố định (VCĐ) và vốn lưu động (VLĐ) trong trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Biểu hiện bằng tiền của tài sản', 'Vốn cố định & Khấu hao', 'Vốn lưu động', 'Vốn tự có & Vốn vay'],
    outline: [
      'Khái niệm vốn của trang trại',
      'Phân loại theo tính chất/chức năng (VCĐ, VLĐ) & mối quan hệ cân đối giữa VCĐ và VLĐ',
      'Phân loại theo nguồn gốc hình thành (vốn tự có, vốn đi vay)'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p><strong>Vốn của trang trại</strong> là biểu hiện bằng tiền của toàn bộ tài sản (tư liệu sản xuất và tiền) được đầu tư vào sản xuất kinh doanh của trang trại nhằm mục đích sinh lời.</p>
      <h4>2. Phân loại</h4>
      <ul>
        <li><strong>Theo tính chất, chức năng:</strong>
          <ul>
            <li><em>Vốn cố định (VCĐ):</em> Giá trị TSCĐ (máy móc, thiết bị, chuồng trại, công trình XDCB, vườn cây lâu năm, đàn gia súc cơ bản…); tham gia nhiều chu kỳ SX, chuyển giá trị dần vào sản phẩm qua khấu hao.</li>
            <li><em>Vốn lưu động (VLĐ):</em> Giá trị TSLĐ (giống, phân bón, thức ăn, thuốc, nhiên liệu, tiền trả công, tiền mặt…); chỉ tham gia 1 chu kỳ SX, chuyển toàn bộ giá trị vào sản phẩm.</li>
          </ul>
        </li>
        <li><strong>Theo nguồn gốc hình thành:</strong> Vốn tự có (tích lũy của chủ TT, vốn góp) và vốn đi vay (người thân, tổ chức, dự án, ngân hàng).</li>
      </ul>
      <h4>3. Quan hệ giữa VCĐ và VLĐ</h4>
      <p class="note-box">Hai loại vốn <strong>bổ sung cho nhau</strong> và phải có tỷ lệ cân đối tùy từng ngành: thiếu VLĐ thì TSCĐ không phát huy được công suất; ngược lại thừa VCĐ so với VLĐ gây lãng phí; tăng đầu tư VCĐ (cơ giới hóa…) thường kéo theo tăng nhu cầu VLĐ.</p>
    `
  },
  {
    id: 'c5-07',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Vốn',
    number: 'Chương 5 – Câu 7',
    title: 'Chính sách vốn để phát triển trang trại ở nước ta?',
    difficulty: 'Cơ bản',
    keywords: ['Chương trình 06-CTr/TU', 'Chương trình 13-CTr/TU', 'Tự tích lũy là cơ bản', 'Vai trò HTX & tín dụng'],
    outline: [
      'Chương trình 06-CTr/TU (10/11/1996) và Chương trình 13-CTr/TU về tích tụ ruộng đất & SX hàng hóa',
      'Chủ trương huy động vốn: dựa vào tích lũy bản thân là cơ bản, kết hợp hỗ trợ vay vốn từ HTX và tổ chức tín dụng'
    ],
    answerHtml: `
      <ul>
        <li><strong>Chương trình 06-CTr/TU (10/11/1996) và Chương trình 13-CTr/TU:</strong> Chủ trương tích tụ ruộng đất, phát triển kinh tế nông thôn theo hướng sản xuất hàng hóa; khuyến khích ai giỏi nghề gì làm nghề đó; đẩy mạnh phân bổ lại lao động ở nông thôn, sản xuất quy mô ngày càng lớn.</li>
        <li><strong>Chủ trương huy động vốn:</strong> Cơ bản dựa vào năng lực tích lũy của bản thân trang trại; trong trường hợp hộ, trang trại cần vay vốn thì Chương trình 06 quy định rõ nhiệm vụ của hợp tác xã (và các tổ chức tín dụng) trong việc hỗ trợ.</li>
      </ul>
    `
  },
  {
    id: 'c5-08',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Vốn',
    number: 'Chương 5 – Câu 8',
    title: 'Xác định nhu cầu vốn xây dựng cơ bản (XDCB) và vốn lưu động (VLĐ) trong trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['VXDCB = ΣMi + ΣGi + Σ(Ki × Qj × Pi)', 'VLĐ = Σ(Ki × Qj × Pi)', 'Ví dụ vụ lúa 122,66 tỷ'],
    outline: [
      'Thành phần & công thức vốn đầu tư XDCB',
      'Công thức nhu cầu vốn lưu động (VLĐ)',
      'Ví dụ minh họa từ bài tập kế hoạch vụ lúa 2.000 ha (122,66 tỷ đồng)'
    ],
    answerHtml: `
      <h4>1. Nhu cầu vốn đầu tư XDCB</h4>
      <p>Gồm: chuẩn bị đất đai, chuồng trại; mua sắm máy móc, thiết bị, công cụ; chi phí đầu tư lần đầu cho TSCĐ (cây trồng dài ngày, đàn vật nuôi cơ bản); các khoản chi bổ sung thường xuyên trong thời kỳ kiến thiết cơ bản.</p>
      <div class="formula-box">V<sub>XDCB</sub> = ΣM<sub>i</sub> + ΣG<sub>i</sub> + Σ(K<sub>i</sub> × Q<sub>j</sub> × P<sub>i</sub>)</div>
      <p>Trong đó: <code>M<sub>i</sub></code>: tiền mua sắm TLSX; <code>G<sub>i</sub></code>: tiền mua cây, con giống cơ bản; <code>Q<sub>j</sub></code>: khối lượng công việc trong thời gian đầu tư XDCB; <code>K<sub>i</sub></code>: định mức tiêu hao vật tư hoặc lao động thuê ngoài; <code>P<sub>i</sub></code>: đơn giá vật tư.</p>
      <h4>2. Nhu cầu vốn lưu động (VLĐ)</h4>
      <div class="formula-box">V<sub>LĐ</sub> = Σ(K<sub>i</sub> × Q<sub>j</sub> × P<sub>i</sub>)</div>
      <p>Trong đó: <code>K<sub>i</sub></code>: định mức tiêu hao loại vật tư <em>i</em>; <code>Q<sub>j</sub></code>: khối lượng sản phẩm hoặc công việc <em>j</em>; <code>P<sub>i</sub></code>: đơn giá vật tư <em>i</em>.</p>
      <p class="note-box"><strong>Ví dụ (Bài tập kế hoạch vụ lúa 2.000 ha):</strong> VLĐ = Giống 3,0 tỷ + Phân N, P, K 13,21 tỷ + Thuốc 1,8 tỷ + Lao động 98,0 tỷ + Làm đất, vận chuyển, chi khác 5,4 tỷ + Thuê đất 1,25 tỷ = <strong>122,66 tỷ đồng</strong>.</p>
    `
  },
  {
    id: 'c5-09',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Vốn',
    number: 'Chương 5 – Câu 9',
    title: 'Các nguồn vốn vay trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Người thân quen', 'Tổ chức & dự án', 'Ngân hàng & tổ chức tín dụng'],
    outline: [
      '3 nguồn vốn vay: Người thân quen; Tổ chức & dự án (quỹ hỗ trợ, HTX, NGO); Tổ chức tín dụng & ngân hàng (nguồn chủ yếu)'
    ],
    answerHtml: `
      <ul>
        <li><strong>Vay, mượn người thân quen:</strong> Lãi thấp hoặc không lãi, thủ tục đơn giản nhưng số lượng nhỏ, không ổn định.</li>
        <li><strong>Vay của các tổ chức, các dự án:</strong> Quỹ hỗ trợ nông dân, dự án giảm nghèo, tổ chức phi chính phủ, hợp tác xã…</li>
        <li><strong>Vay của các tổ chức tín dụng, ngân hàng:</strong> Là nguồn chủ yếu, số lượng lớn, nhưng yêu cầu thủ tục, tài sản bảo đảm và lãi suất theo quy định.</li>
      </ul>
    `
  },
  {
    id: 'c5-10',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Vốn',
    number: 'Chương 5 – Câu 10',
    title: 'Những vấn đề cần chú ý có tính nguyên tắc trong vay vốn đối với trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Có vay có trả', 'Sinh lợi > Lợi tức phải trả', 'Nguy cơ mất thanh toán', 'Nguyên tắc vàng vay vốn'],
    outline: [
      'Có vay, có trả đúng hạn cả gốc và lãi',
      'Mức sinh lợi từ tiền vay − tổng lợi tức phải trả > 0 (vay phải có lãi)',
      'Cảnh giác nguy cơ mất khả năng thanh toán (dấu hiệu phá sản)',
      'Nguyên tắc vàng: kéo dài thời hạn vay, rút ngắn thời điểm vay thực tế'
    ],
    answerHtml: `
      <ul>
        <li><strong>Có vay, có trả:</strong> Hoàn trả đúng hạn cả tiền gốc và tiền lãi để giữ uy tín tín dụng.</li>
        <li><strong>Hiệu quả sử dụng vốn vay dương:</strong> Hiệu số giữa mức sinh lợi từ tiền vay và tổng lợi tức phải trả phải luôn là một số dương (<em>vay phải có lãi</em>).</li>
        <li><strong>Cảnh giác nguy cơ mất khả năng thanh toán:</strong> Đây là dấu hiệu trực tiếp của sự phá sản.</li>
        <li><strong>Nguyên tắc vàng:</strong> <em>Kéo dài thời điểm trả nợ (thời hạn vay) và rút ngắn thời điểm vay thực tế</em> (chỉ giải ngân vay khi thực sự cần chi).</li>
      </ul>
    `
  },
  {
    id: 'c5-11',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Lao động',
    number: 'Chương 5 – Câu 11',
    title: 'Khái niệm và phân loại lao động trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Số lượng & chất lượng LĐ', 'LĐ hộ vs LĐ thuê ngoài', 'Thường xuyên vs Thời vụ', 'Quản lý – Kỹ thuật – Giản đơn'],
    outline: [
      'Khái niệm: xét trên 2 mặt số lượng và chất lượng',
      'Phân loại theo 3 tiêu thức: Nguồn gốc; Thời gian; Chức năng & trình độ'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p><strong>Lao động trong trang trại</strong> là những người tham gia hoạt động sản xuất kinh doanh của trang trại, được xem xét trên hai mặt: <em>số lượng</em> (số người, số ngày/giờ công) và <em>chất lượng</em> (trình độ chuyên môn, kỹ năng, sức khỏe, ý thức).</p>
      <h4>2. Phân loại</h4>
      <ul>
        <li><strong>Theo nguồn gốc:</strong> Lao động của hộ (chủ TT và thành viên gia đình, không trả công bằng tiền) và lao động thuê ngoài.</li>
        <li><strong>Theo thời gian:</strong> Lao động thường xuyên (hợp đồng dài hạn) và lao động thời vụ, theo công việc.</li>
        <li><strong>Theo chức năng, trình độ:</strong> Lao động quản lý, lao động kỹ thuật, lao động giản đơn.</li>
      </ul>
    `
  },
  {
    id: 'c5-12',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Lao động',
    number: 'Chương 5 – Câu 12',
    title: 'Cơ sở pháp lý của việc thuê mướn lao động trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Bộ luật Lao động', 'Hợp đồng lao động', 'Điều kiện độ tuổi (Điều 6)', 'NQ 03/2000/NQ-CP'],
    outline: [
      'Thực hiện theo Bộ luật Lao động (áp dụng mọi ngành kinh tế)',
      'Hợp đồng lao động là cơ sở pháp lý của quan hệ thuê mướn',
      'Ký trực tiếp hoặc qua người được ủy quyền hợp pháp; tuân thủ độ tuổi (Điều 6)',
      'Chính sách LĐ trang trại tại NQ 03/2000/NQ-CP (02/02/2000)'
    ],
    answerHtml: `
      <ul>
        <li>Thuê mướn lao động thực hiện theo <strong>Bộ luật Lao động</strong> – bộ luật duy nhất áp dụng trong mọi ngành kinh tế, bao gồm nông nghiệp.</li>
        <li>Cơ sở pháp lý của mối quan hệ giữa người lao động và người sử dụng lao động là <strong>hợp đồng lao động</strong>.</li>
        <li><strong>Ký kết hợp đồng:</strong> Trực tiếp giữa người sử dụng lao động với người lao động, hoặc với người được ủy quyền hợp pháp thay mặt nhóm người lao động; lưu ý điều kiện về độ tuổi (Điều 6).</li>
        <li>Chính sách về lao động trong trang trại được quy định tại <strong>Nghị quyết 03/2000/NQ-CP ngày 02/02/2000</strong>.</li>
      </ul>
    `
  },
  {
    id: 'c5-13',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Lao động',
    number: 'Chương 5 – Câu 13',
    title: 'Căn cứ và phương pháp lập kế hoạch nhu cầu lao động trong trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['Định mức hao phí LĐ', 'Nhu cầu ngày công', 'Nhu cầu số người', 'Ví dụ 2.000 ha lúa'],
    outline: [
      '4 căn cứ: Định mức hao phí LĐ; Khối lượng công việc; Thời gian hoàn thành; Kinh nghiệm năm trước',
      '2 công thức tính nhu cầu ngày công và nhu cầu số người lao động',
      'Ví dụ tính cho 2.000 ha lúa (490.000 công → 24.500 người trong 20 ngày)'
    ],
    answerHtml: `
      <h4>1. Căn cứ lập kế hoạch</h4>
      <p>Định mức hao phí lao động cho từng công việc; khối lượng công việc (theo lịch mùa vụ); thời gian phải hoàn thành công việc; kinh nghiệm của những năm trước.</p>
      <h4>2. Phương pháp & Công thức</h4>
      <div class="formula-box">
        Nhu cầu số ngày công việc A = Khối lượng công việc A / Mức lao động công việc A<br>
        Nhu cầu số người hoàn thành việc A = Khối lượng công việc A / (Mức lao động việc A × Số ngày hoàn thành)
      </div>
      <p class="note-box"><strong>Ví dụ:</strong> Trồng 2.000 ha lúa, định mức 245 công/ha → Nhu cầu = <strong>490.000 công</strong>. Nếu phải hoàn thành trong 20 ngày thì cần 490.000 / 20 = <strong>24.500 người</strong>.</p>
    `
  },
  {
    id: 'c5-14',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Lao động',
    number: 'Chương 5 – Câu 14',
    title: 'Quy trình xác định nhu cầu thuê lao động trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Nhu cầu LĐ − LĐ gia đình', 'Tìm nguồn thuê', 'Ký hợp đồng thuê'],
    outline: [
      'Bước 1: Xác định loại, số lượng (= nhu cầu − LĐ gia đình) và thời điểm thuê',
      'Bước 2: Tìm nguồn thuê (người thân/gần gũi; người từ nơi khác đến)',
      'Bước 3: Ký hợp đồng (theo thời gian, hình thức văn bản/miệng, cá nhân/tập thể)'
    ],
    answerHtml: `
      <ol>
        <li><strong>Xác định nhu cầu thuê mướn:</strong> Loại lao động cần thuê; số lượng mỗi loại (<code>= Nhu cầu lao động − Số lao động gia đình có thể huy động</code>); thời điểm bắt đầu và kết thúc thuê thêm.</li>
        <li><strong>Tìm nguồn thuê mướn:</strong> Những người thân hoặc có quan hệ gần gũi; người lao động từ nơi khác đến tìm việc.</li>
        <li><strong>Ký hợp đồng thuê:</strong> Xét theo thời gian (hợp đồng thường xuyên, hợp đồng theo một công việc nhất định); xét theo hình thức (văn bản hoặc miệng); xét theo đối tác (cá nhân hoặc tập thể do đại diện ký).</li>
      </ol>
      <p class="note-box"><strong>Ví dụ:</strong> Trong bài tập hạch toán, lúa cần 8 công/sào/vụ, gồm 6 công LĐ gia đình và 2 công phải thuê ngoài (chi phí thuê = 2 × 200 = 400 nghìn đ/sào/vụ).</p>
    `
  },
  {
    id: 'c5-15',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý Lao động',
    number: 'Chương 5 – Câu 15',
    title: 'Các hình thức trả công khi thuê lao động trong trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Hợp đồng khoán', 'Hợp đồng công nhật', 'Chi phí cơ hội lao động'],
    outline: [
      'Trả công theo hợp đồng khoán (căn cứ khối lượng, chất lượng SP/công việc)',
      'Trả công theo hợp đồng công nhật (căn cứ thời gian làm việc & trình độ)',
      'Lưu ý kinh tế về thuê ngoài và đi làm thuê'
    ],
    answerHtml: `
      <ul>
        <li><strong>Trả công theo hợp đồng khoán:</strong> Căn cứ số lượng, chất lượng sản phẩm hoặc công việc và đơn giá, hoặc kết quả hoàn thành ghi trong hợp đồng khoán (ưu điểm: khuyến khích năng suất, dễ kiểm soát chi phí).</li>
        <li><strong>Trả công theo hợp đồng công nhật:</strong> Căn cứ thời gian làm việc (ngày, giờ) của từng loại lao động, có tính đến trình độ lành nghề, nghiệp vụ của từng người.</li>
      </ul>
      <p class="note-box"><strong>Lưu ý:</strong> Trang trại thiếu lao động thì thuê; hoặc lao động của trang trại có thể đi làm thuê bên ngoài khi thu nhập đi làm thuê cao hơn tiền công trả cho lao động thuê vào.</p>
    `
  },
  {
    id: 'c5-16',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Hệ thống chỉ tiêu',
    number: 'Chương 5 – Câu 16',
    title: 'Các chỉ tiêu đánh giá trình độ, kết quả, hiệu quả tổ chức sử dụng đất, vốn và lao động?',
    difficulty: 'Trọng tâm',
    keywords: ['HS SDRĐ', 'Năng suất đất', 'Số vòng quay VLĐ', 'MI/Vốn', 'Tỷ suất sử dụng LĐ', 'MI/công LĐ'],
    outline: [
      'Đất đai: Kết quả (HS SDRĐ), Thâm canh (CP/đơn vị DT), Hiệu quả (GO/đất, MI/đất, năng suất cây)',
      'Vốn: Kết quả (Số vòng quay VLĐ, Số ngày 1 vòng luân chuyển), Hiệu quả (GO/Vốn, VA/Vốn, MI/Vốn, LN/Vốn)',
      'Lao động: Kết quả (Tỷ suất sử dụng LĐ), Hiệu quả (NSLĐ, GO/công, MI/công)'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Các chỉ tiêu đánh giá đất, vốn, lao động">
        <table>
          <thead><tr><th>Yếu tố</th><th>Chỉ tiêu và công thức</th><th>Ví dụ (Bài hạch toán 12 sào)</th></tr></thead>
          <tbody>
            <tr>
              <th>Đất đai</th>
              <td>
                <strong>Kết quả:</strong> DT đất NN, đất canh tác BQ/hộ, nhân khẩu, LĐ; <code>HS SDRĐ = Tổng DT gieo trồng / Tổng DT canh tác</code>.<br>
                <strong>Thâm canh:</strong> Hao phí LĐ, TLSX, chi phí vật chất trên 1 đơn vị diện tích.<br>
                <strong>Hiệu quả:</strong> Năng suất đất = Giá trị SP/năm ÷ Tổng DT canh tác; Năng suất cây trồng = Khối lượng SP ÷ DT gieo trồng; Thu nhập/đơn vị DT.
              </td>
              <td>
                HS SDRĐ = 24 / 12 = <strong>2,0 lần</strong><br>
                CP BQ = 21.232 / 12 = <strong>1.769 nghìn đ/sào</strong><br>
                GO/đất = <strong>4.940</strong>; MI/đất = <strong>3.171</strong> nghìn đ/sào/năm
              </td>
            </tr>
            <tr>
              <th>Vốn</th>
              <td>
                <strong>Trình độ, kết quả:</strong> VCĐ, VLĐ / đơn vị DT gieo trồng; <code>Số vòng quay VLĐ = Giá trị SP trong kỳ / VLĐ bình quân</code>; <code>Số ngày 1 vòng = Số ngày trong kỳ / Số vòng quay VLĐ</code>.<br>
                <strong>Hiệu quả:</strong> GO/Vốn; VA/Vốn; MI/Vốn; LN/Vốn; hệ số chiếm dụng VCĐ, VLĐ.
              </td>
              <td>
                Vòng quay = 59.280 / 21.232 ≈ <strong>2,79 vòng/năm</strong><br>
                Số ngày/vòng = 360 / 2,79 ≈ <strong>129 ngày</strong><br>
                MI/Vốn = 38.048 / 21.232 ≈ <strong>1,79 đ/đ</strong>
              </td>
            </tr>
            <tr>
              <th>Lao động</th>
              <td>
                <strong>Trình độ, kết quả:</strong> Số LĐ bình quân trong hộ/TT; <code>Tỷ suất sử dụng LĐ = Số LĐ thực tế làm việc / Số LĐ có khả năng tham gia LĐ</code>.<br>
                <strong>Hiệu quả:</strong> Năng suất LĐ = Khối lượng (hoặc giá trị) SP ÷ Số LĐ tham gia (người, ngày, giờ); MI/công LĐ.
              </td>
              <td>
                Công LĐ gia đình = <strong>168 công/năm</strong><br>
                GO/công = <strong>352,9</strong> nghìn đ<br>
                MI/công = <strong>226,5</strong> nghìn đ
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 'c5-17',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý TLSX',
    number: 'Chương 5 – Câu 17',
    title: 'Khái niệm và phân loại tư liệu sản xuất (TLSX)?',
    difficulty: 'Cơ bản',
    keywords: ['Tư liệu lao động', 'Đối tượng lao động', 'TSCĐ (> 1 năm & giá trị lớn)', 'TSLĐ (1 chu kỳ)', 'Vật rẻ tiền mau hỏng'],
    outline: [
      'Khái niệm TLSX',
      'Phân loại theo vai trò: Tư liệu lao động & Đối tượng lao động',
      'Phân loại theo luân chuyển giá trị: TSCĐ (2 điều kiện) & TSLĐ (gồm cả vật rẻ tiền, mau hỏng)'
    ],
    answerHtml: `
      <h4>1. Khái niệm</h4>
      <p><strong>Tư liệu sản xuất (TLSX)</strong> là yếu tố vật chất cần thiết để hộ, trang trại tiến hành các hoạt động sản xuất.</p>
      <h4>2. Phân loại</h4>
      <ul>
        <li><strong>Theo vai trò trong sản xuất:</strong>
          <ul>
            <li><em>Tư liệu lao động:</em> Máy móc, thiết bị, cày bừa, nông cụ… tác động lên đối tượng lao động.</li>
            <li><em>Đối tượng lao động:</em> Đất đai, cây trồng, vật nuôi, giống, phân bón, thức ăn chăn nuôi, thuốc thú y…</li>
          </ul>
        </li>
        <li><strong>Theo đặc tính luân chuyển giá trị:</strong>
          <ul>
            <li><em>Tài sản cố định (TSCĐ):</em> Thỏa mãn 2 điều kiện: thời gian sử dụng dài (<strong>&gt; 1 năm</strong>) và giá trị tương đối lớn theo quy định của Bộ Tài chính (máy móc thiết bị, vườn cây lâu năm, đàn gia súc cơ bản, công trình XDCB: đường, điện, chuồng trại…).</li>
            <li><em>Tài sản lưu động (TSLĐ):</em> Chỉ tham gia 1 chu kỳ sản xuất, hình thái vật chất biến mất, chuyển giá trị một lần vào chi phí sản phẩm (giống, phân bón, thức ăn, thuốc BVTV, nhiên liệu…). Một số TSLĐ có đặc tính giống TSCĐ nhưng không đủ tiêu chuẩn giá trị gọi là <strong>vật rẻ tiền, mau hỏng</strong>.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: 'c5-18',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý TLSX',
    number: 'Chương 5 – Câu 18',
    title: 'Nguyên tắc mua sắm trang bị tư liệu sản xuất trong hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Phù hợp PHSX & quy mô', 'Điều kiện tự nhiên vùng', 'Đáp ứng thời vụ', 'Hiệu quả kinh tế cao'],
    outline: [
      '4 nguyên tắc: Phù hợp PHSX & quy mô; Phù hợp điều kiện tự nhiên; Đáp ứng yêu cầu thời vụ; Cho hiệu quả kinh tế cao'
    ],
    answerHtml: `
      <ol>
        <li>Phù hợp với <strong>phương hướng sản xuất và quy mô sản xuất</strong> của hộ, trang trại.</li>
        <li>Phù hợp với <strong>điều kiện tự nhiên</strong> của từng vùng (đất đai, khí hậu, địa hình).</li>
        <li>Đáp ứng <strong>yêu cầu thời vụ</strong> trong sản xuất nông nghiệp.</li>
        <li>Phải cho <strong>hiệu quả kinh tế cao</strong> (chi phí mua sắm và sử dụng thấp hơn lợi ích mang lại).</li>
      </ol>
    `
  },
  {
    id: 'c5-19',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý TLSX',
    number: 'Chương 5 – Câu 19',
    title: 'Nội dung tổ chức sử dụng TLSX là tài sản cố định (TSCĐ) trong hộ, trang trại?',
    difficulty: 'Trọng tâm',
    keywords: ['S = Q / W', 'Stv = Qtv / Wtv', 'Mức khấu hao', 'Tỷ lệ khấu hao (%)'],
    outline: [
      '1. Xác định nhu cầu TSCĐ: S = Q/W và Stv = Qtv/Wtv (lưu ý khi vào/hết thời vụ)',
      '2. Tổ chức mua sắm (chọn nhà cung cấp, hợp đồng chặt chẽ)',
      '3. Tổ chức sử dụng (bố trí, phối hợp, đúng quy trình, bảo dưỡng)',
      '4. Khấu hao TSCĐ (công thức Mức KH, Tỷ lệ KH + ví dụ máy 100 triệu)'
    ],
    answerHtml: `
      <ol>
        <li><strong>Xác định nhu cầu TSCĐ:</strong> Căn cứ loại công việc, khối lượng, thời gian hoàn thành, công suất máy.
          <div class="formula-box">S = Q / W &nbsp;(1) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; S<sub>tv</sub> = Q<sub>tv</sub> / W<sub>tv</sub> &nbsp;(2)</div>
          <p>Trong đó <code>S</code>: số máy cần mua; <code>Q</code>: khối lượng công việc; <code>W</code>: năng suất bình quân 1 TSCĐ; <code>tv</code>: thời vụ. Nếu mua theo (1) cần giải quyết thiếu máy khi vào thời vụ; nếu mua theo (2) cần bố trí việc làm cho máy khi hết thời vụ.</p>
        </li>
        <li><strong>Tổ chức mua sắm:</strong> Chọn nhà cung cấp thích hợp, ký hợp đồng với ràng buộc chặt chẽ.</li>
        <li><strong>Tổ chức sử dụng:</strong> Bố trí sắp xếp TSCĐ; phối hợp các loại TSCĐ; khai thác đúng quy trình; chăm sóc kỹ thuật, sửa chữa, bảo quản tốt.</li>
        <li><strong>Khấu hao TSCĐ</strong> (tích lũy quỹ thay mới khi TSCĐ cũ hết khả năng làm việc):
          <div class="formula-box">
            Mức khấu hao = (Nguyên giá TSCĐ + Chi phí sửa chữa lớn − Giá trị đào thải) / Số năm sử dụng<br>
            Tỷ lệ khấu hao (%) = (Mức khấu hao / Nguyên giá TSCĐ) × 100
          </div>
          <p class="note-box"><strong>Ví dụ:</strong> Máy nguyên giá 100 triệu, sửa chữa lớn 10 triệu, giá trị đào thải 10 triệu, dùng 10 năm → Mức KH = (100 + 10 − 10) / 10 = <strong>10 triệu/năm</strong>; Tỷ lệ KH = <strong>10%</strong>.</p>
        </li>
      </ol>
    `
  },
  {
    id: 'c5-20',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Quản lý TLSX',
    number: 'Chương 5 – Câu 20',
    title: 'Nội dung tổ chức sử dụng TLSX là tài sản lưu động (TSLĐ) trong hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['STSLĐ = Q × ĐMTSLĐ', 'Lựa chọn nhà cung cấp', 'Dự trữ & bảo quản'],
    outline: [
      'Xác định nhu cầu TSLĐ: STSLĐ = Q × ĐMTSLĐ (+ ví dụ giống lúa)',
      'Lựa chọn nhà cung cấp thuận tiện, giá hợp lý, chất lượng',
      'Tổ chức sử dụng: dự trữ đúng, dùng đúng quy trình, bảo quản an toàn'
    ],
    answerHtml: `
      <ul>
        <li><strong>Xác định nhu cầu TSLĐ:</strong> Căn cứ khối lượng công việc từng loại, định mức tiêu hao TSLĐ trên mỗi đơn vị công việc và lượng cần dự trữ.
          <div class="formula-box">S<sub>TSLĐ</sub> = Q × ĐM<sub>TSLĐ</sub></div>
          <p class="note-box"><strong>Ví dụ:</strong> Giống lúa 30 kg/ha × 2.000 ha = <strong>60.000 kg (60 tấn)</strong>.</p>
        </li>
        <li><strong>Lựa chọn nhà cung cấp:</strong> Nơi thuận tiện, giá mua hợp lý, chất lượng bảo đảm.</li>
        <li><strong>Tổ chức sử dụng:</strong> Dự trữ đúng thời gian và khối lượng; thực hiện đúng quy trình sản xuất (đúng khối lượng, đúng thời gian, đúng phương thức); bảo quản nơi khô ráo, thoáng mát, không làm giảm chất lượng và không gây ô nhiễm môi trường.</li>
      </ul>
    `
  },
  {
    id: 'c5-21',
    chapter: 'ch5',
    chapterLabel: 'Chương 5',
    subtopic: 'Hệ thống chỉ tiêu',
    number: 'Chương 5 – Câu 21',
    title: 'Chỉ tiêu đánh giá hiệu quả sử dụng tư liệu sản xuất (TSCĐ và TSLĐ) trong hộ, trang trại?',
    difficulty: 'Cơ bản',
    keywords: ['Năng suất máy', 'Giá thành đơn vị công việc', 'LĐ được giải phóng', 'Hiệu quả sử dụng vật tư'],
    outline: [
      'Đối với TSCĐ: Chỉ tiêu trực tiếp (năng suất máy, thời gian, giá thành 1 đơn vị CV) & Chỉ tiêu gián tiếp (LĐ giải phóng, tăng năng suất, thu nhập)',
      'Đối với TSLĐ: Mức đầu tư TSLĐ/đơn vị DT & Sản lượng SP thu được/đơn vị TSLĐ đầu tư'
    ],
    answerHtml: `
      <h4>1. Đối với Tài sản cố định (TSCĐ)</h4>
      <ul>
        <li><strong>Chỉ tiêu trực tiếp:</strong> Năng suất máy; chi phí thời gian để hoàn thành 1 đơn vị công việc; giá thành 1 đơn vị công việc.</li>
        <li><strong>Chỉ tiêu gián tiếp:</strong> Số lao động, sức kéo được giải phóng do áp dụng máy, công cụ cải tiến; mức tăng năng suất cây trồng và sản phẩm gia súc; mức tăng sản lượng, sản lượng hàng hóa; mức tăng năng suất lao động, thu nhập và tích lũy.</li>
      </ul>
      <h4>2. Đối với Tài sản lưu động (TSLĐ)</h4>
      <ul>
        <li>Mức đầu tư TSLĐ bằng hiện vật, giá trị trên 1 đơn vị diện tích.</li>
        <li>Sản lượng sản phẩm thu được trên 1 đơn vị TSLĐ đầu tư (hiệu quả sử dụng vật tư).</li>
      </ul>
    `
  },

  // ==================== PHẦN B: 4 DẠNG BÀI TẬP TÍNH TOÁN EXCEL ====================
  {
    id: 'bt-01',
    chapter: 'bt',
    chapterLabel: 'Phần B – Bài tập',
    subtopic: 'Hạch toán & Quy hoạch tuyến tính',
    number: 'Bài tập 1 (Excel)',
    title: 'Hạch toán kinh tế hộ (12 sào: Lúa, Ngô, Khoai lang) & Bài toán Quy hoạch tuyến tính tối đa hóa MI',
    difficulty: 'Vận dụng cao',
    keywords: ['GO = 59.280', 'TC = 21.232', 'MI = 38.048', 'HS SDRĐ = 2,0', 'Max F = 79.008 (X3 = 12)'],
    outline: [
      'Tính Sản lượng (kg), Doanh thu GO (59.280), Chi phí 1 sào/vụ (976; 982; 416) & Tổng chi phí (21.232)',
      'Tính Thu nhập hỗn hợp MI = GO − CP = 38.048 (kiểm tra chéo GO − IC = VA = 44.784)',
      'Tính MI/công LĐ gia đình (94,00; 68,67; 1.097,33; cả hộ 226,48) & HS SDRĐ = 2,00 lần',
      'Lập & giải bài toán QHTT: Max F = 564X1 + 618X2 + 6584X3 → Nghiệm tối ưu X1=0, X2=0, X3=12, F=79.008'
    ],
    answerHtml: `
      <p><strong>Đề bài tóm tắt:</strong> Hộ có 12 sào đất canh tác (Lúa 6 sào, Ngô 4 sào, Khoai lang 2 sào), mỗi loại 2 vụ/năm. Năng suất (kg/sào/vụ): 220; 200; 700. Giá bán (1000đ/kg): 7; 8; 10. Lãi suất vay 0,8%/tháng (Lúa vay 500×4 tháng; Ngô 450×5 tháng; Khoai 0). Nguồn lực mỗi vụ: tối đa 140 công LĐ và 8.000 nghìn đồng vốn.</p>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng kết quả hạch toán kinh tế hộ">
        <table>
          <thead><tr><th>Chỉ tiêu (ĐVT: 1000đ nếu là tiền)</th><th>Lúa (6 sào)</th><th>Ngô (4 sào)</th><th>Khoai lang (2 sào)</th><th>Cả hộ</th></tr></thead>
          <tbody>
            <tr><th>1. Sản lượng (kg/năm)</th><td>2.640</td><td>1.600</td><td>2.800</td><td>—</td></tr>
            <tr><th>2. Doanh thu GO (1000đ/năm)</th><td>18.480</td><td>12.800</td><td>28.000</td><td><strong>59.280</strong></td></tr>
            <tr><th>3.1. Chi phí 1 sào/vụ</th><td>976</td><td>982</td><td>416</td><td>—</td></tr>
            <tr><th>3.2. Tổng chi phí (1000đ/năm)</th><td>11.712</td><td>7.856</td><td>1.664</td><td><strong>21.232</strong></td></tr>
            <tr><th>4. Thu nhập hỗn hợp MI</th><td>6.768</td><td>4.944</td><td>26.336</td><td><strong>38.048</strong></td></tr>
            <tr><th>5. Công LĐ gia đình (công/năm)</th><td>72</td><td>72</td><td>24</td><td><strong>168</strong></td></tr>
            <tr><th>5.2. MI / công LĐ gia đình</th><td>94,00</td><td>68,67</td><td>1.097,33</td><td><strong>226,48</strong></td></tr>
            <tr><th>MI / sào / vụ</th><td>564</td><td>618</td><td>6.584</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Kiểm tra chéo GO – IC – VA – MI:</strong> GO = 59.280; IC = 14.496 → VA = 44.784; MI = VA − công thuê ngoài (6.400) − lãi vay (336) = <strong>38.048</strong> ✔.</li>
        <li><strong>Hệ số sử dụng ruộng đất (HS SDRĐ):</strong> <code>(6×2 + 4×2 + 2×2) / 12 = 24 / 12 = 2,00 lần</code>.</li>
      </ul>
      <h4>Câu 6 – Bài toán Quy hoạch tuyến tính (đã chuẩn hóa số liệu)</h4>
      <div class="formula-box">
        Max F = 564X<sub>1</sub> + 618X<sub>2</sub> + 6584X<sub>3</sub><br>
        Ràng buộc Đất: X<sub>1</sub> + X<sub>2</sub> + X<sub>3</sub> ≤ 12<br>
        Ràng buộc Lao động: 8X<sub>1</sub> + 10X<sub>2</sub> + 6X<sub>3</sub> ≤ 140<br>
        Ràng buộc Vốn: 976X<sub>1</sub> + 982X<sub>2</sub> + 416X<sub>3</sub> ≤ 8.000 &nbsp; (X<sub>i</sub> ≥ 0)
      </div>
      <p class="note-box"><strong>Nghiệm tối ưu:</strong> <code>X<sub>1</sub> = 0</code> (lúa), <code>X<sub>2</sub> = 0</code> (ngô), <code>X<sub>3</sub> = 12 sào</code> (khoai lang).<br>
      <strong>MI tối đa:</strong> <code>F = 6.584 × 12 = 79.008 nghìn đ/vụ</code> (gấp 4,15 lần hiện trạng 19.024). Lao động dùng 72/140 công (dư 68 công); Vốn dùng 4.992/8.000 nghìn đ (dư 3.008).</p>
    `
  },
  {
    id: 'bt-02',
    chapter: 'bt',
    chapterLabel: 'Phần B – Bài tập',
    subtopic: 'Kế hoạch SX – KT – TC',
    number: 'Bài tập 2 (Excel)',
    title: 'Lập kế hoạch sản xuất – kỹ thuật – tài chính vụ lúa Đông Xuân 2027 (10.000 tấn) & Hạch toán hiệu quả',
    difficulty: 'Vận dụng cao',
    keywords: ['2.000 ha (thuê 500 ha)', 'Tổng vốn vay 122,66 tỷ', 'Lãi vay 5,89 tỷ', 'Lỗ 68,55 tỷ', 'Giá hòa vốn 12.855 đ/kg'],
    outline: [
      'Nhu cầu đất: 10.000 / 5 = 2.000 ha (có sẵn 1.500 ha, thuê thêm 500 ha = 1,25 tỷ)',
      'Tính nhu cầu giống, phân N-P-K, thuốc BVTV, lao động (490.000 công = 98 tỷ), làm đất, vận chuyển, chi khác → Tổng vốn vay 122,66 tỷ',
      'Lãi vay 6 tháng (0,8%/tháng = 4,8%): 5,88768 tỷ → Tổng chi phí: 128,54768 tỷ',
      'Doanh thu: 60 tỷ → Lỗ 68,55 tỷ (giá thành 12.855 đ/kg > giá bán 6.000 đ/kg) + Phân tích độ nhạy (LĐ gia đình hoặc định mức 24,5 công/ha)'
    ],
    answerHtml: `
      <h4>1. Kế hoạch nguồn lực & Vốn đầu tư (1000đ)</h4>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Kế hoạch nguồn lực vụ lúa Đông Xuân 2027">
        <table>
          <thead><tr><th>Khoản mục</th><th>Khối lượng (cho 2.000 ha)</th><th>Đơn giá</th><th>Thành tiền (1000đ)</th></tr></thead>
          <tbody>
            <tr><th>Thuê đất (2.000 − 1.500)</th><td>500 ha</td><td>2.500</td><td>1.250.000</td></tr>
            <tr><th>Giống (30 kg/ha)</th><td>60.000 kg</td><td>50</td><td>3.000.000</td></tr>
            <tr><th>Phân N (300 kg/ha)</th><td>600.000 kg</td><td>10</td><td>6.000.000</td></tr>
            <tr><th>Phân P (450 kg/ha)</th><td>900.000 kg</td><td>3,5</td><td>3.150.000</td></tr>
            <tr><th>Phân K (145 kg/ha)</th><td>290.000 kg</td><td>14</td><td>4.060.000</td></tr>
            <tr><th>Thuốc trừ sâu + trừ cỏ</th><td>2.000 ha × (600 + 300)</td><td>900</td><td>1.800.000</td></tr>
            <tr><th>Lao động (245 công/ha)</th><td>490.000 công</td><td>200</td><td>98.000.000</td></tr>
            <tr><th>Làm đất + Vận chuyển + Chi khác</th><td>2.000 ha × (1.800+300+600)</td><td>2.700</td><td>5.400.000</td></tr>
            <tr><th>Tổng vốn đầu tư (vốn vay)</th><td colspan="2">Cộng toàn bộ các khoản trên</td><td><strong>122.660.000 (122,66 tỷ)</strong></td></tr>
            <tr><th>Lãi vay 6 tháng (0,8%/tháng)</th><td colspan="2">122.660.000 × 0,8% × 6</td><td><strong>5.887.680 (5,89 tỷ)</strong></td></tr>
            <tr><th>Tổng chi phí (gốc + lãi)</th><td colspan="2">122,66 tỷ + 5,89 tỷ</td><td><strong>128.547.680 (128,55 tỷ)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Hạch toán hiệu quả & Kết luận</h4>
      <ul>
        <li><strong>Doanh thu:</strong> <code>10.000 tấn × 6.000 đ/kg = 60,00 tỷ đồng</code>.</li>
        <li><strong>Lợi nhuận:</strong> <code>60,00 − 128,55 = -68,55 tỷ đồng (LỖ)</code>. Tỷ suất LN/CP = <strong>-53,3%</strong>; Doanh thu/CP = <strong>0,467 lần</strong>.</li>
        <li><strong>Giá thành / Giá hòa vốn:</strong> <code>12.855 đ/kg</code> (gấp hơn 2 lần giá bán 6.000 đ/kg).</li>
        <li><strong>Nguyên nhân & Độ nhạy:</strong> Chi phí lao động 98 tỷ chiếm <strong>76%</strong> tổng chi phí. Nếu là LĐ gia đình không trả công → thu nhập hỗn hợp <strong>+34,16 tỷ</strong>; nếu định mức LĐ thực tế là 24,5 công/ha (bị nhập nhầm gấp 10) → tổng CP 36,11 tỷ, lãi <strong>+23,89 tỷ</strong> (giá hòa vốn 3.611 đ/kg).</li>
      </ul>
    `
  },
  {
    id: 'bt-03',
    chapter: 'bt',
    chapterLabel: 'Phần B – Bài tập',
    subtopic: 'Phân bổ đầu vào (MVP)',
    number: 'Bài tập 3 (Excel)',
    title: 'Phân bổ đầu vào (1): Phân đạm cho Lúa, Ngô, Khoai (Đủ vốn & Giới hạn 10 kg N)',
    difficulty: 'Trọng tâm',
    keywords: ['MVP ≥ Pn', 'Cân bằng giá trị cận biên', 'TH1: 9-10-11 (LN 1.181)', 'TH2: 4-3-3 (LN 730)'],
    outline: [
      'TH1 (Đủ khả năng): Bón đến khi MVP ≥ Pn (= 10) → Lúa 9 kg, Ngô 10 kg, Khoai 11 kg (tổng 30 kg, LN tăng thêm 1.181)',
      'TH2 (Giới hạn 10 kg N): Xếp MVP giảm dần, chọn 10 kg cao nhất → Lúa 4 kg, Ngô 3 kg, Khoai 3 kg (LN tăng thêm 730)'
    ],
    answerHtml: `
      <p><strong>Nguyên tắc:</strong> (1) Khi không giới hạn vốn: tiếp tục bón thêm 1 kg N chừng nào <code>MVP ≥ P<sub>n</sub> (10)</code>; (2) Khi giới hạn 10 kg N: áp dụng <em>nguyên tắc cân bằng giá trị cận biên</em> – xếp toàn bộ các kg đạm theo MVP giảm dần và chọn 10 kg cao nhất.</p>
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân bổ đạm cho 3 cây trồng">
        <table>
          <thead><tr><th>Phương án</th><th>Lúa (kg)</th><th>Ngô (kg)</th><th>Khoai (kg)</th><th>Tổng N</th><th>Tổng MVP</th><th>Chi phí N</th><th>Lợi nhuận tăng thêm</th></tr></thead>
          <tbody>
            <tr><th>1. Đủ khả năng (MVP ≥ 10)</th><td>9</td><td>10</td><td>11</td><td>30 kg</td><td>1.481</td><td>300</td><td><strong>1.181 nghìn đ</strong></td></tr>
            <tr><th>2. Chỉ có 10 kg N</th><td>4</td><td>3</td><td>3</td><td>10 kg</td><td>830</td><td>100</td><td><strong>730 nghìn đ</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p class="note-box"><strong>Thứ tự 10 kg đầu tiên (TH2):</strong> 100 (Lúa 1), 90 (Lúa 2), 90 (Ngô 1), 85 (Ngô 2), 85 (Khoai 1), 80 (Lúa 3), 80 (Khoai 2), 75 (Lúa 4), 75 (Khoai 3), 70 (Ngô 3). MVP kg cuối của 3 cây là 75; 70; 75 (xấp xỉ nhau → tối ưu).</p>
    `
  },
  {
    id: 'bt-04',
    chapter: 'bt',
    chapterLabel: 'Phần B – Bài tập',
    subtopic: 'Phân bổ đầu vào (MP & MVP)',
    number: 'Bài tập 4 (Excel)',
    title: 'Phân bổ đầu vào (2): Xác định lượng đạm tối ưu cho Lúa (Giá lúa 5.000đ/kg, Giá đạm 10.000đ/kg)',
    difficulty: 'Trọng tâm',
    keywords: ['MP = NS(n) − NS(n-1)', 'MVP = MP × Pl', 'MVP = Pn = 10', 'Tối ưu 8 kg/sào (LN 1.205)'],
    outline: [
      'Tính MP (sản phẩm cận biên) = NS hiện tại − NS liền trước',
      'Tính MVP = MP × 5 (lưu ý sửa giá lúa từ 8 thành 5 theo đúng đề)',
      'So sánh MVP với Pn = 10: dừng tại mức 8 kg/sào (MVP = 10, LN = 1.205 nghìn đ/sào; có thể bón 7 kg để tiết kiệm đạm mà LN vẫn 1.205)'
    ],
    answerHtml: `
      <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng tính lượng đạm tối ưu cho lúa">
        <table>
          <thead><tr><th>Đạm (kg/sào)</th><th>NS (kg/sào)</th><th>MP</th><th>MVP = MP × 5</th><th>MVP − Pn (10)</th><th>Lợi nhuận = 5×NS − 10×N</th></tr></thead>
          <tbody>
            <tr><th>1</th><td>150</td><td>—</td><td>—</td><td>—</td><td>740</td></tr>
            <tr><th>2</th><td>180</td><td>30</td><td>150</td><td>+140</td><td>880</td></tr>
            <tr><th>3</th><td>205</td><td>25</td><td>125</td><td>+115</td><td>995</td></tr>
            <tr><th>4</th><td>225</td><td>20</td><td>100</td><td>+90</td><td>1.085</td></tr>
            <tr><th>5</th><td>240</td><td>15</td><td>75</td><td>+65</td><td>1.150</td></tr>
            <tr><th>6</th><td>250</td><td>10</td><td>50</td><td>+40</td><td>1.190</td></tr>
            <tr><th>7</th><td>255</td><td>5</td><td>25</td><td>+15</td><td><strong>1.205</strong></td></tr>
            <tr><th>8 (Tối ưu)</th><td>257</td><td>2</td><td><strong>10</strong></td><td><strong>0</strong></td><td><strong>1.205</strong></td></tr>
            <tr><th>9</th><td>258</td><td>1</td><td>5</td><td>−5</td><td>1.200</td></tr>
            <tr><th>10</th><td>250</td><td>−8</td><td>−40</td><td>−50</td><td>1.150</td></tr>
          </tbody>
        </table>
      </div>
      <p class="note-box"><strong>Kết luận:</strong> Mức bón tối ưu là <strong>8 kg đạm/sào</strong> (MVP = Pn = 10, năng suất 257 kg/sào, lợi nhuận tối đa 1.205 nghìn đ/sào). Vì mức 7 kg cũng đạt lợi nhuận 1.205 nghìn đ/sào nên nông dân có thể bón <strong>7 kg/sào</strong> để tiết kiệm chi phí và bảo vệ môi trường.</p>
    `
  }
];

window.QLKTH_FORMULAS = [
  {
    group: '1. Chuyên môn hóa & Quy mô (Chương 2)',
    items: [
      { name: 'Hệ số chuyên môn hóa (K)', formula: 'K = 1 / Σ(Pi × i)', note: 'Pi là tỷ trọng (số thập phân) xếp giảm dần; i = 1, 2, 3… K càng gần 1 thì CMH càng cao.' },
      { name: 'Giá trị gia tăng (VA)', formula: 'VA = GO − IC', note: 'GO: Giá trị sản xuất (Doanh thu); IC: Chi phí trung gian.' },
      { name: 'Thu nhập hỗn hợp (MI)', formula: 'MI = VA − (A + T) = GO − TC (chưa tính công LĐ gia đình)', note: 'Bằng Lãi + Giá trị công lao động gia đình.' },
      { name: 'Lợi nhuận (LN)', formula: 'LN = GO − TC', note: 'Các tỷ suất hiệu quả: LN/TC, LN/IC, MI/TC, MI/công LĐ.' }
    ]
  },
  {
    group: '2. Đất đai – Vốn – Lao động (Chương 5)',
    items: [
      { name: 'Hệ số sử dụng ruộng đất (HS SDRĐ)', formula: 'HS SDRĐ = Tổng DT gieo trồng / Tổng DT canh tác', note: 'Đơn vị: lần/năm.' },
      { name: 'Nhu cầu vốn XDCB', formula: 'VXDCB = ΣMi + ΣGi + Σ(Ki × Qj × Pi)', note: 'Mi: mua TLSX; Gi: cây/con giống cơ bản; Ki, Qj, Pi: định mức, khối lượng, đơn giá.' },
      { name: 'Nhu cầu vốn lưu động (VLĐ)', formula: 'VLĐ = Σ(Ki × Qj × Pi)', note: 'Tổng giá trị vật tư, lao động thuê, dịch vụ cho 1 chu kỳ sản xuất.' },
      { name: 'Số vòng quay VLĐ & Số ngày/vòng', formula: 'Số vòng = GO / VLĐ bình quân | Số ngày = 360 / Số vòng', note: 'Vòng quay càng cao, vốn luân chuyển càng nhanh.' },
      { name: 'Nhu cầu Lao động', formula: 'Số công = Q / Mức LĐ | Số người = Q / (Mức LĐ × Số ngày)', note: 'LĐ cần thuê = Nhu cầu LĐ − LĐ gia đình huy động được.' }
    ]
  },
  {
    group: '3. Tư liệu sản xuất & Khấu hao (Chương 5)',
    items: [
      { name: 'Nhu cầu máy móc (TSCĐ)', formula: 'S = Q / W  |  Stv = Qtv / Wtv', note: 'Q: khối lượng công việc; W: năng suất 1 máy; tv: thời vụ.' },
      { name: 'Mức khấu hao TSCĐ hàng năm', formula: 'MKH = (Nguyên giá + Sửa chữa lớn − Giá trị đào thải) / Số năm SD', note: 'Tỷ lệ khấu hao (%) = (MKH / Nguyên giá) × 100.' },
      { name: 'Nhu cầu Tài sản lưu động', formula: 'STSLĐ = Q × ĐMTSLĐ', note: 'Khối lượng công việc × Định mức tiêu hao TSLĐ.' }
    ]
  },
  {
    group: '4. Phân bổ đầu vào tối ưu (Phần B)',
    items: [
      { name: 'Sản phẩm cận biên (MP)', formula: 'MP = NS(n) − NS(n−1)', note: 'Phần năng suất tăng thêm khi bón thêm 1 đơn vị đầu vào.' },
      { name: 'Giá trị sản phẩm cận biên (MVP)', formula: 'MVP = MP × Giá sản phẩm (P_sp)', note: 'Điều kiện tối ưu khi đủ vốn: bón đến khi MVP ≥ Pn (giá đầu vào).' },
      { name: 'Phân bổ khi hạn chế nguồn lực', formula: 'MVP1 / P1 ≈ MVP2 / P2 ≈ MVP3 / P3', note: 'Nguyên tắc cân bằng giá trị cận biên: xếp MVP giảm dần và phân bổ cho đến khi hết đầu vào.' }
    ]
  },
  {
    group: '5. Mốc pháp lý & Tiêu chí Trang trại (Chương 1)',
    items: [
      { name: 'Nghị quyết 10 BCT (5/4/1988)', formula: 'Hộ nông dân là đơn vị kinh tế tự chủ', note: 'Nền tảng phát triển KTHND ở Việt Nam.' },
      { name: 'Nghị quyết 03/2000/NQ-CP (2/2/2000)', formula: 'Khái niệm KTTT & chính sách lao động trang trại', note: 'Tỷ trọng sản phẩm hàng hóa > 95%.' },
      { name: 'Thông tư 02/2020/TT-BNNPTNT', formula: 'Trồng trọt ≥1tỷ/1ha | Thủy sản & Tổng hợp ≥2tỷ/1ha | Chăn nuôi ≥2tỷ | Lâm nghiệp ≥1tỷ/10ha | Muối ≥0,35tỷ/1ha', note: 'Chuyên ngành: 1 lĩnh vực > 50% cơ cấu giá trị SX; Tổng hợp: không lĩnh vực nào > 50%.' }
    ]
  }
];

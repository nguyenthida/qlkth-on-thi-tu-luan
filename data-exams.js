// Ngân hàng 15 Đề thi thử chuẩn form 3 câu tự luận (90 phút - Thang điểm 10: 3đ + 3đ + 4đ)
// Kèm đáp án chi tiết & thang điểm tự chấm (rubric)

window.QLKTH_EXAMS = [
  {
    id: 'de-01',
    code: 'Đề số 01',
    title: 'Đề Tổng Hợp Chuẩn 01 – Hộ, Quản lý TT & Hạch toán KTH',
    tag: 'Tổng hợp chuẩn',
    duration: 90,
    focus: 'Chương 1 + Bài tập Hạch toán & QHTT',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-01',
        prompt: 'Trình bày khái niệm hộ, hộ nông dân và kinh tế hộ nông dân (KTHND). Phân biệt khái niệm “hộ” và “gia đình”.',
        rubric: [
          { text: 'Nêu đủ các quan niệm về Hộ (nhấn mạnh yếu tố bắt buộc chung ngân quỹ)', points: 1.0 },
          { text: 'Trình bày đúng khái niệm Hộ nông dân (F. Ellis 1988, NQ 10 BCT) và KTHND', points: 1.0 },
          { text: 'Lập bảng phân biệt Hộ và Gia đình (3 tiêu chí) + nêu mối quan hệ', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm Hộ (1,0đ):</strong> Theo LHQ là những người sống chung mái nhà, ăn chung, làm chung, chung ngân quỹ; GS. Mc Gê nhấn mạnh ăn chung mâm cơm; Nhóm hệ thống thế giới coi là đơn vị kinh tế; <em>Quan niệm mới</em>: có thể không ở chung/không cùng huyết tộc nhưng <strong>bắt buộc chung ngân quỹ</strong>.</p>
          <p><strong>2. Hộ nông dân & KTHND (1,0đ):</strong> Hộ nông dân (F. Ellis 1988) kiếm sống từ ruộng đất, dùng chủ yếu LĐ gia đình, nằm trong hệ thống kinh tế rộng lớn hơn; NQ 10 BCT (5/4/1988) xác định là đơn vị kinh tế tự chủ. KTHND là đơn vị kinh tế có đất đai & TLSX của hộ, dùng chủ yếu sức LĐ của hộ, tham gia từng phần vào thị trường.</p>
          <p><strong>3. Phân biệt Hộ và Gia đình (1,0đ):</strong> Xuất phát điểm (Kinh tế vs Xã hội/hôn nhân); Tính chất (Đơn vị KT độc lập vs Phụ thuộc); Thành viên (Có thể ngoài huyết tộc nếu chung ngân quỹ vs Gắn huyết thống/hôn nhân). Gia đình là loại hình hộ cơ bản.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c1-11',
        prompt: 'Phân tích 4 nội dung (chức năng) của quản lý trang trại và trình bày các nhân tố ảnh hưởng đến quản lý kinh tế hộ, trang trại.',
        rubric: [
          { text: 'Phân tích đủ 4 chức năng: Hoạch định; Tổ chức-phối hợp-điều khiển; Kiểm tra-giám sát; Điều chỉnh-thúc đẩy', points: 1.75 },
          { text: 'Trình bày đủ 6 nhân tố ảnh hưởng đến QLKT hộ, trang trại', points: 1.25 }
        ],
        solutionHtml: `
          <p><strong>1. Bốn chức năng của QLTT (1,75đ):</strong> (1) <em>Hoạch định</em> (xác định mục tiêu, PHSX, quy mô, kế hoạch nguồn lực – nền tảng); (2) <em>Tổ chức, phối hợp và điều khiển</em> (phân công, hướng dẫn, động viên, thường xuyên ra quyết định); (3) <em>Kiểm tra, giám sát</em> (giấy tờ sổ sách + kiểm tra thực tế, rút kinh nghiệm); (4) <em>Điều chỉnh, thúc đẩy</em> (sửa bất hợp lý, đôn đốc tiến độ & chất lượng).</p>
          <p><strong>2. Sáu nhân tố ảnh hưởng (1,25đ):</strong> Hướng & quy mô SX; Sự tập trung/phân tán đất đai; Trình độ năng lực chủ TT; Nhận thức & ý thức thành viên; Hệ thống cơ sở hạ tầng; Phương tiện phục vụ quản lý (máy tính, điện thoại, camera…).</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-01',
        prompt: 'Một hộ có 12 sào đất canh tác (Lúa 6 sào, Ngô 4 sào, Khoai lang 2 sào), mỗi loại 2 vụ/năm. Năng suất (kg/sào/vụ): Lúa 220, Ngô 200, Khoai 700. Giá bán (1000đ/kg): 7; 8; 10. Chi phí tiền mặt 1 sào/vụ (đã gồm vật tư, LĐ thuê ngoài và lãi vay): Lúa 976, Ngô 982, Khoai 416 (1000đ). Công LĐ gia đình (công/sào/vụ): 6; 9; 6 (LĐ thuê ngoài: 2; 1; 0). Nguồn lực mỗi vụ tối đa 140 công và 8.000 nghìn đồng vốn.<br>Yêu cầu: (a) Tính GO, Tổng chi phí, MI, MI/công LĐ gia đình và HS SDRĐ; (b) Lập và giải bài toán phân bổ đất tối đa hóa MI mỗi vụ.',
        rubric: [
          { text: 'Tính đúng Sản lượng (2.640; 1.600; 2.800) và Doanh thu GO (cả hộ 59.280)', points: 1.0 },
          { text: 'Tính đúng Tổng CP (21.232), MI (38.048), MI/công LĐ (cả hộ 226,48) và HS SDRĐ (2,0 lần)', points: 1.5 },
          { text: 'Lập đúng mô hình QHTT (Max F = 564X1 + 618X2 + 6584X3 và 3 ràng buộc) & tìm đúng X3 = 12, F = 79.008', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Hạch toán kết quả (2,5đ):</strong></p>
          <ul>
            <li>Sản lượng (kg/năm): Lúa 2.640; Ngô 1.600; Khoai 2.800.</li>
            <li>Doanh thu GO (1000đ): Lúa 18.480; Ngô 12.800; Khoai 28.000 → <strong>Cả hộ = 59.280</strong>.</li>
            <li>Tổng chi phí (1000đ): Lúa 976×12 = 11.712; Ngô 982×8 = 7.856; Khoai 416×4 = 1.664 → <strong>Cả hộ = 21.232</strong>.</li>
            <li>MI = GO − CP: Lúa 6.768; Ngô 4.944; Khoai 26.336 → <strong>Cả hộ = 38.048</strong>.</li>
            <li>Công LĐ gia đình: Lúa 72; Ngô 72; Khoai 24 (tổng 168) → MI/công: Lúa 94,00; Ngô 68,67; Khoai 1.097,33; <strong>Cả hộ = 226,48 nghìn đ/công</strong>.</li>
            <li>HS SDRĐ = (6×2 + 4×2 + 2×2)/12 = <strong>2,00 lần</strong>.</li>
          </ul>
          <p><strong>(b) Quy hoạch tuyến tính (1,5đ):</strong> MI/sào/vụ: Lúa 564; Ngô 618; Khoai 6.584.<br>
          <code>Max F = 564X1 + 618X2 + 6584X3</code> với ràng buộc: <code>X1+X2+X3 ≤ 12</code>; <code>8X1+10X2+6X3 ≤ 140</code>; <code>976X1+982X2+416X3 ≤ 8000</code>; <code>Xi ≥ 0</code>.<br>
          Nghiệm tối ưu: <strong>X1 = 0, X2 = 0, X3 = 12 sào khoai lang</strong> → <strong>F_max = 79.008 nghìn đ/vụ</strong> (dùng 72/140 công và 4.992/8.000 nghìn đ vốn).</p>
        `
      }
    ]
  },
  {
    id: 'de-02',
    code: 'Đề số 02',
    title: 'Đề Tổng Hợp Chuẩn 02 – KTTT, PHSX & Kế hoạch Vụ lúa 2027',
    tag: 'Tổng hợp chuẩn',
    duration: 90,
    focus: 'Chương 1 + Chương 2 + Bài tập Kế hoạch lúa',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-04',
        prompt: 'Trình bày khái niệm, đặc trưng và phân loại kinh tế trang trại. Nêu các tiêu chí xác định kinh tế trang trại theo Thông tư 02/2020/TT-BNNPTNT.',
        rubric: [
          { text: 'Nêu đúng khái niệm theo NQ 03/2000/NQ-CP và 4 đặc trưng KTTT', points: 1.25 },
          { text: 'Trình bày các cách phân loại KTTT (chuyên ngành >50%, tổng hợp, sở hữu, châu Á)', points: 0.75 },
          { text: 'Nêu đúng tiêu chí 6 loại trang trại theo TT 02/2020', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm & Đặc trưng (1,25đ):</strong> Theo NQ 03/2000/NQ-CP (2/2/2000), KTTT là hình thức tổ chức SX hàng hóa trong nông nghiệp dựa chủ yếu vào hộ gia đình. 4 đặc trưng: chủ TT có ý chí/trình độ quản lý; ứng dụng KHKT & dám chịu rủi ro; đạt tiêu chí đất đai & giá trị SX; tỷ trọng hàng hóa <strong>&gt; 95%</strong> và có thuê lao động.</p>
          <p><strong>2. Phân loại (0,75đ):</strong> Chuyên ngành (1 lĩnh vực &gt; 50% giá trị SX) vs Tổng hợp; theo tính chất (liên doanh, hợp doanh, hợp danh); theo sở hữu tài sản; phân loại 6 mức ở châu Á.</p>
          <p><strong>3. Tiêu chí TT 02/2020 (1,0đ):</strong> Trồng trọt ≥1,0 tỷ &amp; ≥1,0 ha; Thủy sản ≥2,0 tỷ &amp; ≥1,0 ha; Chăn nuôi ≥2,0 tỷ &amp; đạt quy mô chăn nuôi; Lâm nghiệp ≥1,0 tỷ &amp; ≥10 ha; Muối ≥0,35 tỷ &amp; ≥1,0 ha; Tổng hợp ≥2,0 tỷ &amp; ≥1,0 ha.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c2-02',
        prompt: 'Phân tích các căn cứ để xác định phương hướng sản xuất (PHSX) và nội dung lựa chọn PHSX cho hộ, trang trại.',
        rubric: [
          { text: 'Phân tích đủ 5 căn cứ xác định PHSX (nhấn mạnh nhu cầu thị trường & chi phí cơ hội)', points: 1.5 },
          { text: 'Phân tích rõ 3 nhóm ngành (Chính, Bổ sung, Phụ) kèm ví dụ cơ cấu 70-20-10', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Năm căn cứ xác định PHSX (1,5đ):</strong> Nhu cầu thị trường (quan trọng nhất); Chi phí cơ hội; Khả năng nội tại của hộ/TT (đất, vốn, LĐ, trình độ); Ngành nghề truyền thống, phong tục; Kết cấu hạ tầng.</p>
          <p><strong>2. Nội dung lựa chọn PHSX (1,5đ):</strong> Kết hợp 3 loại ngành: <em>Ngành chính</em> (chuyên môn hóa, tỷ trọng lớn nhất, quyết định hướng SX); <em>Ngành bổ sung</em> (tận dụng phụ phẩm, hạn chế thời vụ/rủi ro); <em>Ngành phụ</em> (tận dụng thời gian nhàn rỗi, quy mô nhỏ). Cơ cấu hợp lý minh họa: 70% chính – 20% bổ sung – 10% phụ.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-02',
        prompt: 'Một nông trại ký hợp đồng cung cấp 10.000 tấn lúa vụ Đông Xuân 2027, giá bán 6.000 đ/kg. Năng suất 5 tấn/ha/vụ; đơn vị có sẵn 1.500 ha, phần thiếu thuê với giá 2,5 triệu đ/ha. Định mức/ha: Giống 30 kg (50 nghìn/kg), N 300 kg (10 nghìn/kg), P 450 kg (3,5 nghìn/kg), K 145 kg (14 nghìn/kg), TTS 600 nghìn, TTC 300 nghìn, Lao động 245 công (200 nghìn/công), Làm đất 1.800 nghìn, Vận chuyển 300 nghìn, Chi khác 600 nghìn. Toàn bộ vốn đầu tư vay ngân hàng 6 tháng, lãi suất 0,8%/tháng.<br>Yêu cầu: (a) Tính nhu cầu đất, vốn vay, lãi vay và tổng chi phí; (b) Hạch toán doanh thu, lợi nhuận, giá hòa vốn và phân tích nguyên nhân + hướng khắc phục.',
        rubric: [
          { text: 'Tính đúng nhu cầu đất (2.000 ha, thuê 500 ha = 1,25 tỷ) và các khoản chi vật tư, lao động (98 tỷ)', points: 1.5 },
          { text: 'Tính đúng Tổng vốn vay (122,66 tỷ), Lãi vay (5,88768 tỷ) và Tổng chi phí (128,54768 tỷ)', points: 1.0 },
          { text: 'Tính đúng Doanh thu (60 tỷ), Lỗ (-68,55 tỷ), Giá hòa vốn (12.855 đ/kg) & đề xuất khắc phục/độ nhạy', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Kế hoạch nguồn lực & vốn (2,5đ):</strong> Đất cần 10.000/5 = 2.000 ha → thuê thêm 500 ha = 1,25 tỷ. Giống 3,0 tỷ; N 6,0 tỷ; P 3,15 tỷ; K 4,06 tỷ; TTS+TTC 1,8 tỷ; Lao động 490.000 công = 98,0 tỷ; Làm đất + VC + Chi khác = 5,4 tỷ.<br>
          → Tổng vốn vay = <strong>122,66 tỷ</strong>; Lãi vay 6 tháng (4,8%) = <strong>5,88768 tỷ</strong> → Tổng chi phí = <strong>128,54768 tỷ</strong>.</p>
          <p><strong>(b) Hạch toán hiệu quả (1,5đ):</strong> Doanh thu = 60,00 tỷ → <strong>Lỗ 68,55 tỷ</strong> (LN/CP = -53,3%; Giá hòa vốn = <strong>12.855 đ/kg</strong>). Nguyên nhân: chi phí LĐ 98 tỷ chiếm 76% tổng CP. Khắc phục: cơ giới hóa giảm công LĐ, kiểm tra định mức (nếu 24,5 công/ha thì lãi +23,89 tỷ), hoặc tận dụng LĐ gia đình (+34,16 tỷ), đàm phán lại giá bán.</p>
        `
      }
    ]
  },
  {
    id: 'de-03',
    code: 'Đề số 03',
    title: 'Đề Tổng Hợp Chuẩn 03 – So sánh KTHND/KTTT, Đất đai & Phân bổ Đạm 3 cây',
    tag: 'Tổng hợp chuẩn',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (Đất đai) + Bài tập MVP 3 cây',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-06',
        prompt: 'So sánh sự giống nhau và khác nhau giữa kinh tế hộ nông dân (KTHND) và kinh tế trang trại (KTTT).',
        rubric: [
          { text: 'Nêu đủ các điểm giống nhau (tự chủ, sở hữu/sử dụng đất, chủ hộ vừa QL vừa LĐ, LĐ gia đình, chịu chi phối thị trường/tự nhiên)', points: 1.0 },
          { text: 'Lập bảng so sánh đủ 6 tiêu chí khác nhau (Mục tiêu, Quy mô, Lao động, Trình độ, KHKT/Thị trường, Hiệu quả)', points: 2.0 }
        ],
        solutionHtml: `
          <p><strong>Giống nhau (1,0đ):</strong> Đều là đơn vị KT tự chủ dựa trên hộ; đất đai & TLSX thuộc sở hữu/sử dụng của hộ; chủ hộ vừa quản lý vừa lao động; quan hệ huyết thống; cùng chịu chi phối thị trường và tự nhiên.</p>
          <p><strong>Khác nhau (2,0đ):</strong> (1) Mục tiêu (tự cấp/bán phần vs hàng hóa &gt; 95%); (2) Quy mô đất/vốn/TLSX (nhỏ manh mún vs lớn tập trung đạt tiêu chí); (3) Lao động (chủ yếu LĐ hộ vs có thuê ≥2 LĐ/năm); (4) Trình độ chủ hộ (kinh nghiệm vs chuyên môn quản lý, dám chịu rủi ro); (5) Ứng dụng KHKT & thị trường (hạn chế vs chủ động gắn SX-chế biến-tiêu thụ); (6) Hiệu quả/thu nhập (thấp vs cao vượt trội).</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-01',
        prompt: 'Phân tích vai trò, đặc điểm của đất đai và mục đích, yêu cầu tổ chức sử dụng đất đai trong trang trại.',
        rubric: [
          { text: 'Nêu 2 vai trò & 2 nhóm đặc điểm của đất đai (nhấn mạnh khả năng tái tạo độ màu mỡ)', points: 1.5 },
          { text: 'Trình bày đủ 3 mục đích và 4 yêu cầu tổ chức sử dụng đất đai', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Vai trò & Đặc điểm (1,5đ):</strong> Vai trò: TLSX chủ yếu không thể thay thế; địa điểm xây dựng công trình. Đặc điểm: nguồn gốc đa dạng (giao, thuê, chuyển nhượng, khai hoang); số lượng có hạn, vị trí cố định nhưng có khả năng tái tạo độ màu mỡ nếu bồi dưỡng hợp lý.</p>
          <p><strong>2. Mục đích & Yêu cầu (1,5đ):</strong> Mục đích: SX nhiều SP chi phí thấp nhất; đáp ứng yêu cầu SX với lượng đất ít nhất; khai thác phù hợp thị trường. Yêu cầu: sử dụng đầy đủ hiệu quả; gắn với quy hoạch vùng; bố trí hợp lý từng loại SP; gắn sử dụng với bảo vệ, tái tạo đất.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-03',
        prompt: 'Giá trị sản phẩm tăng thêm (MVP, đơn vị 1000đ) của mỗi kg đạm bón thêm cho Lúa, Ngô, Khoai như sau:<br>Lúa (kg 1→11): 100, 90, 80, 75, 60, 50, 35, 20, 10, 5, 0.<br>Ngô (kg 1→11): 90, 85, 70, 60, 45, 35, 30, 15, 13, 10, 5.<br>Khoai (kg 1→11): 85, 80, 75, 65, 55, 50, 35, 25, 15, 13, 10.<br>Biết giá đạm P<sub>n</sub> = 10 nghìn đ/kg. Hãy tư vấn lượng đạm bón cho từng cây và tính lợi nhuận tăng thêm trong 2 trường hợp: (a) Đủ khả năng bón theo yêu cầu; (b) Chỉ có 10 kg N.',
        rubric: [
          { text: 'Nêu đúng nguyên tắc kinh tế cho cả 2 trường hợp (MVP ≥ Pn và cân bằng giá trị cận biên)', points: 1.0 },
          { text: 'Giải đúng TH1: Lúa 9 kg, Ngô 10 kg, Khoai 11 kg (Tổng 30 kg, Tổng MVP 1.481, LN tăng thêm 1.181)', points: 1.5 },
          { text: 'Giải đúng TH2: Xếp thứ tự 10 kg cao nhất → Lúa 4 kg, Ngô 3 kg, Khoai 3 kg (Tổng MVP 830, LN tăng thêm 730)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Trường hợp 1 – Đủ khả năng (1,5đ):</strong> Bón đến khi <code>MVP ≥ 10</code> → Lúa 9 kg (MVP=520), Ngô 10 kg (MVP=453), Khoai 11 kg (MVP=508). Tổng N = 30 kg, chi phí 300 → <strong>LN tăng thêm = 1.481 − 300 = 1.181 nghìn đ</strong>.</p>
          <p><strong>(b) Trường hợp 2 – Chỉ có 10 kg N (1,5đ):</strong> Chọn 10 mức MVP cao nhất: 100(L1), 90(L2), 90(N1), 85(N2), 85(K1), 80(L3), 80(K2), 75(L4), 75(K3), 70(N3).<br>
          Phân bổ: <strong>Lúa 4 kg (345), Ngô 3 kg (245), Khoai 3 kg (240)</strong>. Tổng MVP = 830, chi phí 100 → <strong>LN tăng thêm = 730 nghìn đ</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'de-04',
    code: 'Đề số 04',
    title: 'Đề Tổng Hợp Chuẩn 04 – Xu hướng KTHND, Quản lý Vốn & Tối ưu Đạm Lúa',
    tag: 'Tổng hợp chuẩn',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (Vốn) + Bài tập MP/MVP Lúa',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-08',
        prompt: 'Phân tích các khó khăn, thách thức và xu hướng phát triển KTHND ở nước ta. Giải thích vì sao từ KTHND phát triển thành KTTT là tất yếu khách quan?',
        rubric: [
          { text: 'Nêu được các khó khăn, thách thức chủ yếu của KTHND', points: 0.75 },
          { text: 'Trình bày đủ 4 xu hướng phát triển KTHND', points: 1.0 },
          { text: 'Phân tích đủ 5 lý do KTHND → KTTT là tất yếu khách quan', points: 1.25 }
        ],
        solutionHtml: `
          <p><strong>1. Khó khăn (0,75đ):</strong> Quy mô nhỏ manh mún, đất giảm; LĐ trình độ thấp; bán SP thô; chênh lệch NSLĐ/thu nhập; thiếu vốn, dễ tổn thương, HTX chưa hiệu quả.</p>
          <p><strong>2. Bốn xu hướng (1,0đ):</strong> Hình thành cơ sở SX hàng hóa; hình thành dịch vụ KT-kỹ thuật nghề nông; phi nông nghiệp hóa; chuyển dịch KT nông thôn truyền thống sang hàng hóa.</p>
          <p><strong>3. Năm lý do tất yếu (1,25đ):</strong> Yêu cầu KTTT & hội nhập; phát triển LLSX đòi hỏi tích tụ; hộ thoát tự cấp tạo nền cho trang trại; chính sách Nhà nước (NQ 03/2000); khai thác nội lực, tạo việc làm và chuyển dịch cơ cấu.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-06',
        prompt: 'Trình bày khái niệm, phân loại vốn, mối quan hệ giữa vốn cố định và vốn lưu động. Nêu những nguyên tắc cần chú ý khi vay vốn đối với trang trại.',
        rubric: [
          { text: 'Khái niệm vốn & phân loại theo tính chất (VCĐ, VLĐ) và nguồn gốc (tự có, đi vay)', points: 1.25 },
          { text: 'Phân tích mối quan hệ cân đối giữa VCĐ và VLĐ', points: 0.75 },
          { text: 'Nêu đủ 4 nguyên tắc vay vốn (bao gồm nguyên tắc vàng)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm & Phân loại (1,25đ):</strong> Vốn là biểu hiện bằng tiền của toàn bộ tài sản đầu tư vào SXKD nhằm sinh lời. Chia theo tính chất: VCĐ (chuyển dần qua khấu hao) và VLĐ (chuyển toàn bộ trong 1 chu kỳ); theo nguồn gốc: vốn tự có và vốn đi vay.</p>
          <p><strong>2. Quan hệ VCĐ & VLĐ (0,75đ):</strong> Bổ sung cho nhau theo tỷ lệ cân đối; thiếu VLĐ thì TSCĐ không phát huy công suất; tăng VCĐ thường kéo theo tăng VLĐ.</p>
          <p><strong>3. Bốn nguyên tắc vay vốn (1,0đ):</strong> Có vay có trả; mức sinh lợi &gt; tổng lợi tức phải trả; cảnh giác mất khả năng thanh toán; <em>nguyên tắc vàng:</em> kéo dài thời hạn vay và rút ngắn thời điểm vay thực tế.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-04',
        prompt: 'Quan hệ giữa lượng đạm bón (kg/sào) từ 1 đến 10 và năng suất lúa (kg/sào) lần lượt là: 150, 180, 205, 225, 240, 250, 255, 257, 258, 250. Biết giá lúa 5.000 đ/kg, giá đạm 10.000 đ/kg.<br>Hãy lập bảng tính MP, MVP, (MVP − P<sub>n</sub>) và Lợi nhuận tổng để khuyên nông dân bón bao nhiêu kg đạm/sào nhằm tối đa hóa lợi nhuận.',
        rubric: [
          { text: 'Nêu đúng công thức MP, MVP = MP × 5, điều kiện tối ưu MVP = Pn = 10', points: 1.0 },
          { text: 'Tính đúng đủ bảng 10 mức bón (MP, MVP, MVP − Pn, Lợi nhuận)', points: 2.0 },
          { text: 'Kết luận đúng 8 kg/sào (LN = 1.205 nghìn đ) và nhận xét có thể bón 7 kg để tiết kiệm đạm, bảo vệ môi trường', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>Công thức:</strong> <code>MP = NS(n) − NS(n−1)</code>; <code>MVP = MP × 5</code>; <code>LN = 5×NS − 10×N</code>.</p>
          <p><strong>Kết quả chính:</strong> Tại N = 7 kg: NS = 255, MP = 5, MVP = 25 &gt; 10, LN = 1.205. Tại <strong>N = 8 kg</strong>: NS = 257, MP = 2, <strong>MVP = 10 = P<sub>n</sub></strong>, MVP − P<sub>n</sub> = 0, <strong>LN = 1.205 nghìn đ/sào</strong>. Tại N = 9 kg: MP = 1, MVP = 5 &lt; 10, LN giảm còn 1.200.</p>
          <p><strong>Khuyến nghị:</strong> Mức bón tối ưu là <strong>8 kg/sào</strong> (hoặc <strong>7 kg/sào</strong> vẫn đạt LN tối đa 1.205 nghìn đ, giúp tiết kiệm đạm và giảm ô nhiễm môi trường).</p>
        `
      }
    ]
  },
  {
    id: 'de-05',
    code: 'Đề số 05',
    title: 'Đề Chuyên Sâu 05 – Điều chỉnh PHSX, Hệ số K & Case Study Trang trại Dâu tây',
    tag: 'Chuyên sâu Ch2',
    duration: 90,
    focus: 'Chương 1 + Chương 2 + Case Study Dâu tây',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-05',
        prompt: 'Phân biệt “trang trại” và “kinh tế trang trại”. Nêu những thành quả và tồn tại của kinh tế trang trại gia đình ở nước ta.',
        rubric: [
          { text: 'Phân biệt Trang trại vs KTTT theo 3 tiêu chí (Bản chất, Nội dung, Điều kiện) + kết luận', points: 1.25 },
          { text: 'Nêu đủ 4 thành quả của KTTT gia đình', points: 0.75 },
          { text: 'Nêu đủ 6 tồn tại của KTTT gia đình', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Phân biệt (1,25đ):</strong> Trang trại là không gian/cơ sở vật chất cụ thể (có thể quy mô nhỏ tự cấp theo FAO); KTTT là phạm trù kinh tế – hình thức tổ chức SX hàng hóa phải đạt tiêu chí pháp định. Mọi KTTT đều gắn với một trang trại nhưng không phải trang trại nào cũng là KTTT.</p>
          <p><strong>2. Thành quả (0,75đ):</strong> Phát huy nội lực; thúc đẩy chuyển dịch cơ cấu & vùng chuyên canh; tạo việc làm; hợp tác liên kết cạnh tranh & giải quyết nhu cầu xã hội.</p>
          <p><strong>3. Tồn tại (1,0đ):</strong> Trình độ quản lý hạn chế; lúng túng PHSX; pháp lý chưa đầy đủ & vượt hạn điền; quan hệ chưa rõ; thiếu vốn/kỹ thuật/hạ tầng; thị trường giá cả bất ổn.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c2-06',
        prompt: 'Tại sao điều chỉnh, bổ sung phương hướng sản xuất (PHSX) trong trang trại là thường xuyên, còn thay đổi PHSX là hãn hữu? Trình bày công thức và ý nghĩa hệ số chuyên môn hóa K.',
        rubric: [
          { text: 'Giải thích rõ lý do điều chỉnh, bổ sung PHSX là thường xuyên (kèm ví dụ tỷ trọng)', points: 1.0 },
          { text: 'Giải thích rõ lý do thay đổi PHSX là hãn hữu (TSCĐ, LĐ, thị trường, rủi ro)', points: 1.0 },
          { text: 'Viết đúng công thức K = 1 / Σ(Pi × i), giải thích biến số & ý nghĩa của K', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Điều chỉnh thường xuyên vs Thay đổi hãn hữu (2,0đ):</strong> Điều chỉnh chỉ tăng/giảm tỷ trọng ngành (70/20/10 → 60/30/10), không đổi mục tiêu, chi phí thấp, thích ứng nhanh → thường xuyên. Thay đổi PHSX đổi ngành chính/mục tiêu (70/20/10 → 40/50/10), phải đầu tư lại toàn bộ TSCĐ, đào tạo lại LĐ, tìm thị trường mới, rủi ro rất lớn → hãn hữu.</p>
          <p><strong>2. Hệ số CMH (1,0đ):</strong> <code>K = 1 / Σ(Pi × i)</code> với Pi là tỷ trọng xếp giảm dần, i là thứ tự ngành. K càng gần 1 thì trình độ CMH càng cao.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c2-10',
        prompt: 'Cho một trang trại có cơ cấu giá trị sản lượng gồm 3 ngành: Dâu tây tươi 70%, Chế biến mứt/nước ép dâu 20%, Rau củ hoa hồng 10%.<br>(a) Tính hệ số chuyên môn hóa K của trang trại và nhận xét.<br>(b) Liên hệ thực tế mô hình “Trang trại dâu tây” (Hải Dương, quy mô 2 ha, doanh thu 3,61 tỷ/năm, 13 LĐ thường xuyên): hãy phân tích cách tổ chức các ngành SX, kênh tiêu thụ và đề xuất giải pháp khắc phục khó khăn trong tiêu thụ dâu tây.',
        rubric: [
          { text: 'Tính đúng K = 1 / (0,7×1 + 0,2×2 + 0,1×3) = 1 / 1,4 ≈ 0,714 và nhận xét mức CMH khá cao', points: 1.5 },
          { text: 'Phân tích đúng 3 nhóm ngành (chính, phụ, bổ sung) và đối chiếu chuẩn TT 02/2020 (đạt chuẩn)', points: 1.25 },
          { text: 'Chỉ ra đúng khó khăn (quả mềm, thời vụ ngắn, ATTP) và đề xuất giải pháp (bảo quản lạnh, chế biến sâu, hái tại vườn, chuỗi siêu thị)', points: 1.25 }
        ],
        solutionHtml: `
          <p><strong>(a) Tính K (1,5đ):</strong> Σ(Pi × i) = 0,7×1 + 0,2×2 + 0,1×3 = 1,4 → <strong>K = 1 / 1,4 ≈ 0,714</strong>. Nhận xét: Trang trại có mức độ chuyên môn hóa khá cao (ngành chính chiếm 70% &gt; 50%, thuộc trang trại chuyên ngành trồng trọt), đồng thời vẫn có ngành phụ và bổ sung để giảm rủi ro.</p>
          <p><strong>(b) Phân tích mô hình (2,5đ):</strong> Quy mô 2 ha, doanh thu 3,61 tỷ/năm vượt chuẩn TT 02/2020 (≥1 ha, ≥1 tỷ). Ngành chính: dâu tây; phụ: mứt/nước ép; bổ sung: cà chua, dưa lưới, hoa hồng. Khó khăn: quả mềm, không chất bảo quản, khó vận chuyển xa, thời vụ ngắn. Giải pháp: mở rộng du lịch trải nghiệm hái tại vườn, đầu tư kho mát/cấp đông, chế biến mứt sấy khô, chuẩn hóa VietGAP để vào siêu thị.</p>
        `
      }
    ]
  },
  {
    id: 'de-06',
    code: 'Đề số 06',
    title: 'Đề Chuyên Sâu 06 – Quản lý Lao động, Pháp lý Thuê mướn & Kế hoạch Nhân công',
    tag: 'Chuyên sâu LĐ',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (Lao động) + Bài tập Kế hoạch LĐ',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-02',
        prompt: 'Trình bày cách phân loại hộ nông dân theo 3 căn cứ. Nêu khái niệm và tầm quan trọng của quản lý trang trại.',
        rubric: [
          { text: 'Trình bày đủ 3 căn cứ phân loại hộ nông dân và các loại hộ tương ứng', points: 1.5 },
          { text: 'Nêu đúng khái niệm quản lý / QLTT và 3 ý tầm quan trọng', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Phân loại hộ nông dân (1,5đ):</strong> (1) Tính ổn định SX-đời sống (định canh-định cư, du canh-định cư, định canh-du cư, du canh-du cư); (2) Lượng SP tiêu thụ (tự cấp hoàn toàn, bán tự cấp, sản xuất hàng hóa); (3) Tính chất hộ (thuần nông, kiêm, chuyên, khác).</p>
          <p><strong>2. Khái niệm & Tầm quan trọng QLTT (1,5đ):</strong> Quản lý là làm cho công việc được thực hiện qua nỗ lực của người khác; QLTT là thực hiện các chức năng quản lý tác động vào YTSX nhằm đạt mục tiêu SXKD. Tầm quan trọng: nắm bắt kịp thời diễn biến; nâng cao hiệu quả & cạnh tranh; tiết kiệm nguồn lực, hạn chế rủi ro.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-12',
        prompt: 'Trình bày khái niệm, phân loại lao động, cơ sở pháp lý của việc thuê mướn lao động và các hình thức trả công khi thuê lao động trong trang trại.',
        rubric: [
          { text: 'Khái niệm (số lượng + chất lượng) và phân loại LĐ theo 3 tiêu thức', points: 1.0 },
          { text: 'Nêu đúng cơ sở pháp lý (Bộ luật LĐ, Hợp đồng LĐ, Điều 6 độ tuổi, NQ 03/2000)', points: 1.0 },
          { text: 'Trình bày 2 hình thức trả công (khoán & công nhật) + lưu ý kinh tế', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm & Phân loại (1,0đ):</strong> Xét 2 mặt số lượng & chất lượng; phân loại theo nguồn gốc (hộ vs thuê), thời gian (thường xuyên vs thời vụ), chức năng/trình độ (quản lý, kỹ thuật, giản đơn).</p>
          <p><strong>2. Cơ sở pháp lý (1,0đ):</strong> Bộ luật Lao động; Hợp đồng lao động (ký trực tiếp hoặc qua đại diện ủy quyền, đảm bảo độ tuổi Điều 6); chính sách tại NQ 03/2000/NQ-CP.</p>
          <p><strong>3. Hình thức trả công (1,0đ):</strong> Hợp đồng khoán (theo khối lượng/chất lượng SP, khuyến khích NSLĐ) và Hợp đồng công nhật (theo thời gian & tay nghề).</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c5-13',
        prompt: 'Một trang trại trồng 150 ha lúa chất lượng cao, định mức lao động toàn vụ là 40 công/ha, trong đó khâu thu hoạch chiếm 30% tổng công và phải hoàn thành trong 10 ngày. Trang trại có 12 lao động thường xuyên tham gia trực tiếp.<br>(a) Tính tổng nhu cầu ngày công cả vụ và số ngày công cần cho khâu thu hoạch.<br>(b) Tính tổng số người lao động/ngày cần huy động trong 10 ngày thu hoạch và số lao động thời vụ cần thuê thêm mỗi ngày.<br>(c) Biết giá công thuê 250 nghìn đ/công và tổng doanh thu vụ đạt 4,5 tỷ đồng, tổng chi phí vật tư + dịch vụ là 2,1 tỷ đồng. Tính chi phí thuê lao động khâu thu hoạch và năng suất lao động bình quân (GO/công) cả vụ.',
        rubric: [
          { text: 'Tính đúng tổng công cả vụ (6.000 công) và công thu hoạch (1.800 công)', points: 1.25 },
          { text: 'Tính đúng số người/ngày khâu thu hoạch (180 người) và số LĐ cần thuê thêm (168 người/ngày)', points: 1.25 },
          { text: 'Tính đúng chi phí thuê LĐ thu hoạch (420 triệu đ) và GO/công (750 nghìn đ/công)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Nhu cầu ngày công (1,25đ):</strong> Tổng nhu cầu cả vụ = 150 × 40 = <strong>6.000 công</strong>. Khâu thu hoạch = 6.000 × 30% = <strong>1.800 công</strong>.</p>
          <p><strong>(b) Nhu cầu người & thuê thêm (1,25đ):</strong> Số người/ngày = 1.800 / 10 = <strong>180 người/ngày</strong>. Số LĐ cần thuê thêm mỗi ngày = 180 − 12 = <strong>168 người/ngày</strong> (tổng công thuê thu hoạch = 168 × 10 = 1.680 công).</p>
          <p><strong>(c) Chi phí & Hiệu quả (1,5đ):</strong> Chi phí thuê LĐ khâu thu hoạch = 1.680 × 250.000 = <strong>420.000.000 đồng (420 triệu đ)</strong>.<br>
          Năng suất lao động bình quân cả vụ: <code>GO / tổng công = 4.500.000 / 6.000 = 750 nghìn đ/công</code>.</p>
        `
      }
    ]
  },
  {
    id: 'de-07',
    code: 'Đề số 07',
    title: 'Đề Chuyên Sâu 07 – Phương pháp QLTT, Tư liệu SX & Bài tập Khấu hao TSCĐ',
    tag: 'Chuyên sâu TLSX',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (TLSX) + Bài tập Khấu hao & Nhu cầu máy',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-13',
        prompt: 'Phân tích các phương pháp quản lý trang trại có thể áp dụng trong hộ, trang trại. Theo anh/chị, vì sao cần kết hợp linh hoạt các phương pháp này?',
        rubric: [
          { text: 'Phân tích phương pháp kinh tế (lợi ích vật chất, thưởng, cải thiện đời sống)', points: 1.0 },
          { text: 'Phân tích phương pháp tâm lý – giáo dục (truyền thống, ý thức, môi trường)', points: 1.0 },
          { text: 'Nêu phương pháp hành chính – tổ chức & lý giải sự cần thiết phải kết hợp đồng bộ', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Ba phương pháp QLTT:</strong> Kinh tế (tiền công, thưởng, phúc lợi); Tâm lý – giáo dục (truyền thống gia đình, ý thức lao động, tiết kiệm, chấp hành pháp luật, bảo vệ môi trường); Hành chính – tổ chức (nội quy, hợp đồng, phân công nhiệm vụ).</p>
          <p><strong>2. Vì sao cần kết hợp:</strong> Trang trại vừa có thành viên gia đình (nặng tình cảm, truyền thống) vừa có lao động thuê ngoài (quan tâm lợi ích kinh tế và kỷ luật hợp đồng) nên kết hợp đồng bộ mới tạo động lực bền vững.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-17',
        prompt: 'Trình bày khái niệm, phân loại tư liệu sản xuất (TLSX) và các nguyên tắc mua sắm trang bị TLSX trong hộ, trang trại.',
        rubric: [
          { text: 'Khái niệm TLSX & phân loại theo vai trò (tư liệu LĐ, đối tượng LĐ)', points: 0.75 },
          { text: 'Phân loại theo luân chuyển giá trị (TSCĐ với 2 điều kiện, TSLĐ & vật rẻ tiền mau hỏng)', points: 1.25 },
          { text: 'Nêu đủ 4 nguyên tắc mua sắm trang bị TLSX', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm & Phân loại (2,0đ):</strong> TLSX là yếu tố vật chất để tiến hành SX. Theo vai trò: tư liệu LĐ & đối tượng LĐ. Theo luân chuyển giá trị: <em>TSCĐ</em> (thời gian &gt; 1 năm & giá trị lớn theo quy định BTC, khấu hao nhiều chu kỳ) và <em>TSLĐ</em> (tham gia 1 chu kỳ, gồm cả vật rẻ tiền mau hỏng).</p>
          <p><strong>2. Bốn nguyên tắc mua sắm (1,0đ):</strong> Phù hợp PHSX & quy mô; phù hợp điều kiện tự nhiên vùng; đáp ứng yêu cầu thời vụ; mang lại hiệu quả kinh tế cao.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c5-19',
        prompt: 'Một trang trại trồng lúa có diện tích 240 ha cần thu hoạch trong thời vụ 15 ngày. Năng suất của 1 máy gặt đập liên hợp là 4 ha/ngày. Giá mua mới 1 máy là 600 triệu đồng, dự kiến chi phí sửa chữa lớn trong suốt 8 năm sử dụng là 80 triệu đồng, giá trị đào thải (thanh lý) sau 8 năm là 40 triệu đồng.<br>(a) Tính số lượng máy gặt cần mua để đảm bảo thời vụ (S<sub>tv</sub>) và nêu lưu ý quản lý khi hết thời vụ.<br>(b) Tính mức khấu hao hàng năm và tỷ lệ khấu hao (%) của 1 máy gặt.<br>(c) Tính lượng giống lúa cần chuẩn bị cho 240 ha với định mức 35 kg/ha và lượng dự trữ thêm 5%.',
        rubric: [
          { text: 'Tính đúng năng suất 1 máy trong 15 ngày (60 ha) và số máy cần mua Stv = 240 / 60 = 4 máy + lưu ý hết vụ', points: 1.5 },
          { text: 'Tính đúng Mức KH = (600 + 80 − 40) / 8 = 80 triệu/năm và Tỷ lệ KH = 13,33%', points: 1.5 },
          { text: 'Tính đúng lượng giống cơ bản (8.400 kg) và tổng lượng cần chuẩn bị gồm dự trữ 5% (8.820 kg)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>(a) Nhu cầu máy gặt (1,5đ):</strong> Năng suất 1 máy trong 15 ngày thời vụ: <code>W_tv = 4 × 15 = 60 ha/máy</code> → Số máy cần mua: <code>S_tv = 240 / 60 = 4 máy</code>. Lưu ý: khi hết thời vụ, chủ trang trại cần bố trí việc làm cho máy (nhận gặt thuê dịch vụ cho hộ lân cận) và bảo dưỡng tốt để tránh lãng phí công suất.</p>
          <p><strong>(b) Khấu hao 1 máy (1,5đ):</strong><br>
          Mức khấu hao = <code>(600 + 80 − 40) / 8 = 640 / 8 = 80 triệu đồng/năm</code>.<br>
          Tỷ lệ khấu hao = <code>(80 / 600) × 100% = 13,33%/năm</code>.</p>
          <p><strong>(c) Nhu cầu giống TSLĐ (1,0đ):</strong> Nhu cầu định mức = 240 × 35 = 8.400 kg. Tính thêm 5% dự trữ: 8.400 × 1,05 = <strong>8.820 kg (8,82 tấn)</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'de-08',
    code: 'Đề số 08',
    title: 'Đề Chuyên Sâu 08 – Chuyên môn hóa/Đa dạng hóa, Đất đai & Mô hình Ông Lộc',
    tag: 'Chuyên sâu Đất đai',
    duration: 90,
    focus: 'Chương 2 + Chương 5 (Đất đai) + Mô hình thực tiễn',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c2-09',
        prompt: 'Chuyên môn hóa và đa dạng hóa (kết hợp các ngành) là gì? Giải thích vì sao trang trại phải kết hợp chuyên môn hóa với phát triển toàn diện các ngành.',
        rubric: [
          { text: 'Trình bày đúng khái niệm Chuyên môn hóa và Đa dạng hóa kèm ví dụ', points: 1.5 },
          { text: 'Phân tích đủ 5 lý do phải kết hợp (đầu ra-đầu vào, giảm rủi ro, hạn chế thời vụ, khai thác tối đa ĐK, nâng NSLĐ)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm (1,5đ):</strong> Chuyên môn hóa là tập trung LLSX vào một/một số SP hàng hóa phù hợp điều kiện và thị trường. Đa dạng hóa (kết hợp ngành) là phát triển thêm ngành phụ trợ bên cạnh ngành chính.</p>
          <p><strong>2. Năm lý do kết hợp (1,5đ):</strong> Đầu ra ngành này là đầu vào ngành khác; giảm rủi ro thị trường/dịch bệnh; hạn chế tính thời vụ; khai thác tối đa điều kiện tự nhiên và nguồn lực của hộ; nâng cao năng suất lao động.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-04',
        prompt: 'Trình bày các cách phân loại đất đai và nội dung bố trí, tổ chức sử dụng đất trồng trọt, nuôi trồng thủy sản trong trang trại.',
        rubric: [
          { text: 'Nêu đủ các cách phân loại đất đai (Luật Đất đai 2022, mục đích, tưới tiêu, độ phì, cơ giới, vị trí, nguồn gốc, tính chất)', points: 1.25 },
          { text: 'Nêu nguyên tắc “đất nào cây, con ấy” và 4 nội dung tổ chức sử dụng đất trồng trọt/thủy sản', points: 1.75 }
        ],
        solutionHtml: `
          <p><strong>1. Phân loại đất (1,25đ):</strong> Theo Luật Đất đai 2022 (3 nhóm), mục đích sử dụng, tưới tiêu, chất lượng/độ phì, thành phần cơ giới, vị trí, nguồn gốc, tính chất (chua, mặn, phèn…).</p>
          <p><strong>2. Tổ chức sử dụng đất (1,75đ):</strong> Nguyên tắc “đất nào cây, con ấy”. 4 nội dung: (1) Xác định cơ cấu diện tích trồng trọt & thủy sản; (2) Bố trí đất phù hợp từng loại cây/con; (3) Bố trí đất xây dựng nhà ở & công trình SX; (4) Cải tạo, bảo vệ, bồi dưỡng đất (trực tiếp qua canh tác & gián tiếp chống xói mòn, ô nhiễm).</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c2-11',
        prompt: 'Xét mô hình sản xuất kinh doanh tổng hợp của ông Lộc (Bắc Giang) gồm: Nuôi cá & trồng lúa; Nuôi lợn (lấy phân nuôi cá) & trồng cây ăn quả (đu đủ, táo Đài Loan, bưởi, dưa hấu); Trồng đinh lăng, kim tiền thảo, nuôi bồ câu, thỏ.<br>(a) Hãy phân nhóm ngành sản xuất chính, ngành sản xuất phụ và ngành bổ sung trong mô hình trên và phân tích mối liên kết tuần hoàn giữa chúng.<br>(b) Giả sử trang trại có 5 ha đất canh tác trồng trọt, trong năm trồng 2 vụ trên 3 ha và 3 vụ trên 2 ha, đạt tổng giá trị sản xuất 1,8 tỷ đồng và thu nhập hỗn hợp 1,05 tỷ đồng. Tính Hệ số sử dụng ruộng đất (HS SDRĐ), năng suất đất (GO/ha) và MI/ha/năm.',
        rubric: [
          { text: 'Phân nhóm đúng 3 loại ngành của mô hình ông Lộc và phân tích mối liên kết tận dụng phụ phẩm', points: 2.0 },
          { text: 'Tính đúng Tổng DT gieo trồng (12 ha) và HS SDRĐ = 12 / 5 = 2,4 lần', points: 1.0 },
          { text: 'Tính đúng Năng suất đất GO/ha (360 triệu/ha) và MI/ha (210 triệu/ha)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>(a) Phân tích mô hình ông Lộc (2,0đ):</strong> Ngành chính: nuôi cá, trồng lúa. Ngành phụ: nuôi lợn (lấy phân nuôi cá), cây ăn quả (đu đủ, táo, bưởi, dưa hấu). Ngành bổ sung: đinh lăng, kim tiền thảo, bồ câu, thỏ. Liên kết: phụ phẩm lúa nuôi lợn/cá, phân lợn làm thức ăn cho cá, cây ăn quả & dược liệu tận dụng bờ ao và thời gian nhàn rỗi.</p>
          <p><strong>(b) Tính chỉ tiêu đất đai (2,0đ):</strong><br>
          Tổng DT gieo trồng = <code>3×2 + 2×3 = 12 ha</code> → <strong>HS SDRĐ = 12 / 5 = 2,40 lần</strong>.<br>
          Năng suất đất = <code>1.800 / 5 = 360 triệu đ/ha/năm</code>.<br>
          MI/ha = <code>1.050 / 5 = 210 triệu đ/ha/năm</code>.</p>
        `
      }
    ]
  },
  {
    id: 'de-09',
    code: 'Đề số 09',
    title: 'Đề Chuyên Sâu 09 – Quy mô SX, Chính sách Vốn & Tính Vốn XDCB – Vòng quay VLĐ',
    tag: 'Chuyên sâu Vốn',
    duration: 90,
    focus: 'Chương 2 (Quy mô) + Chương 5 (Vốn) + Bài tập Vốn',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c2-04',
        prompt: 'Trình bày khái niệm quy mô sản xuất, quy mô kinh doanh, các yếu tố ảnh hưởng đến quy mô và hệ thống chỉ tiêu đánh giá quy mô sản xuất của hộ, trang trại.',
        rubric: [
          { text: 'Phân biệt đúng quy mô SX và quy mô kinh doanh', points: 0.75 },
          { text: 'Nêu đủ 5 yếu tố ảnh hưởng đến quy mô', points: 1.25 },
          { text: 'Trình bày hệ thống chỉ tiêu trực tiếp & gián tiếp đánh giá quy mô', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Khái niệm (0,75đ):</strong> Quy mô SX là số lượng các YTSX lớn hay nhỏ; quy mô kinh doanh là khối lượng/giá trị SP thu được trong 1 khoảng thời gian (thường 1 năm).</p>
          <p><strong>2. Năm yếu tố ảnh hưởng (1,25đ):</strong> PHSX được chọn; Cơ sở vật chất – kỹ thuật; Nhân tố con người (chủ hộ); Diện tích đất canh tác; Vốn sản xuất.</p>
          <p><strong>3. Chỉ tiêu đánh giá (1,0đ):</strong> Trực tiếp (khối lượng/giá trị SP và SP hàng hóa/năm); Gián tiếp (diện tích đất/mặt nước, số LĐ, số lượng TLSX, tổng vốn).</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-08',
        prompt: 'Trình bày chính sách vốn phát triển trang trại, các nguồn vốn vay và công thức xác định nhu cầu vốn XDCB, vốn lưu động trong trang trại.',
        rubric: [
          { text: 'Nêu Chương trình 06-CTr/TU, 13-CTr/TU và chủ trương huy động vốn', points: 0.75 },
          { text: 'Trình bày 3 nguồn vốn vay (người thân, tổ chức/dự án, ngân hàng)', points: 0.75 },
          { text: 'Viết và giải thích đúng công thức VXDCB và VLĐ', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Chính sách & Nguồn vay (1,5đ):</strong> Chương trình 06 & 13-CTr/TU khuyến khích tích tụ đất, tự tích lũy là cơ bản, HTX & tín dụng hỗ trợ vay. 3 nguồn vay: người thân quen; tổ chức/dự án/HTX; tổ chức tín dụng/ngân hàng (chủ yếu).</p>
          <p><strong>2. Công thức (1,5đ):</strong> <code>VXDCB = ΣMi + ΣGi + Σ(Ki × Qj × Pi)</code> và <code>VLĐ = Σ(Ki × Qj × Pi)</code> (giải thích đầy đủ các ký hiệu).</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c5-16',
        prompt: 'Một trang trại chăn nuôi đầu tư ban đầu: mua máy móc thiết bị 400 triệu, mua đàn lợn nái cơ bản 250 triệu, xây dựng 500 m² chuồng trại với định mức 1,5 triệu/m². Trong năm sản xuất, vốn lưu động bình quân ứng ra là 900 triệu đồng, đạt tổng giá trị sản xuất (GO) là 2.700 triệu đồng, thu nhập hỗn hợp (MI) là 630 triệu đồng.<br>(a) Tính nhu cầu vốn đầu tư XDCB (V<sub>XDCB</sub>).<br>(b) Tính số vòng quay vốn lưu động trong năm và số ngày của 1 vòng luân chuyển vốn (lấy 1 năm = 360 ngày).<br>(c) Tính chỉ tiêu GO/VLĐ, MI/VLĐ. Nếu trang trại vay 500 triệu đồng trong 1 năm với lãi suất 10%/năm để bổ sung VLĐ, việc vay vốn có đảm bảo nguyên tắc sinh lợi không? Vì sao?',
        rubric: [
          { text: 'Tính đúng VXDCB = 400 + 250 + (500 × 1,5) = 1.400 triệu đồng', points: 1.25 },
          { text: 'Tính đúng Số vòng quay = 2.700 / 900 = 3 vòng/năm và Số ngày/vòng = 120 ngày', points: 1.25 },
          { text: 'Tính đúng GO/VLĐ = 3,0; MI/VLĐ = 0,7 (70% > 10% lãi suất vay) → Đảm bảo nguyên tắc sinh lợi', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Vốn XDCB (1,25đ):</strong> <code>VXDCB = 400 + 250 + (500 × 1,5) = 1.400 triệu đồng (1,4 tỷ)</code>.</p>
          <p><strong>(b) Luân chuyển VLĐ (1,25đ):</strong> Số vòng quay VLĐ = <code>2.700 / 900 = 3,0 vòng/năm</code>. Số ngày 1 vòng luân chuyển = <code>360 / 3 = 120 ngày/vòng</code>.</p>
          <p><strong>(c) Hiệu quả & Nguyên tắc vay (1,5đ):</strong> <code>GO/VLĐ = 3,0 đ/đ</code>; <code>MI/VLĐ = 630 / 900 = 0,70 đ/đ (70%/năm)</code>. Nếu vay 500 triệu lãi suất 10%/năm (tiền lãi 50 triệu), tỷ suất sinh lợi 70% lớn hơn rất nhiều so với lãi suất vay 10% (hiệu số sinh lợi − lợi tức &gt; 0) → <strong>Đảm bảo nguyên tắc vay vốn có lãi</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'de-10',
    code: 'Đề số 10',
    title: 'Đề Vận Dụng 10 – Biến thể Hạch toán KTH (10 sào: Lúa – Đậu tương – Rau màu)',
    tag: 'Biến thể bài tập',
    duration: 90,
    focus: 'Chương 2 + Chương 5 (Chỉ tiêu) + Biến thể Hạch toán KTH',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c2-05',
        prompt: 'Trình bày những lưu ý đối với chủ trang trại trong lựa chọn phương hướng sản xuất (PHSX) và phân tích mối quan hệ giữa PHSX với quy mô sản xuất.',
        rubric: [
          { text: 'Nêu đủ 3 lưu ý quan trọng đối với chủ TT khi chọn PHSX', points: 1.5 },
          { text: 'Phân tích mối quan hệ 2 chiều giữa PHSX (cơ sở định hướng) và Quy mô SX (mức độ tập trung nguồn lực)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Ba lưu ý (1,5đ):</strong> Tiếp cận, xử lý kịp thời & năng động yếu tố thị trường; phân tích đánh giá đúng tiềm năng nội tại của hộ/TT; mạnh dạn đưa tiến bộ KH-CN vào sản xuất.</p>
          <p><strong>2. Quan hệ PHSX & Quy mô (1,5đ):</strong> PHSX là cơ sở quyết định quy mô hợp lý của từng ngành (cây/con nào cần nhiều đất, nhiều vốn); ngược lại quy mô nguồn lực (đất, vốn, LĐ) cũng giới hạn việc lựa chọn PHSX khả thi.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-16',
        prompt: 'Hệ thống hóa các chỉ tiêu đánh giá trình độ, kết quả và hiệu quả tổ chức sử dụng đất đai, vốn và lao động trong trang trại.',
        rubric: [
          { text: 'Chỉ tiêu Đất đai (HS SDRĐ, thâm canh, năng suất đất, MI/đất)', points: 1.0 },
          { text: 'Chỉ tiêu Vốn (Vòng quay VLĐ, số ngày/vòng, GO/Vốn, VA/Vốn, MI/Vốn, LN/Vốn)', points: 1.0 },
          { text: 'Chỉ tiêu Lao động (Tỷ suất sử dụng LĐ, NSLĐ, MI/công LĐ)', points: 1.0 }
        ],
        solutionHtml: `
          <p>Trình bày đầy đủ 3 nhóm chỉ tiêu theo bảng hệ thống của Câu 16 – Chương 5: Đất đai (Kết quả – Thâm canh – Hiệu quả), Vốn (Trình độ/kết quả – Hiệu quả) và Lao động (Trình độ/kết quả – Hiệu quả), viết rõ công thức từng chỉ tiêu.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-01',
        prompt: 'Một hộ có 10 sào đất canh tác (Lúa 5 sào, Đậu tương 3 sào, Rau màu 2 sào), mỗi cây trồng 2 vụ/năm. Số liệu 1 sào/vụ như sau:<br>• Lúa: Năng suất 200 kg, giá 8 nghìn/kg, chi phí tiền mặt 900 nghìn, công LĐ gia đình 6 công, công thuê 2 công.<br>• Đậu tương: Năng suất 100 kg, giá 20 nghìn/kg, chi phí tiền mặt 1.000 nghìn, công LĐ gia đình 8 công, công thuê 0 công.<br>• Rau màu: Năng suất 500 kg, giá 6 nghìn/kg, chi phí tiền mặt 800 nghìn, công LĐ gia đình 10 công, công thuê 0 công.<br>Mỗi vụ hộ có tối đa 90 công lao động và 9.000 nghìn đồng vốn.<br>Yêu cầu: (a) Tính GO, Tổng CP, MI, MI/công LĐ gia đình của từng cây và cả hộ; (b) Lập bài toán QHTT tối đa hóa MI mỗi vụ và chỉ ra phương án tối ưu.',
        rubric: [
          { text: 'Tính đúng GO cả hộ (40.000), Tổng CP (18.200) và MI cả hộ (21.800 nghìn đ/năm)', points: 1.5 },
          { text: 'Tính đúng công LĐ gia đình (148 công) và MI/công cả hộ (147,30 nghìn đ/công)', points: 1.0 },
          { text: 'Lập đúng mô hình QHTT (Max F = 700X1 + 1000X2 + 2200X3) & giải đúng X3 = 9 sào rau, X2 = 0 hoặc kiểm tra giới hạn LĐ (90 công → X3 = 9 sào, F = 19.800)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Hạch toán (2,5đ):</strong></p>
          <ul>
            <li>Lúa (10 sào-vụ): GO = 16.000; CP = 9.000; MI = 7.000 (MI/sào/vụ = 700); Công GĐ = 60 → MI/công = 116,67.</li>
            <li>Đậu tương (6 sào-vụ): GO = 12.000; CP = 6.000; MI = 6.000 (MI/sào/vụ = 1.000); Công GĐ = 48 → MI/công = 125,00.</li>
            <li>Rau màu (4 sào-vụ): GO = 12.000; CP = 3.200; MI = 8.800 (MI/sào/vụ = 2.200); Công GĐ = 40 → MI/công = 220,00.</li>
            <li><strong>Cả hộ:</strong> GO = <strong>40.000</strong>; CP = <strong>18.200</strong>; MI = <strong>21.800 nghìn đ</strong>; Công GĐ = 148 → <strong>MI/công = 147,30 nghìn đ</strong>.</li>
          </ul>
          <p><strong>(b) Quy hoạch tuyến tính (1,5đ):</strong> <code>Max F = 700X1 + 1000X2 + 2200X3</code>; Đất: <code>X1+X2+X3 ≤ 10</code>; LĐ: <code>8X1+8X2+10X3 ≤ 90</code>; Vốn: <code>900X1+1000X2+800X3 ≤ 9000</code>.<br>
          Nhận xét: Rau màu có MI/sào (2.200) và MI/công (220) đều cao nhất → ưu tiên tối đa cho X3 bị giới hạn bởi lao động: <code>10X3 ≤ 90 ⇒ X3 = 9 sào</code> (hết 90 công, còn dư 1 sào đất và 1.800 nghìn vốn) → <strong>F_max = 2.200 × 9 = 19.800 nghìn đ/vụ</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'de-11',
    code: 'Đề số 11',
    title: 'Đề Vận Dụng 11 – Biến thể Kế hoạch Vụ lúa (5.000 tấn) & Quản lý LĐ',
    tag: 'Biến thể bài tập',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (LĐ) + Biến thể Kế hoạch lúa',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-01',
        prompt: 'Trình bày khái niệm hộ nông dân theo F. Ellis (1988) và Nghị quyết 10 BCT (5/4/1988). Phân tích xu hướng phi nông nghiệp hóa và chuyển dịch kinh tế nông thôn sang sản xuất hàng hóa ở Việt Nam.',
        rubric: [
          { text: 'Nêu chính xác khái niệm hộ nông dân theo F. Ellis và ý nghĩa NQ 10 BCT', points: 1.5 },
          { text: 'Phân tích rõ 2 xu hướng (phi nông nghiệp hóa & chuyển dịch sang hàng hóa) kèm dẫn chứng thực tế', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Hộ nông dân (1,5đ):</strong> F. Ellis (1988): kiếm sống từ ruộng đất, dùng chủ yếu LĐ gia đình, nằm trong hệ thống KT rộng lớn hơn. NQ 10 BCT (5/4/1988): giao quyền tự chủ cho hộ nông dân, mở đường cho nông nghiệp hàng hóa.</p>
          <p><strong>2. Xu hướng phát triển (1,5đ):</strong> Phi nông nghiệp hóa giúp giải phóng lao động dư thừa khỏi nông nghiệp sang công nghiệp – dịch vụ, tạo điều kiện tích tụ ruộng đất cho các hộ ở lại chuyển sang sản xuất hàng hóa quy mô lớn và trang trại.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-14',
        prompt: 'Trình bày căn cứ, phương pháp lập kế hoạch nhu cầu lao động và quy trình 3 bước xác định nhu cầu thuê lao động trong trang trại.',
        rubric: [
          { text: 'Nêu đủ 4 căn cứ & 2 công thức tính nhu cầu ngày công, số người lao động', points: 1.5 },
          { text: 'Trình bày đủ 3 bước xác định nhu cầu thuê LĐ (xác định lượng thuê, tìm nguồn, ký hợp đồng)', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>1. Kế hoạch nhu cầu LĐ (1,5đ):</strong> Căn cứ: định mức LĐ, khối lượng CV, thời gian hoàn thành, kinh nghiệm năm trước. Công thức: <code>Số công = Q / Mức LĐ</code>; <code>Số người = Q / (Mức LĐ × Số ngày)</code>.</p>
          <p><strong>2. Ba bước thuê LĐ (1,5đ):</strong> (1) Xác định loại, số lượng (= nhu cầu − LĐ gia đình) và thời điểm thuê; (2) Tìm nguồn (người thân, LĐ nơi khác); (3) Ký hợp đồng (thời gian, hình thức, cá nhân/tập thể).</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-02',
        prompt: 'Một nông trại ký hợp đồng cung cấp 5.000 tấn lúa, giá bán 6.500 đ/kg. Năng suất 5 tấn/ha/vụ; có sẵn 800 ha, phần thiếu thuê giá 2,5 triệu đ/ha. Chi phí vật tư + dịch vụ cơ giới (giống, phân, thuốc, làm đất, vận chuyển, chi khác) tổng cộng 10,5 triệu đ/ha; định mức lao động sau cơ giới hóa là 25 công/ha với giá 200 nghìn đ/công. Toàn bộ vốn đầu tư đi vay 6 tháng, lãi suất 0,8%/tháng.<br>Yêu cầu: (a) Tính nhu cầu đất cần thuê, tổng vốn vay, lãi vay 6 tháng và tổng chi phí; (b) Hạch toán doanh thu, lợi nhuận, tỷ suất LN/CP và giá hòa vốn 1 kg lúa. Kết luận nông trại có nên ký hợp đồng không?',
        rubric: [
          { text: 'Tính đúng nhu cầu đất (1.000 ha, thuê 200 ha = 0,5 tỷ) và chi phí SX (vật tư 10,5 tỷ + LĐ 5,0 tỷ)', points: 1.5 },
          { text: 'Tính đúng Tổng vốn vay (16,0 tỷ), Lãi vay (0,768 tỷ) và Tổng chi phí (16,768 tỷ)', points: 1.0 },
          { text: 'Tính đúng Doanh thu (32,5 tỷ), Lợi nhuận (+15,732 tỷ), LN/CP (+93,8%), Giá hòa vốn (3.354 đ/kg) & kết luận nên ký', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Kế hoạch đất & vốn (2,5đ):</strong><br>
          • Nhu cầu đất = 5.000 / 5 = 1.000 ha → Thuê thêm = 1.000 − 800 = 200 ha → Tiền thuê = 200 × 2,5 = <strong>0,5 tỷ</strong>.<br>
          • Vật tư & cơ giới = 1.000 × 10,5 triệu = <strong>10,5 tỷ</strong>.<br>
          • Lao động = 1.000 × 25 = 25.000 công × 200 nghìn = <strong>5,0 tỷ</strong>.<br>
          • Tổng vốn vay = 0,5 + 10,5 + 5,0 = <strong>16,0 tỷ đồng</strong>.<br>
          • Lãi vay 6 tháng (4,8%) = 16,0 × 4,8% = <strong>0,768 tỷ</strong> → Tổng chi phí = <strong>16,768 tỷ đồng</strong>.</p>
          <p><strong>(b) Hạch toán hiệu quả (1,5đ):</strong> Doanh thu = 5.000 × 6,5 triệu = <strong>32,5 tỷ</strong>. Lợi nhuận = 32,5 − 16,768 = <strong>+15,732 tỷ đồng</strong>. Tỷ suất LN/CP = <strong>+93,82%</strong>. Giá hòa vốn = 16.768.000 / 5.000.000 ≈ <strong>3.354 đ/kg</strong> (&lt; 6.500 đ/kg) → <strong>Rất có hiệu quả, nên ký hợp đồng!</strong></p>
        `
      }
    ]
  },
  {
    id: 'de-12',
    code: 'Đề số 12',
    title: 'Đề Vận Dụng 12 – Tiêu chí KTTT, Tổ chức TLSX & Biến thể Phân bổ Đạm (Pn = 12)',
    tag: 'Biến thể bài tập',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (TLSX) + Biến thể MVP 3 cây',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-04',
        prompt: 'Phân tích các đặc trưng của kinh tế trang trại và trình bày tiêu chí xác định trang trại chuyên ngành, trang trại tổng hợp theo Thông tư 02/2020/TT-BNNPTNT.',
        rubric: [
          { text: 'Phân tích đủ 4 đặc trưng cơ bản của KTTT', points: 1.5 },
          { text: 'Phân biệt chuyên ngành (>50%) vs tổng hợp và nêu đúng định mức doanh thu/diện tích 6 loại trang trại', points: 1.5 }
        ],
        solutionHtml: `
          <p>Xem chi tiết Câu 4 – Chương 1: 4 đặc trưng (chủ TT, KHKT & rủi ro, quy mô đạt chuẩn, hàng hóa &gt; 95% & thuê LĐ) và bảng tiêu chí TT 02/2020 (Trồng trọt ≥1tỷ/1ha; Thủy sản & Tổng hợp ≥2tỷ/1ha; Chăn nuôi ≥2tỷ; Lâm nghiệp ≥1tỷ/10ha; Muối ≥0,35tỷ/1ha).</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-20',
        prompt: 'Trình bày nội dung tổ chức sử dụng tư liệu sản xuất là tài sản cố định (TSCĐ) và tài sản lưu động (TSLĐ) trong hộ, trang trại.',
        rubric: [
          { text: 'Nêu đủ 4 nội dung tổ chức sử dụng TSCĐ (nhu cầu S=Q/W, mua sắm, sử dụng, khấu hao)', points: 1.75 },
          { text: 'Nêu đủ 3 nội dung tổ chức sử dụng TSLĐ (nhu cầu STSLĐ = Q×ĐM, nhà cung cấp, dự trữ & bảo quản)', points: 1.25 }
        ],
        solutionHtml: `
          <p><strong>1. TSCĐ (1,75đ):</strong> (1) Xác định nhu cầu S = Q/W, Stv = Qtv/Wtv; (2) Mua sắm có hợp đồng chặt chẽ; (3) Bố trí, khai thác đúng quy trình, bảo dưỡng; (4) Tính và trích khấu hao.</p>
          <p><strong>2. TSLĐ (1,25đ):</strong> (1) Xác định nhu cầu STSLĐ = Q × ĐM + dự trữ; (2) Chọn nhà cung cấp uy tín, giá hợp lý; (3) Dự trữ, sử dụng đúng quy trình và bảo quản an toàn.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-03',
        prompt: 'Cho bảng giá trị sản phẩm tăng thêm (MVP, đơn vị 1000đ) của 1 kg đạm bón thêm:<br>• Lúa (kg 1→6): 95, 80, 60, 35, 15, 8.<br>• Ngô (kg 1→6): 85, 70, 50, 25, 12, 5.<br>• Khoai (kg 1→6): 90, 75, 45, 20, 10, 4.<br>Biết giá đạm P<sub>n</sub> = 12 nghìn đ/kg. Hãy tư vấn lượng bón tối ưu và tính lợi nhuận tăng thêm trong 2 trường hợp: (a) Không giới hạn vốn; (b) Chỉ có 8 kg N.',
        rubric: [
          { text: 'TH1 (MVP ≥ 12): Lúa 5 kg, Ngô 5 kg, Khoai 4 kg (Tổng 14 kg N)', points: 1.5 },
          { text: 'Tính đúng tổng MVP TH1 (757), chi phí (168) và LN tăng thêm (589 nghìn đ)', points: 0.5 },
          { text: 'TH2 (8 kg N): Xếp giảm dần → Lúa 3 kg, Ngô 3 kg, Khoai 2 kg; Tổng MVP (605), LN tăng thêm (509 nghìn đ)', points: 2.0 }
        ],
        solutionHtml: `
          <p><strong>(a) Đủ vốn (MVP ≥ 12) (2,0đ):</strong> Lúa 5 kg (95+80+60+35+15 = 285); Ngô 5 kg (85+70+50+25+12 = 242); Khoai 4 kg (90+75+45+20 = 230). Tổng N = 14 kg; Tổng MVP = 757; Chi phí = 14×12 = 168 → <strong>LN tăng thêm = 589 nghìn đ</strong>.</p>
          <p><strong>(b) Chỉ có 8 kg N (2,0đ):</strong> Xếp 8 mức MVP cao nhất: 95(L1), 90(K1), 85(N1), 80(L2), 75(K2), 70(N2), 60(L3), 50(N3).<br>
          Phân bổ: <strong>Lúa 3 kg (235), Ngô 3 kg (205), Khoai 2 kg (165)</strong>. Tổng MVP = 605; Chi phí = 8×12 = 96 → <strong>LN tăng thêm = 509 nghìn đ</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'de-13',
    code: 'Đề số 13',
    title: 'Đề Vận Dụng 13 – Chức năng QLTT, Hiệu quả TLSX & Biến thể Đạm tối ưu cho Ngô',
    tag: 'Biến thể bài tập',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (TLSX) + Biến thể MP/MVP Ngô',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-11',
        prompt: 'Trình bày 4 chức năng của quản lý trang trại và giải thích vì sao “hoạch định” được coi là chức năng đầu tiên, làm cơ sở cho các chức năng còn lại.',
        rubric: [
          { text: 'Trình bày đầy đủ 4 chức năng của QLTT', points: 2.0 },
          { text: 'Giải thích thuyết phục vai trò nền tảng của chức năng hoạch định (định hướng mục tiêu, làm chuẩn kiểm tra & điều chỉnh)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Bốn chức năng (2,0đ):</strong> Hoạch định; Tổ chức, phối hợp và điều khiển; Kiểm tra, giám sát; Điều chỉnh, thúc đẩy.</p>
          <p><strong>2. Vai trò nền tảng của Hoạch định (1,0đ):</strong> Hoạch định xác định mục tiêu, PHSX, quy mô và kế hoạch nguồn lực. Không có hoạch định thì không biết tổ chức phân công gì, không có tiêu chuẩn để kiểm tra đánh giá và không có căn cứ để điều chỉnh.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-21',
        prompt: 'Phân tích hệ thống chỉ tiêu đánh giá hiệu quả sử dụng tư liệu sản xuất (TSCĐ và TSLĐ) trong hộ, trang trại.',
        rubric: [
          { text: 'Trình bày nhóm chỉ tiêu trực tiếp đối với TSCĐ (năng suất máy, thời gian, giá thành 1 đơn vị CV)', points: 1.0 },
          { text: 'Trình bày nhóm chỉ tiêu gián tiếp đối với TSCĐ (LĐ giải phóng, tăng năng suất, sản lượng, thu nhập)', points: 1.0 },
          { text: 'Trình bày 2 chỉ tiêu đối với TSLĐ (mức đầu tư/đơn vị DT và sản lượng SP/đơn vị TSLĐ)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. TSCĐ (2,0đ):</strong> Trực tiếp: năng suất máy, chi phí thời gian hoàn thành 1 đơn vị CV, giá thành 1 đơn vị CV. Gián tiếp: số LĐ/sức kéo được giải phóng; mức tăng năng suất cây/con; mức tăng sản lượng & SP hàng hóa; mức tăng NSLĐ, thu nhập, tích lũy.</p>
          <p><strong>2. TSLĐ (1,0đ):</strong> Mức đầu tư TSLĐ (hiện vật/giá trị) trên 1 đơn vị diện tích; Sản lượng SP thu được trên 1 đơn vị TSLĐ đầu tư.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'bt-04',
        prompt: 'Cho bảng quan hệ giữa lượng đạm bón (kg/sào) và năng suất ngô (kg/sào):<br>N = 1→7 kg/sào tương ứng NS = 120, 150, 175, 190, 198, 200, 196 kg/sào.<br>Biết giá bán ngô 8.000 đ/kg, giá đạm 16.000 đ/kg.<br>Hãy lập bảng tính MP, MVP, (MVP − P<sub>n</sub>) và Lợi nhuận tổng, từ đó xác định lượng đạm bón tối ưu cho 1 sào ngô.',
        rubric: [
          { text: 'Viết đúng công thức MP, MVP = MP × 8, điều kiện tối ưu MVP = Pn = 16', points: 1.0 },
          { text: 'Tính chính xác bảng 7 mức bón (MP: 30, 25, 15, 8, 2, -4; MVP: 240, 200, 120, 64, 16, -32)', points: 2.0 },
          { text: 'Kết luận đúng mức tối ưu 6 kg/sào (MVP = 16 = Pn, LN tối đa = 1.504 nghìn đ) và nhận xét mức 5 kg (cũng 1.504 nghìn đ)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>Bảng kết quả:</strong></p>
          <ul>
            <li>N=1: NS=120, LN=944</li>
            <li>N=2: NS=150, MP=30, MVP=240, MVP−Pn=+224, LN=1.168</li>
            <li>N=3: NS=175, MP=25, MVP=200, MVP−Pn=+184, LN=1.352</li>
            <li>N=4: NS=190, MP=15, MVP=120, MVP−Pn=+104, LN=1.456</li>
            <li>N=5: NS=198, MP=8, MVP=64, MVP−Pn=+48, <strong>LN=1.504</strong></li>
            <li><strong>N=6: NS=200, MP=2, MVP=16, MVP−Pn=0, LN=1.504 (Tối ưu)</strong></li>
            <li>N=7: NS=196, MP=−4, MVP=−32, MVP−Pn=−48, LN=1.456</li>
          </ul>
          <p><strong>Kết luận:</strong> Lượng bón tối ưu là <strong>6 kg đạm/sào</strong> (hoặc <strong>5 kg/sào</strong> để tiết kiệm đạm mà lợi nhuận vẫn đạt tối đa 1.504 nghìn đ/sào).</p>
        `
      }
    ]
  },
  {
    id: 'de-14',
    code: 'Đề số 14',
    title: 'Đề Tổng Hợp 14 – Thành quả/Tồn tại KTTT, Nguyên tắc Vay vốn & Đánh giá Điều chỉnh PHSX',
    tag: 'Tổng hợp nâng cao',
    duration: 90,
    focus: 'Chương 1 + Chương 5 (Vốn) + Bài tập Hệ số K & GO-VA-MI',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-09',
        prompt: 'Phân tích những thành quả và tồn tại của kinh tế trang trại gia đình ở nước ta hiện nay. Đề xuất một số giải pháp khắc phục các tồn tại đó.',
        rubric: [
          { text: 'Nêu đủ 4 thành quả và 6 tồn tại của KTTT gia đình', points: 2.0 },
          { text: 'Đề xuất được ít nhất 4 giải pháp thiết thực (tín dụng, đào tạo chủ TT, hoàn thiện pháp lý đất đai, liên kết tiêu thụ)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Thành quả & Tồn tại (2,0đ):</strong> Trình bày đầy đủ theo bảng Câu 9 – Chương 1.</p>
          <p><strong>2. Giải pháp đề xuất (1,0đ):</strong> Hoàn thiện khung pháp lý về tích tụ đất đai & cấp giấy chứng nhận trang trại; mở rộng tín dụng ưu đãi trung – dài hạn; đào tạo kỹ năng quản trị kinh doanh cho chủ trang trại; đầu tư hạ tầng nông thôn & phát triển liên kết chuỗi với doanh nghiệp/HTX để ổn định đầu ra.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-10',
        prompt: 'Phân tích 4 vấn đề có tính nguyên tắc trong vay vốn đối với trang trại. Giải thích ý nghĩa của “nguyên tắc vàng” trong vay vốn.',
        rubric: [
          { text: 'Phân tích đủ 4 nguyên tắc vay vốn', points: 2.0 },
          { text: 'Giải thích rõ “nguyên tắc vàng” (kéo dài thời hạn vay để giảm áp lực trả nợ, rút ngắn thời điểm vay thực tế để giảm tiền lãi)', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Bốn nguyên tắc (2,0đ):</strong> Có vay có trả đúng hạn; Hiệu số sinh lợi − lợi tức phải trả &gt; 0; Cảnh giác nguy cơ mất khả năng thanh toán; Nguyên tắc vàng.</p>
          <p><strong>2. Ý nghĩa nguyên tắc vàng (1,0đ):</strong> Kéo dài thời hạn vay giúp trang trại chủ động dòng tiền phù hợp chu kỳ sinh học dài của nông nghiệp; rút ngắn thời điểm vay thực tế (chỉ giải ngân theo từng đợt khi cần chi) giúp tiết kiệm tối đa chi phí lãi vay.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c2-07',
        prompt: 'Một trang trại năm 2025 có cơ cấu giá trị sản xuất: Trồng trọt 70%, Chăn nuôi 20%, Dịch vụ phụ 10%. Năm 2026, trang trại điều chỉnh cơ cấu thành: Trồng trọt 60%, Chăn nuôi 30%, Dịch vụ phụ 10%, đạt tổng giá trị sản xuất (GO) = 2.500 triệu đồng, chi phí trung gian (IC) = 1.100 triệu đồng, công lao động thuê ngoài = 300 triệu đồng, lãi vay = 100 triệu đồng, tổng vốn đầu tư ứng ra = 1.500 triệu đồng.<br>(a) Tính hệ số chuyên môn hóa K năm 2025 và 2026; nhận xét sự thay đổi.<br>(b) Tính VA, MI và các tỷ suất hiệu quả GO/Vốn, VA/Vốn, MI/Vốn năm 2026.',
        rubric: [
          { text: 'Tính đúng K_2025 = 1/1,4 ≈ 0,714 và K_2026 = 1/1,5 ≈ 0,667; nhận xét mức CMH giảm nhẹ do đa dạng hóa chăn nuôi', points: 1.75 },
          { text: 'Tính đúng VA = 1.400 triệu và MI = 1.000 triệu đồng', points: 1.25 },
          { text: 'Tính đúng GO/Vốn = 1,67; VA/Vốn = 0,93; MI/Vốn = 0,67 đ/đ', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>(a) Hệ số K (1,75đ):</strong><br>
          • Năm 2025: <code>K = 1 / (0,7×1 + 0,2×2 + 0,1×3) = 1 / 1,4 ≈ 0,714</code>.<br>
          • Năm 2026: <code>K = 1 / (0,6×1 + 0,3×2 + 0,1×3) = 1 / 1,5 ≈ 0,667</code>.<br>
          Nhận xét: Đây là sự <em>điều chỉnh, bổ sung PHSX</em> (không đổi ngành chính), làm K giảm nhẹ để tăng tỷ trọng chăn nuôi, phân tán rủi ro và tận dụng phụ phẩm.</p>
          <p><strong>(b) Hiệu quả năm 2026 (2,25đ):</strong><br>
          • <code>VA = GO − IC = 2.500 − 1.100 = 1.400 triệu đ</code>.<br>
          • <code>MI = VA − (LĐ thuê + Lãi vay) = 1.400 − (300 + 100) = 1.000 triệu đ</code>.<br>
          • <code>GO/Vốn = 1,67 đ/đ</code>; <code>VA/Vốn = 0,93 đ/đ</code>; <code>MI/Vốn = 0,67 đ/đ</code>.</p>
        `
      }
    ]
  },
  {
    id: 'de-15',
    code: 'Đề số 15',
    title: 'Đề Dự Đoán Cuối Kỳ 15 – Toàn Diện 3 Chương & Tình huống Tổng hợp Dâu tây',
    tag: 'Đề dự đoán cao',
    duration: 90,
    focus: 'Tổng hợp toàn bộ Chương 1, 2, 5 + Case Study thực tế',
    questions: [
      {
        num: 1, points: 3.0, sourceRef: 'c1-06',
        prompt: 'So sánh kinh tế hộ nông dân và kinh tế trang trại. Chứng minh sự phát triển từ kinh tế hộ nông dân lên kinh tế trang trại là một tất yếu khách quan ở nước ta.',
        rubric: [
          { text: 'So sánh ngắn gọn điểm giống và 6 tiêu chí khác nhau giữa KTHND và KTTT', points: 1.5 },
          { text: 'Chứng minh đủ 5 lý do tất yếu khách quan', points: 1.5 }
        ],
        solutionHtml: `
          <p>Kết hợp bảng so sánh Câu 6 – Chương 1 (1,5đ) và 5 luận điểm tất yếu khách quan của Câu 8 – Chương 1 (1,5đ): yêu cầu KTTT & hội nhập; quy luật LLSX–QHSX; xu thế thoát tự cấp; hành lang pháp lý Nhà nước; khai thác nội lực & chuyển dịch cơ cấu.</p>
        `
      },
      {
        num: 2, points: 3.0, sourceRef: 'c5-01',
        prompt: 'Phân tích các nguyên tắc và nội dung cốt lõi trong quản lý đồng bộ 3 yếu tố sản xuất cơ bản (Đất đai – Vốn – Lao động) của trang trại sản xuất hàng hóa.',
        rubric: [
          { text: 'Đất đai: nguyên tắc “đất nào cây con ấy”, gắn sử dụng với bồi dưỡng, quy hoạch vùng', points: 1.0 },
          { text: 'Vốn: cân đối VCĐ & VLĐ, xác định đúng nhu cầu vốn, tuân thủ nguyên tắc vay vốn', points: 1.0 },
          { text: 'Lao động: lập kế hoạch nhu cầu LĐ, thuê mướn theo Bộ luật LĐ, trả công khoán/công nhật hợp lý', points: 1.0 }
        ],
        solutionHtml: `
          <p><strong>1. Đất đai (1,0đ):</strong> Bố trí theo nguyên tắc “đất nào cây, con ấy”, gắn quy hoạch vùng, kết hợp sử dụng hiệu quả với cải tạo và bồi dưỡng độ phì.</p>
          <p><strong>2. Vốn (1,0đ):</strong> Cân đối tỷ lệ VCĐ và VLĐ; tính toán chính xác VXDCB và VLĐ; huy động đa dạng nguồn và tuân thủ 4 nguyên tắc vay vốn.</p>
          <p><strong>3. Lao động (1,0đ):</strong> Tính nhu cầu ngày công và số người theo thời vụ; thuê bổ sung theo Bộ luật Lao động & hợp đồng rõ ràng; áp dụng trả công khoán/công nhật linh hoạt.</p>
        `
      },
      {
        num: 3, points: 4.0, sourceRef: 'c2-10',
        prompt: 'Xét thông tin thực tế của “Trang trại dâu tây” (Hải Dương): Diện tích 2 ha; 13 lao động thường xuyên (mùa vụ 25 người); Vốn đối ứng 4 tỷ đồng, vốn huy động 2 tỷ đồng; Doanh thu hàng năm 3,61 tỷ đồng. Ngành chính: dâu tây; ngành phụ: mứt dâu, nước ép; ngành bổ sung: cà chua, dưa lưới, hoa hồng.<br>Yêu cầu:<br>(a) Đối chiếu với Thông tư 02/2020/TT-BNNPTNT để kết luận trang trại có đạt chuẩn KTTT không.<br>(b) Tính các chỉ tiêu hiệu quả sơ bộ: Doanh thu/ha, Doanh thu/lao động thường xuyên, Tỷ lệ doanh thu trên tổng vốn đầu tư (GO/Tổng vốn).<br>(c) Đánh giá ưu điểm trong tổ chức PHSX và đề xuất kế hoạch giảm thiểu rủi ro tiêu thụ quả tươi.',
        rubric: [
          { text: 'Đối chiếu đúng TT 02/2020 (trồng trọt ≥1 ha và ≥1 tỷ/năm → 2 ha & 3,61 tỷ đạt vượt chuẩn)', points: 1.0 },
          { text: 'Tính đúng GO/ha = 1,805 tỷ/ha; GO/LĐ = 277,69 triệu/LĐ; GO/Tổng vốn = 3,61/6 ≈ 0,602 đ/đ', points: 1.5 },
          { text: 'Đánh giá ưu điểm PHSX đa tầng (tươi + chế biến + rau hoa) và đề xuất giải pháp tiêu thụ cụ thể', points: 1.5 }
        ],
        solutionHtml: `
          <p><strong>(a) Đối chiếu TT 02/2020 (1,0đ):</strong> Trang trại trồng trọt yêu cầu diện tích ≥ 1,0 ha và giá trị SX ≥ 1,0 tỷ đồng/năm. Trang trại dâu tây có 2 ha và doanh thu 3,61 tỷ/năm → <strong>Đạt vượt tiêu chuẩn KTTT chuyên ngành trồng trọt</strong>.</p>
          <p><strong>(b) Chỉ tiêu hiệu quả sơ bộ (1,5đ):</strong><br>
          • Doanh thu/ha = <code>3,61 / 2 = 1,805 tỷ đồng/ha/năm</code>.<br>
          • Doanh thu/LĐ thường xuyên = <code>3.610 / 13 ≈ 277,69 triệu đồng/LĐ/năm</code>.<br>
          • GO / Tổng vốn (4 + 2 = 6 tỷ) = <code>3,61 / 6 ≈ 0,602 đồng/đồng vốn</code>.</p>
          <p><strong>(c) Đánh giá & Giải pháp (1,5đ):</strong> Ưu điểm: kết hợp nông nghiệp công nghệ cao với chế biến sâu (mứt, nước ép) và du lịch trải nghiệm tại vườn giúp tăng giá trị gia tăng. Giải pháp giảm rủi ro: áp dụng bảo quản lạnh & bao bì chống sốc khi vận chuyển xa; ký hợp đồng bao tiêu trước với siêu thị/cửa hàng thực phẩm sạch; đẩy mạnh cấp đông & sấy khô khi vào chính vụ rộ.</p>
        `
      }
    ]
  }
];

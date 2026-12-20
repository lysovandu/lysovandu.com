/*
 * DỊCH VỤ – LÝ SỐ VÂN DU
 * --------------------
 * Muốn sửa tên, mô tả dịch vụ: chỉ sửa file này.
 * Trang KHÔNG công khai giá: mọi chỗ giá đều hiển thị chữ trong PRICE_LABEL.
 * Không ghi số tiền vào file này, vì file được đưa lên GitHub công khai.
 */
window.VDC_DATA = {
  PRICE_LABEL: "Liên hệ",

  /*
   * Ưu đãi nổi bật (chỉ là chữ hiển thị, không tính tiền; tiền do quán tính khi báo giá).
   * Tắt: đổi enabled thành false, hoặc xóa cả khối promo.
   * group = id của nhóm dịch vụ ("tu-vi"); labels = các gói được áp dụng.
   */
  promo: {
    enabled: true,
    badge: "-27%",
    title: "Chào mừng năm 2027",
    pill: "Chào mừng năm 2027 · Giảm 27% Tử Vi Gói 1, 2, 3",
    note: "<strong>Ưu đãi chào mừng năm 2027:</strong> giảm 27% cho Gói 1, Gói 2 và Gói 3 Tử vi.",
    group: "tu-vi",
    labels: ["Gói 1", "Gói 2", "Gói 3"]
  },

  /* Các thẻ ở phần "Các lĩnh vực tư vấn" */
  services: [
    {
      title: "Tử Vi",
      desc: "Luận đoán vận mệnh, công việc, tình duyên, gia đạo, tiền tài, điền trạch, giao hữu, phúc phần… 5 gói từ cơ bản đến đồng hành.",
      tab: "menh-ly", target: "tu-vi"
    },
    {
      title: "Bát Tự",
      desc: "Luận giải vận mệnh theo Tứ trụ: giờ, ngày, tháng, năm sinh.",
      tab: "menh-ly", target: "bat-tu"
    },
    {
      title: "Nhân Tướng Học",
      desc: "Phân tích khuôn mặt, bàn tay, khí chất; định hướng công việc và cách cải vận.",
      tab: "menh-ly", target: "nhan-tuong"
    },
    {
      title: "Kinh Dịch",
      desc: "Dự đoán học tập, công danh, hôn nhân, con cái, tài vận, kiện tụng, bệnh tật.",
      tab: "menh-ly", target: "kinh-dich"
    },
    {
      title: "Thần Số Học",
      desc: "Giải mã sự nghiệp, tài chính, thời vận và các mối quan hệ qua các con số từ ngày sinh và họ tên.",
      tab: "menh-ly", target: "than-so-hoc"
    },
    {
      title: "Chọn Ngày Giờ Tốt",
      desc: "Động thổ, nhập trạch, cưới hỏi, mai táng, sang cát (cải táng), khai trương, ký kết hợp đồng.",
      tab: "menh-ly", target: "chon-ngay"
    },
    {
      title: "Chọn Giờ Sinh & Đặt Tên Cho Bé",
      desc: "Chọn giờ sinh mổ, đặt tên theo nguyên lý bổ sung, cân bằng Âm Dương, Ngũ Hành.",
      tab: "menh-ly", target: "cho-be"
    },
    {
      title: "Phong Thủy Dương Trạch",
      desc: "Xem thế đất, thiết kế, cải tạo nhà ở, cửa hàng, văn phòng, nhà xưởng.",
      tab: "phong-thuy", target: "pt-the-dat"
    },
    {
      title: "Phong Thủy Âm Trạch",
      desc: "Chọn giờ mai táng, tư vấn đặt mộ, tư vấn cải táng.",
      tab: "phong-thuy", target: "am-trach"
    },
    {
      title: "Vật Phẩm Phong Thủy",
      desc: "Tư vấn sử dụng vật phẩm phong thủy; khai quang, trì chú vật phẩm.",
      tab: "phong-thuy", target: "pt-vat-pham"
    }
  ],

  /* Tab "Mệnh lý" */
  menhLy: [
    {
      id: "tu-vi", type: "packages", title: "A. Tử Vi", formName: "Tử vi",
      summary: "5 gói · từ cơ bản đến đồng hành",
      packages: [
        {
          label: "Gói 1", name: "Luận đoán 1 vấn đề",
          items: ["Luận đoán 1 vấn đề quan tâm: công việc, tình duyên, con cái, tiền tài…"]
        },
        {
          label: "Gói 2", name: "Cơ bản",
          items: [
            "Luận đoán tổng quan cuộc đời thăng trầm hay thuận lợi",
            "Luận đoán 4 cung trọng điểm: Mệnh, Tài, Quan, Di",
            "Luận đoán vấn đề có thể xảy ra trong năm"
          ]
        },
        {
          label: "Gói 3", name: "Chuyên sâu",
          items: [
            "Luận đoán cuộc đời thăng trầm hay thuận lợi",
            "Luận đoán tổng thể toàn bộ lá số (12 cung)",
            "Luận đoán các đại vận trong đời",
            "Luận đoán vấn đề có thể xảy ra trong năm"
          ]
        },
        {
          label: "Gói 4", name: "Gia đình", sub: "(tối đa 4 người)",
          items: [
            "Luận đoán cuộc đời thăng trầm hay thuận lợi",
            "Luận đoán tổng thể toàn bộ lá số (12 cung)",
            "Luận đoán các đại vận trong đời",
            "Luận đoán vấn đề có thể xảy ra trong năm"
          ]
        },
        {
          label: "Gói 5", name: "Đồng hành",
          items: ["Luận đoán tổng thể vận mệnh trọn đời", "Đồng hành tư vấn các vấn đề cá nhân trong 1 năm"]
        }
      ],
      notes: [
        "<strong>Ưu đãi:</strong> giảm 20% từ lá số thứ 3 trở đi với Gói 2, 3, 5; giảm 20% từ gia đình thứ 2 trở đi với Gói 4.",
        "<strong>Lưu ý:</strong> trường hợp không chính xác giờ sinh sẽ phụ thu thêm."
      ]
    },
    {
      id: "bat-tu", title: "B. Bát Tự", formName: "Bát tự",
      summary: "Tứ trụ: giờ, ngày, tháng, năm sinh",
      blocks: [
        {
          name: "Luận giải Bát tự (Tứ trụ)",
          desc: "Luận giải vận mệnh dựa trên giờ, ngày, tháng, năm sinh."
        }
      ]
    },
    {
      id: "nhan-tuong", title: "C. Nhân Tướng Học", formName: "Nhân tướng học",
      summary: "2 gói tư vấn · có lớp học trực tuyến",
      blocks: [
        {
          name: "Nhìn tướng hiểu mình",
          details: [
            "Phân tích tổng quan khuôn mặt, bàn tay, khí chất, tư duy và tiềm năng",
            "Chỉ ra điểm mạnh cần phát huy, điểm yếu cần khắc phục",
            "Định hướng công việc phù hợp với tính cách và năng lực tự nhiên",
            "Gợi ý cách cải thiện vận khí cá nhân trong giao tiếp, công việc và cuộc sống",
            "Nhận ra nguyên nhân khiến bản thân đang chững lại và điều cần thay đổi"
          ]
        },
        {
          name: "Nhân tướng học ứng dụng",
          details: [
            "Phân tích chuyên sâu khuôn mặt, bàn tay, thần thái để đọc vị tính cách và vận mệnh",
            "Phân tích chi tiết các giai đoạn sự nghiệp, tài chính và thời điểm cần hành động",
            "Định hướng rõ ràng con đường phát triển nghề nghiệp hoặc kinh doanh",
            "Phân tích mối quan hệ: đối tác, khách hàng, tình cảm để tránh sai lầm",
            "Hướng dẫn cách cải vận thực tế: giao tiếp, lựa chọn, môi trường…",
            "Ứng dụng nhân tướng trong tuyển dụng và hợp tác"
          ]
        },
        {
          name: "Gói học Nhân tướng ứng dụng",
          details: ["Học trực tuyến, có gửi bài nghe lại", "Tối đa 3 người / lớp"]
        }
      ]
    },
    {
      id: "kinh-dich", title: "D. Kinh Dịch", formName: "Kinh Dịch",
      summary: "Dự đoán theo từng việc",
      blocks: [
        {
          name: "Dự đoán theo Kinh Dịch",
          details: [
            "Học tập: thuận lợi hay không, thi cử có đỗ không…",
            "Công danh, sự nghiệp: có thăng tiến không, tốt hay xấu…",
            "Hôn nhân: có thành không, có hòa hợp không…",
            "Con cái: con cái ngoan hiền hay không, sinh nở thuận lợi hay không",
            "Tài vận: hợp tác, kinh doanh có thuận lợi không",
            "Kiện tụng: thắng – thua ra sao",
            "Bệnh tật: có gặp thầy gặp thuốc hay không…"
          ]
        }
      ]
    },
    {
      id: "than-so-hoc", title: "E. Thần Số Học", formName: "Thần số học",
      summary: "5 gói tư vấn · có lớp học trực tuyến",
      blocks: [
        { name: "Giải mã bản đồ công danh sự nghiệp" },
        { name: "Đọc vị thiên thời sự nghiệp, bứt phá tài chính cá nhân" },
        { name: "Giải mã sự nghiệp cuộc đời, thời vận và tài chính" },
        { name: "Chuyển hóa cuộc đời, sự nghiệp, tài chính và mối quan hệ" },
        { name: "Business Coach cá nhân hóa trên hành trình sự nghiệp" },
        {
          name: "Gói học Thần số học",
          details: ["Học trực tuyến, có gửi bài nghe lại", "Tối đa 3 người / lớp"]
        }
      ]
    },
    {
      id: "chon-ngay", title: "F. Chọn Ngày Giờ Tốt", formName: "Chọn ngày giờ tốt",
      summary: "Xây dựng · Hôn nhân · Mai táng · Sang cát (cải táng) · Khai trương",
      blocks: [
        {
          name: "Xây dựng, hôn nhân, mai táng, cải táng",
          details: [
            "Xây dựng: động thổ, cất nóc, nhập trạch",
            "Hôn nhân: dạm ngõ, ăn hỏi, rước dâu, lễ lại mặt, ngày đăng ký kết hôn",
            "Mai táng: khâm liệm / nhập quan, đưa tang / hạ huyệt, lễ 3 ngày (tế ngu)",
            "Sang cát (cải táng)"
          ]
        },
        { name: "Khai trương, ký kết hợp đồng và các việc khác" }
      ]
    },
    {
      id: "cho-be", title: "G. Chọn Giờ Sinh & Đặt Tên Cho Bé", formName: "Chọn giờ sinh & đặt tên cho bé",
      summary: "Chọn giờ sinh mổ · Đặt tên",
      blocks: [
        {
          name: "Chọn giờ sinh mổ và đặt tên cho bé",
          desc: "Đặt tên dựa trên nguyên lý bổ sung, cân bằng Âm Dương, Ngũ Hành. Thông tin cần cung cấp:",
          details: [
            "Giới tính của bé",
            "Khoảng thời gian dự sinh",
            "Ngày, giờ sinh của bé (khi đặt tên)"
          ]
        }
      ]
    }
  ],

  /* Tab "Phong thủy" */
  phongThuy: [
    { heading: "A. Dương Trạch" },
    {
      id: "pt-the-dat", title: "1. Xem vị thế nhà đất tốt / xấu", formName: "Phong thủy – Xem vị thế nhà đất",
      summary: "Mua nhà, đất đầu tư, đất an táng",
      blocks: [
        {
          name: "Tư vấn, xem vị thế nhà đất",
          desc: "Dành cho mua nhà, đất đầu tư, đất an táng… Phí tùy theo khu vực: nội thành Hà Nội, ngoại thành Hà Nội và các tỉnh trong bán kính 50 km."
        }
      ]
    },
    {
      id: "pt-xay-moi", title: "2.1. Tư vấn, thiết kế phong thủy tư gia xây mới", formName: "Phong thủy – Thiết kế tư gia xây mới",
      summary: "Chung cư · Nhà đất · Nhà thờ họ",
      blocks: [
        { name: "a. Nhà chung cư", desc: "Phí tính theo diện tích căn hộ." },
        { name: "b. Nhà đất", desc: "Phí tính theo diện tích đất." },
        { name: "c. Nhà thờ họ", desc: "Phí thỏa thuận theo quy mô công trình." }
      ]
    },
    {
      id: "pt-cai-tao", title: "2.2. Tư vấn cải tạo, sửa chữa, hóa giải phong thủy", formName: "Phong thủy – Cải tạo, hóa giải tư gia",
      summary: "Chung cư · Nhà đất · Gói đặc biệt",
      blocks: [
        { name: "a. Nhà chung cư (cơ bản)", desc: "Phí tính theo diện tích căn hộ." },
        { name: "b. Nhà đất (cơ bản)", desc: "Phí tính theo diện tích đất." },
        {
          name: "c. Gói đặc biệt",
          desc: "Phí thỏa thuận theo nhu cầu của gia chủ. Có thể gồm:",
          details: [
            "Xem ngày giờ",
            "Tư vấn sắp xếp ban thờ",
            "Tư vấn đặt vật phẩm phong thủy hóa sát, kích hoạt tài lộc, công danh, học hành thi cử…"
          ]
        }
      ]
    },
    {
      id: "pt-kinh-doanh", title: "3. Cơ quan, cửa hàng, nhà hàng, khách sạn, nhà xưởng", formName: "Phong thủy – Cơ quan, cửa hàng, nhà xưởng",
      summary: "Từ dưới 50 m² đến trên 1.000 m²",
      blocks: [
        { name: "Tư vấn, thiết kế phong thủy", desc: "Phí tính theo diện tích nhà đất." },
        {
          name: "Gói đặc biệt",
          desc: "Phí thỏa thuận tùy thuộc vào nhu cầu của khách hàng, bao gồm:",
          details: [
            "Toàn bộ dịch vụ tư vấn, thiết kế ở trên",
            "Tư vấn sử dụng và đặt vật phẩm phong thủy để kích hoạt tài lộc",
            "Tư vấn sắp xếp ban thờ Thần Tài"
          ]
        }
      ]
    },
    {
      id: "pt-vat-pham", title: "4. Vật phẩm phong thủy", formName: "Phong thủy – Vật phẩm, khai quang, trì chú",
      summary: "Tư vấn sử dụng · Khai quang, trì chú",
      blocks: [
        {
          name: "Tư vấn vật phẩm phong thủy",
          details: [
            "Tư vấn sử dụng và đặt vật phẩm phong thủy hóa sát, giảm trừ tai ách…",
            "Tư vấn sử dụng và đặt vật phẩm phong thủy kích hoạt công danh, tài vận, học hành thi cử…"
          ]
        },
        { name: "Khai quang, trì chú vật phẩm phong thủy" }
      ]
    },
    { heading: "B. Âm Trạch" },
    {
      id: "am-trach", title: "Tư vấn Âm trạch", formName: "Phong thủy Âm trạch",
      summary: "Mai táng · Đặt mộ · Cải táng",
      blocks: [
        {
          name: "1. Tư vấn chọn giờ mai táng",
          details: ["Giờ khâm liệm / nhập quan", "Giờ di quan / động quan", "Giờ an táng / hạ huyệt"]
        },
        { name: "2. Tư vấn đặt mộ" },
        {
          name: "3. Tư vấn cải táng",
          details: [
            "Tư vấn hướng mộ",
            "Tư vấn chuẩn bị đồ dùng cải táng",
            "Cân chỉnh hướng trong quá trình hạ huyệt"
          ]
        }
      ]
    }
  ],

  phongThuyNotes: [
    "Chi phí tư vấn không bao gồm linh vật, vật phẩm phong thủy.",
    "Các gói tư vấn thiết kế phong thủy (không bao gồm sửa chữa tư gia) đều được tặng gói xem: tuổi động thổ, giờ cất nóc, giờ nhập trạch."
  ],
  /*
   * Cảm nhận của khách hàng. Danh sách trống thì phần "Cảm nhận" bị ẩn.
   * CHỈ đăng khi khách đồng ý; nên dùng tên viết tắt (vd "Chị H., Hà Nội").
   * Mẫu:
   *   { name: "Chị H., Hà Nội", service: "Tử vi – Gói 3", text: "Nội dung khách chia sẻ..." },
   */
  reviews: []
};

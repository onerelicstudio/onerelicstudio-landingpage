export const site = {
  company: {
    name: "OneRelicStudio",
    tagline: "Giải pháp phần mềm cho doanh nghiệp, tích hợp AI vào vận hành.",
    phone: "0962 470 449",
    phoneHref: "tel:+84962470449",
    email: "info@onerelicstudio.com",
    consultEmail: "consultant@onerelicstudio.com",
    consultHref: "mailto:consultant@onerelicstudio.com?subject=Y%C3%AAu%20c%E1%BA%A7u%20t%C6%B0%20v%E1%BA%A5n",
  },
  nav: [
    { href: "#van-de", label: "Vấn đề" },
    { href: "#san-pham", label: "Giải pháp" },
    { href: "#quy-trinh", label: "Quy trình" },
    { href: "#doi-tac", label: "Đối tác" },
  ],
  hero: {
    eyebrow: "OneRelicStudio",
    title: "Giải pháp phần mềm cho doanh nghiệp, tích hợp AI vào vận hành.",
    body: "OneRelicStudio xây dựng phần mềm vận hành cho doanh nghiệp. Dữ liệu nằm trong hệ thống của khách hàng. AI đọc dữ liệu đó để hỗ trợ ra quyết định.",
  },
  problems: {
    title: "Những vấn đề mà OneRelicStudio giải quyết",
    items: [
      {
        title: "Số hóa những quy trình thủ công",
        body: "Doanh nghiệp đã có file và phần mềm rời rạc, nhưng vận hành vẫn nhập liệu bằng tay, dễ sai và khó theo dõi.",
      },
      {
        title: "Tập trung hóa dữ liệu",
        body: "Thông tin bán hàng, vận hành và khách hàng được tập trung về một hệ thống để tra cứu và sử dụng cùng lúc.",
      },
      {
        title: "Bảo mật và toàn vẹn dữ liệu",
        body: "Không đưa dữ liệu vận hành sang ứng dụng của bên thứ ba. Dữ liệu được giữ trong hệ thống của doanh nghiệp và không bị chỉnh sửa ngoài quy trình.",
      },
      {
        title: "AI dự báo xu hướng",
        body: "AI nằm trong phần mềm vận hành, đọc dữ liệu hiện có để dự báo xu hướng, không phải một cửa sổ chat tách riêng.",
      },
      {
        title: "Hướng dẫn vận hành và triển khai hệ thống",
        body: "Đội vận hành được hướng dẫn cách dùng và cách triển khai hệ thống. Doanh nghiệp là bên duy nhất sở hữu dữ liệu.",
      },
    ],
  },
  productsIntro: {
    title: "Giải pháp của chúng tôi",
    body: "Ba phần mềm OneRelicStudio làm theo bài toán vận hành: bán hàng tại quầy, kho gắn với sản xuất, bán hàng và vận chuyển, bán vé, soát vé và điều hành.",
  },
  products: [
    {
      name: "POS bán hàng",
      eyebrow: "Nhiều cửa hàng, nhiều chi nhánh",
      body: "Phần mềm tính tiền cho nhiều cửa hàng và nhiều chi nhánh. Nhân viên lên đơn, thu tiền và chốt ca trên một màn hình. Website bán hàng được tích hợp sẵn. Tồn kho tại mỗi điểm bán cập nhật ngay khi có đơn.",
      points: [
        "Lên đơn và tính tiền tại quầy",
        "Quản lý nhiều cửa hàng, nhiều chi nhánh",
        "Website bán hàng tích hợp sẵn",
        "Tồn kho tại điểm bán trừ theo đơn",
        "Báo cáo doanh thu theo ca và theo cửa hàng",
      ],
      image: "/solutions/pos-ban-hang.jpg",
      imageAlt: "Quầy tính tiền với màn hình POS",
    },
    {
      name: "Quản lý kho",
      eyebrow: "Kho, sản xuất, nhiều chi nhánh",
      body: "Kho, sản xuất, đơn bán và vận chuyển của nhiều cửa hàng, nhiều chi nhánh đi trên cùng một luồng. Lệnh sản xuất trừ nguyên vật liệu theo định mức BoM. Thành phẩm nhập kho, xuất theo đơn và theo dõi giao hàng.",
      points: [
        "Theo dõi tồn theo từng cửa hàng, từng chi nhánh",
        "Quản lý sản xuất theo định mức nguyên vật liệu (BoM)",
        "Thành phẩm nhập kho khi hoàn thành lệnh sản xuất",
        "Đơn bán trừ tồn khi được xác nhận",
        "Theo dõi vận chuyển và trạng thái giao",
        "Cảnh báo khi nguyên vật liệu hoặc thành phẩm dưới mức tồn",
      ],
      image: "/solutions/quan-ly-kho.jpg",
      imageAlt: "Kho hàng và thùng sẵn sàng vận chuyển",
    },
    {
      name: "Bán vé và vận hành",
      eyebrow: "Vé và ngày bán",
      body: "Bán vé, soát vé và điều hành trên 1 hệ thống. Thẻ cứng NFC dùng để soát vé và ra vào. Số vé còn, doanh thu và lượt khách vào được cập nhật cùng lúc.",
      points: [
        "Mở bán vé theo suất và theo hạng",
        "Tích hợp thẻ cứng NFC để soát vé và ra vào",
        "Theo dõi vé còn và doanh thu từng suất",
        "Điều phối vận hành trong ngày bán",
      ],
      image: "/solutions/ban-ve.jpg",
      imageAlt: "Soát vé tại lối vào",
    },
  ],
  process: {
    title: "Quy trình làm việc",
    steps: [
      {
        title: "Nhận yêu cầu",
        body: "Ghi nhận bài toán, phạm vi và cách doanh nghiệp đang vận hành.",
      },
      {
        title: "Quick demo",
        body: "Dựng bản xem nhanh để cùng hình dung phần mềm.",
      },
      {
        title: "Duyệt và triển khai",
        body: "Chốt phạm vi đã duyệt, rồi xây hệ thống.",
      },
      {
        title: "Vận hành thử nghiệm",
        body: "Chạy thử với quy trình và dữ liệu của doanh nghiệp.",
      },
      {
        title: "Nghiệm thu và bàn giao",
        body: "Nghiệm thu, hướng dẫn sử dụng và bàn giao hệ thống.",
      },
    ],
  },
  partners: {
    title: "Đối tác thương hiệu",
    items: [
      { name: "XOXO", image: "/partners/xoxo-logo.png" },
      { name: "Thiên An", image: "/partners/thienan-logo.jpeg" },
      { name: "Namaste", image: "/partners/seaworld-logo.jpg" },
    ],
  },
} as const;

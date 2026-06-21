const articleButtons = document.querySelectorAll("[data-lang]");
const articleType = document.body.dataset.article;

const commonArticleTranslations = {
  vi: {
    navLabel: "Điều hướng chính",
    languageLabel: "Chọn ngôn ngữ",
    navWhatIs: "Than hoạt tính là gì?",
    navApplications: "Ứng dụng",
    navCompare: "So sánh",
    navSpecs: "Thông số",
    navContact: "Liên hệ",
    headerCta: "Tư vấn ngay",
    footerTagline: "Vật liệu Bio-Carbon tiên tiến cho một tương lai xanh.",
    footerContactTitle: "Liên hệ",
    footerHotlineLabel: "Hotline:",
    footerEmailLabel: "Email:",
    sourceNote: "Tham khảo kỹ thuật:",
  },
  en: {
    navLabel: "Main navigation",
    languageLabel: "Choose language",
    navWhatIs: "What is activated carbon?",
    navApplications: "Applications",
    navCompare: "Comparison",
    navSpecs: "Specs",
    navContact: "Contact",
    headerCta: "Get Advice",
    footerTagline: "Advanced Bio-Carbon Materials for a Green Future.",
    footerContactTitle: "Get in touch",
    footerHotlineLabel: "Corporate Hotline:",
    footerEmailLabel: "Email:",
    sourceNote: "Technical reference:",
  },
};

const articleTranslations = {
  bet: {
    vi: {
      pageTitle: "Diện tích bề mặt BET là gì? | Than Hoạt Tính THT",
      metaDescription:
        "Diện tích bề mặt BET là chỉ tiêu diện tích bề mặt riêng, giúp đánh giá cấu trúc mao quản và khả năng hấp phụ của than hoạt tính.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Diện tích bề mặt BET là gì?",
      heroLead:
        "Diện tích bề mặt riêng giúp nhìn rõ mức độ phát triển của hệ mao quản bên trong than hoạt tính, từ đó đánh giá khả năng tiếp xúc và hấp phụ theo từng mục tiêu xử lý.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Chỉ số Iodine",
      section1Title: "Ý nghĩa của diện tích bề mặt BET",
      section1Copy1:
        "Diện tích bề mặt BET là chỉ tiêu thể hiện tổng diện tích bề mặt của vật liệu trên mỗi gam khối lượng. Với than hoạt tính, thông số này thường được dùng để đánh giá mức độ phát triển của hệ lỗ rỗng và tiềm năng hấp phụ của vật liệu.",
      section1Copy2:
        "Đơn vị phổ biến là m2/g. Giá trị này không phải là diện tích nhìn thấy bên ngoài hạt than, mà bao gồm phần bề mặt nằm sâu trong các mao quản siêu nhỏ.",
      section2Title: "Liên hệ với cấu trúc mao quản",
      section2Copy:
        "Than hoạt tính có nhiều lỗ rỗng liên kết với nhau. Khi hệ mao quản phát triển tốt, diện tích tiếp xúc bên trong vật liệu tăng lên rất lớn, giúp các phân tử mùi, màu, chất hữu cơ hoặc một số tạp chất có nhiều vị trí để bám giữ hơn.",
      bullet1: "Diện tích bề mặt lớn hỗ trợ tăng khả năng tiếp xúc giữa nước, khí hoặc dung dịch với vật liệu.",
      bullet2: "Cấu trúc mao quản phù hợp giúp hiệu quả xử lý ổn định hơn trong đúng điều kiện vận hành.",
      bullet3: "Cần xem BET cùng các chỉ tiêu khác như kích thước hạt, độ tro, độ ẩm và mục tiêu ứng dụng.",
      section3Title: "Mức tham khảo thường gặp",
      section3Copy:
        "Không phải ứng dụng nào cũng cần BET cao nhất. Vật liệu phù hợp là vật liệu cân bằng được hiệu quả, lưu lượng, thời gian tiếp xúc, độ bền và chi phí vận hành.",
      range1Text: "Mức trung bình, phù hợp một số nhu cầu xử lý cơ bản.",
      range2Text: "Mức tốt, thường được cân nhắc cho lọc nước và khử mùi thông dụng.",
      range3Text: "Mức cao, phù hợp các bài toán cần khả năng hấp phụ mạnh hơn.",
      range4Text: "Mức rất cao, cần đánh giá kỹ với ứng dụng cụ thể.",
      sidebarLabel: "Tóm tắt diện tích bề mặt BET",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "BET cao thường cho thấy diện tích tiếp xúc lớn, nhưng hiệu quả thật còn phụ thuộc loại chất cần xử lý và thiết kế hệ thống.",
      unitTitle: "Đơn vị",
      unitCopy: "Diện tích bề mặt trên mỗi gam vật liệu.",
      fitTitle: "Phù hợp để đánh giá",
      fit1: "Khả năng hấp phụ",
      fit2: "Chất lượng vật liệu",
      fit3: "Hiệu quả xử lý nước và khí",
    },
    en: {
      pageTitle: "What is BET Surface Area? | THT Activated Carbon",
      metaDescription:
        "BET Surface Area is a specific surface area indicator used to evaluate activated carbon pore structure and adsorption potential.",
      heroEyebrow: "Technical specification",
      heroTitle: "What is BET Surface Area?",
      heroLead:
        "Specific surface area helps show how developed the pore network is inside activated carbon, making it easier to judge contact area and adsorption potential for each treatment goal.",
      backSpecs: "Back to specs",
      relatedArticle: "View Iodine Number",
      section1Title: "What BET Surface Area means",
      section1Copy1:
        "BET Surface Area expresses the total surface area of a material per gram of mass. For activated carbon, it is often used to evaluate pore development and adsorption potential.",
      section1Copy2:
        "The common unit is m2/g. This is not only the visible outer surface of each granule, but also the surface hidden inside tiny pores.",
      section2Title: "Connection to pore structure",
      section2Copy:
        "Activated carbon contains many connected pores. When this pore network is well developed, internal contact area increases significantly, giving odor, color, organic compounds, and some impurities more places to be retained.",
      bullet1: "A larger surface area supports better contact between water, air, or solution and the carbon material.",
      bullet2: "A suitable pore structure helps treatment performance stay more stable under the right operating conditions.",
      bullet3: "BET should be reviewed together with particle size, ash content, moisture, and the intended application.",
      section3Title: "Common reference ranges",
      section3Copy:
        "Not every application needs the highest BET value. The right material balances performance, flow rate, contact time, durability, and operating cost.",
      range1Text: "A moderate level for some basic treatment needs.",
      range2Text: "A good level often considered for common water filtration and odor removal.",
      range3Text: "A high level for treatment challenges that need stronger adsorption.",
      range4Text: "A very high level that should be evaluated against the specific application.",
      sidebarLabel: "BET Surface Area summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "A higher BET value often indicates larger contact area, but real performance also depends on the target contaminant and system design.",
      unitTitle: "Unit",
      unitCopy: "Surface area per gram of material.",
      fitTitle: "Useful for evaluating",
      fit1: "Adsorption potential",
      fit2: "Material quality",
      fit3: "Water and air treatment performance",
    },
  },
  iodine: {
    vi: {
      pageTitle: "Chỉ số Iodine là gì? | Than Hoạt Tính THT",
      metaDescription:
        "Chỉ số Iodine là thông số tham khảo khả năng hấp phụ phân tử nhỏ của than hoạt tính, thường dùng trong xử lý nước, thực phẩm, dược phẩm và công nghiệp.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Chỉ số Iodine là gì?",
      heroLead:
        "Chỉ số Iodine là thông số thường dùng để tham khảo khả năng hấp phụ của than hoạt tính đối với các phân tử nhỏ, đặc biệt trong các ứng dụng lọc nước và xử lý công nghiệp.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Diện tích bề mặt BET",
      section1Title: "Chỉ số Iodine đo điều gì?",
      section1Copy1:
        "Chỉ số Iodine, còn gọi là chỉ số iod, phản ánh khả năng hấp phụ của than hoạt tính với các phân tử có kích thước nhỏ. Đây là một thông số phổ biến khi so sánh vật liệu dùng cho lọc nước, thực phẩm, dược phẩm và nhiều quy trình công nghiệp.",
      section1Copy2:
        "Đơn vị thường gặp là mg I2/g than hoạt tính. Nhìn chung, chỉ số iod cao hơn thường cho thấy khả năng hấp phụ lớn hơn, nhưng vẫn cần kiểm tra cùng các tiêu chí khác trước khi chọn vật liệu.",
      section2Title: "Vì sao chỉ số iod quan trọng?",
      section2Copy:
        "Than hoạt tính làm việc nhờ hệ mao quản phát triển bên trong hạt than. Chỉ số iod giúp người mua có thêm một cách nhìn nhanh về khả năng hấp phụ của vật liệu đối với nhóm phân tử nhỏ trong nước hoặc dung dịch.",
      bullet1: "Hữu ích khi so sánh các dòng than hoạt tính cho lọc nước.",
      bullet2: "Thường được dùng như một chỉ tiêu tham khảo trong thực phẩm, dược phẩm và công nghiệp.",
      bullet3: "Nên đánh giá cùng BET, độ tro, độ ẩm, kích thước hạt và mục tiêu xử lý cụ thể.",
      section3Title: "Mức tham khảo thường gặp",
      section3Copy:
        "Các mức dưới đây chỉ nên xem như mốc định hướng ban đầu. Ứng dụng thực tế cần xem thêm loại chất cần xử lý, thời gian tiếp xúc, lưu lượng và thiết kế hệ thống lọc.",
      range1Text: "Mức tham khảo cho các nhu cầu xử lý cơ bản.",
      range2Text: "Mức thường gặp khi cần khả năng hấp phụ ổn định hơn.",
      range3Text: "Mức cao hơn, phù hợp khi bài toán yêu cầu năng lực hấp phụ mạnh.",
      sidebarLabel: "Tóm tắt chỉ số Iodine",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "Chỉ số Iodine là thông số hữu ích, nhưng không nên dùng một mình để quyết định chất lượng than hoạt tính.",
      unitTitle: "Đơn vị",
      unitCopy: "Hàm lượng iod được hấp phụ trên mỗi gam than hoạt tính.",
      fitTitle: "Thường dùng trong",
      fit1: "Xử lý nước",
      fit2: "Thực phẩm và dược phẩm",
      fit3: "Quy trình công nghiệp",
    },
    en: {
      pageTitle: "What is Iodine Number? | THT Activated Carbon",
      metaDescription:
        "Iodine Number is a reference indicator for activated carbon adsorption of small molecules, commonly used in water treatment, food, pharmaceuticals, and industry.",
      heroEyebrow: "Technical specification",
      heroTitle: "What is Iodine Number?",
      heroLead:
        "Iodine Number is commonly used as a reference for activated carbon adsorption of small molecules, especially in water filtration and industrial treatment applications.",
      backSpecs: "Back to specs",
      relatedArticle: "View BET Surface Area",
      section1Title: "What does Iodine Number measure?",
      section1Copy1:
        "Iodine Number reflects activated carbon's adsorption capacity for small molecules. It is a common specification when comparing materials for water filtration, food, pharmaceuticals, and industrial processes.",
      section1Copy2:
        "The common unit is mg I2/g of activated carbon. In general, a higher iodine number often suggests stronger adsorption, but it should still be checked alongside other specifications.",
      section2Title: "Why Iodine Number matters",
      section2Copy:
        "Activated carbon works through a developed pore network inside each granule. Iodine Number gives buyers a quick reference point for adsorption of small molecules in water or solution.",
      bullet1: "Useful when comparing activated carbon grades for water filtration.",
      bullet2: "Often used as a reference specification in food, pharmaceutical, and industrial applications.",
      bullet3: "Should be reviewed together with BET, ash content, moisture, particle size, and the specific treatment goal.",
      section3Title: "Common reference values",
      section3Copy:
        "These values are only starting references. Real applications should also consider the contaminant type, contact time, flow rate, and filter system design.",
      range1Text: "A reference level for basic treatment needs.",
      range2Text: "A common level when more stable adsorption is needed.",
      range3Text: "A higher level for applications requiring stronger adsorption capacity.",
      sidebarLabel: "Iodine Number summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "Iodine Number is useful, but it should not be the only specification used to judge activated carbon quality.",
      unitTitle: "Unit",
      unitCopy: "Amount of iodine adsorbed per gram of activated carbon.",
      fitTitle: "Commonly used in",
      fit1: "Water treatment",
      fit2: "Food and pharmaceuticals",
      fit3: "Industrial processes",
    },
  },
  particle: {
    vi: {
      pageTitle: "Kích thước hạt than hoạt tính | Than Hoạt Tính THT",
      metaDescription:
        "Kích thước hạt than hoạt tính ảnh hưởng đến lưu lượng, tổn thất áp suất, thời gian tiếp xúc và cách vận hành hệ thống lọc.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Kích thước hạt than hoạt tính",
      heroLead:
        "Kích thước hạt quyết định than hoạt tính tiếp xúc với nước, khí hoặc dung dịch như thế nào. Hạt quá nhỏ có thể tăng tốc độ hấp phụ nhưng dễ gây nghẹt; hạt lớn vận hành thoáng hơn nhưng cần thời gian tiếp xúc phù hợp.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Công nghệ hoạt hóa",
      section1Title: "Vì sao kích thước hạt quan trọng?",
      section1Copy1:
        "Than hoạt tính có thể ở dạng hạt, bột, viên nén hoặc các dạng đặc biệt khác. Mỗi dạng tạo ra cách vận hành khác nhau trong cột lọc, bồn khuấy, cartridge hoặc hệ xử lý khí.",
      section1Copy2:
        "Hạt nhỏ thường cho diện tích tiếp xúc nhanh hơn nhưng có thể làm tăng tổn thất áp suất. Hạt lớn giúp dòng chảy ổn định hơn trong cột lọc, nhưng cần thiết kế đủ thời gian tiếp xúc.",
      section2Title: "Chọn theo hệ thống vận hành",
      section2Copy:
        "Không nên chọn kích thước hạt chỉ vì một thông số nhìn đẹp. Cần cân bằng lưu lượng, độ sạch mong muốn, kiểu thiết bị, khả năng rửa ngược và chi phí thay vật liệu.",
      bullet1: "Dạng bột PAC thường phù hợp cho khuấy trộn, xử lý theo mẻ hoặc bổ sung vào dòng nước rồi tách ra bằng lọc.",
      bullet2: "Dạng hạt GAC thường phù hợp cho cột lọc cố định, cartridge hoặc hệ xử lý liên tục.",
      bullet3: "Dạng viên nén thường dùng nhiều trong xử lý khí vì dòng khí đi qua ổn định và ít bụi hơn.",
      section3Title: "Dạng và cỡ tham khảo",
      section3Copy:
        "Các mốc dưới đây là định hướng kỹ thuật ban đầu. Kích thước thực tế cần chọn theo thiết kế hệ thống và yêu cầu chất lượng đầu ra.",
      range1Text: "Dạng bột rất mịn, phù hợp cho xử lý nhanh hoặc khuấy trộn rồi tách bằng lọc.",
      range2Text: "Dạng hạt trong cỡ milimet, phổ biến trong cột lọc nước hoặc khí.",
      range3Text: "Cỡ 8x30, 12x40, 20x50 thường gặp trong lọc nước tùy lưu lượng và quy mô.",
      range4Text: "Viên 2-4 mm thường dùng cho xử lý khí hoặc hệ cần dòng chảy ổn định.",
      sidebarLabel: "Tóm tắt kích thước hạt",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "Hạt nhỏ không tự động tốt hơn. Kích thước đúng là kích thước phù hợp với lưu lượng, thời gian tiếp xúc và cách thay vật liệu.",
      unitTitle: "Đơn vị",
      unitCopy: "Thường mô tả bằng mesh, mm hoặc micromet tùy dạng sản phẩm.",
      fitTitle: "Cần cân nhắc",
      fit1: "Lưu lượng dòng chảy",
      fit2: "Tổn thất áp suất",
      fit3: "Thời gian tiếp xúc",
    },
    en: {
      pageTitle: "Activated Carbon Particle Size | THT Activated Carbon",
      metaDescription:
        "Activated carbon particle size affects flow rate, pressure drop, contact time, and how a filtration system is operated.",
      heroEyebrow: "Technical specification",
      heroTitle: "Activated carbon particle size",
      heroLead:
        "Particle size determines how activated carbon contacts water, air, or liquid streams. Finer particles may adsorb faster but can clog more easily; larger particles flow better but need enough contact time.",
      backSpecs: "Back to specs",
      relatedArticle: "View Activation Method",
      section1Title: "Why particle size matters",
      section1Copy1:
        "Activated carbon can be supplied as granular carbon, powder, pellets, or other specialized forms. Each form changes how the material behaves in filter columns, mixing tanks, cartridges, or gas treatment systems.",
      section1Copy2:
        "Smaller particles often provide faster contact but can increase pressure drop. Larger particles support steadier flow in fixed beds, but the system must allow enough contact time.",
      section2Title: "Choose by operating system",
      section2Copy:
        "Particle size should not be selected from a single attractive number. It needs to balance flow rate, target quality, equipment type, backwashing ability, and replacement cost.",
      bullet1: "PAC powder is often suitable for mixing, batch treatment, or dosing into a stream before separation by filtration.",
      bullet2: "GAC granules are often suitable for fixed-bed columns, cartridges, or continuous treatment systems.",
      bullet3: "Pellets are commonly used in gas treatment because they support steadier airflow with less dust.",
      section3Title: "Common forms and sizes",
      section3Copy:
        "These ranges are starting references. The final size should follow system design and outlet quality requirements.",
      range1Text: "Very fine powder, suitable for rapid treatment or mixing followed by filtration.",
      range2Text: "Granular material in the millimeter range, common in water or air filter beds.",
      range3Text: "8x30, 12x40, and 20x50 are common water-treatment sizes depending on flow and scale.",
      range4Text: "2-4 mm pellets are often used for gas treatment or systems needing stable flow.",
      sidebarLabel: "Particle size summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "Smaller is not automatically better. The right size matches flow rate, contact time, and replacement method.",
      unitTitle: "Units",
      unitCopy: "Often described by mesh, millimeters, or micrometers depending on product form.",
      fitTitle: "Consider",
      fit1: "Flow rate",
      fit2: "Pressure drop",
      fit3: "Contact time",
    },
  },
  activation: {
    vi: {
      pageTitle: "Công nghệ hoạt hóa than hoạt tính | Than Hoạt Tính THT",
      metaDescription:
        "Công nghệ hoạt hóa bằng hơi nước hoặc hóa học tạo hệ mao quản, diện tích bề mặt và đặc tính hấp phụ khác nhau cho than hoạt tính.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Công nghệ hoạt hóa",
      heroLead:
        "Hoạt hóa là bước biến vật liệu carbon thành than hoạt tính có hệ mao quản phát triển. Cách hoạt hóa ảnh hưởng trực tiếp đến diện tích bề mặt, phân bố lỗ rỗng và ứng dụng phù hợp.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Nguồn nguyên liệu",
      section1Title: "Hoạt hóa tạo ra điều gì?",
      section1Copy1:
        "Sau khi nguyên liệu carbon được carbon hóa, quá trình hoạt hóa mở rộng và phát triển lỗ rỗng bên trong vật liệu. Đây là lý do than hoạt tính có khả năng hấp phụ mạnh hơn than thông thường.",
      section1Copy2:
        "Hai hướng phổ biến là hoạt hóa vật lý bằng khí như hơi nước hoặc CO2, và hoạt hóa hóa học bằng tác nhân như axit phosphoric hoặc các chất hoạt hóa khác.",
      section2Title: "Khác nhau giữa hơi nước và hóa học",
      section2Copy:
        "Hoạt hóa hơi nước thường đi qua bước carbon hóa rồi dùng nhiệt cao và hơi nước để oxy hóa có kiểm soát cấu trúc carbon. Hoạt hóa hóa học thường dùng tác nhân hóa học để khử nước, phân hủy hoặc định hình cấu trúc lỗ rỗng trước và trong khi gia nhiệt.",
      bullet1: "Hoạt hóa hơi nước phù hợp với nhiều nguồn nguyên liệu và thường tạo cấu trúc bền cho lọc nước, khí hoặc công nghiệp.",
      bullet2: "Hoạt hóa hóa học có thể tạo diện tích bề mặt và phân bố mao quản khác biệt, nhưng cần kiểm soát rửa và thu hồi hóa chất.",
      bullet3: "Không có phương pháp tốt nhất cho mọi trường hợp; cần chọn theo chất cần xử lý, tiêu chuẩn sạch và chi phí vận hành.",
      section3Title: "Mức nhiệt tham khảo",
      section3Copy:
        "Nhiệt độ và thời gian lưu chỉ là một phần của công thức. Chất lượng cuối cùng còn phụ thuộc nguyên liệu, thiết bị, rửa, sấy và sàng phân cỡ.",
      range1Text: "Carbon hóa ban đầu để tạo vật liệu carbon giàu carbon trước khi hoạt hóa.",
      range2Text: "Hoạt hóa hơi nước thường dùng nhiệt cao để phát triển mao quản.",
      range3Text: "Hoạt hóa hóa học thường ở nhiệt độ thấp hơn nhưng cần xử lý hóa chất sau đó.",
      sidebarLabel: "Tóm tắt công nghệ hoạt hóa",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "Cùng một nguyên liệu nhưng công nghệ hoạt hóa khác nhau có thể tạo ra cấu trúc mao quản và hiệu quả hấp phụ khác nhau.",
      unitTitle: "Theo dõi",
      unitCopy: "Nhiệt độ, thời gian lưu, tác nhân hoạt hóa, rửa và độ tro.",
      fitTitle: "Phù hợp để chọn",
      fit1: "Lọc nước",
      fit2: "Xử lý khí",
      fit3: "Khử màu hoặc tinh lọc",
    },
    en: {
      pageTitle: "Activated Carbon Activation Method | THT Activated Carbon",
      metaDescription:
        "Steam and chemical activation create different pore structures, surface areas, and adsorption characteristics in activated carbon.",
      heroEyebrow: "Technical specification",
      heroTitle: "Activation method",
      heroLead:
        "Activation turns carbon-rich material into activated carbon with a developed pore network. The method affects surface area, pore distribution, and suitable applications.",
      backSpecs: "Back to specs",
      relatedArticle: "View Raw Material Source",
      section1Title: "What activation creates",
      section1Copy1:
        "After a carbon-rich feedstock is carbonized, activation opens and develops pores inside the material. This is why activated carbon adsorbs much more strongly than ordinary charcoal.",
      section1Copy2:
        "Two common routes are physical activation with gases such as steam or CO2, and chemical activation using agents such as phosphoric acid or other activating chemicals.",
      section2Title: "Steam versus chemical activation",
      section2Copy:
        "Steam activation usually involves carbonization followed by high-temperature controlled oxidation with steam. Chemical activation uses chemical agents to dehydrate, decompose, or shape the pore structure before and during heating.",
      bullet1: "Steam activation works with many feedstocks and often creates durable carbon for water, air, or industrial use.",
      bullet2: "Chemical activation can create different surface area and pore distributions, but washing and chemical recovery must be controlled.",
      bullet3: "There is no single best method for every case; selection depends on target contaminant, purity requirements, and operating cost.",
      section3Title: "Reference temperature ranges",
      section3Copy:
        "Temperature and residence time are only part of the formula. Final quality also depends on feedstock, equipment, washing, drying, and sizing.",
      range1Text: "Initial carbonization creates a carbon-rich char before activation.",
      range2Text: "Steam activation often uses high temperature to develop pores.",
      range3Text: "Chemical activation often runs at lower temperatures but requires chemical after-treatment.",
      sidebarLabel: "Activation method summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "The same raw material can perform differently when activated by a different method.",
      unitTitle: "Track",
      unitCopy: "Temperature, residence time, activating agent, washing, and ash content.",
      fitTitle: "Useful for choosing",
      fit1: "Water filtration",
      fit2: "Gas treatment",
      fit3: "Decolorization or purification",
    },
  },
  material: {
    vi: {
      pageTitle: "Nguồn nguyên liệu than hoạt tính | Than Hoạt Tính THT",
      metaDescription:
        "Nguồn nguyên liệu như gáo dừa, gỗ, tre hoặc than đá ảnh hưởng đến độ cứng, độ tro, cấu trúc mao quản và ứng dụng của than hoạt tính.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Nguồn nguyên liệu",
      heroLead:
        "Than hoạt tính có thể sản xuất từ nhiều nguồn giàu carbon. Nguồn nguyên liệu ban đầu ảnh hưởng đến độ cứng, độ tro, phân bố mao quản và hiệu quả trong từng ứng dụng.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Ứng dụng phù hợp",
      section1Title: "Nguyên liệu ảnh hưởng thế nào?",
      section1Copy1:
        "Các nguồn phổ biến gồm gáo dừa, gỗ, tre, than đá, peat, lignite và nhiều vật liệu giàu carbon khác. Mỗi nguồn tạo nền cấu trúc khác nhau trước khi hoạt hóa.",
      section1Copy2:
        "Ví dụ, gáo dừa và than bitum thường tạo than cứng, đặc và nhiều vi mao quản hơn; gỗ và một số than cấp thấp có xu hướng tạo nhiều trung mao quản và đại mao quản hơn.",
      section2Title: "Không chỉ là tên nguyên liệu",
      section2Copy:
        "Nguồn nguyên liệu là điểm bắt đầu, nhưng chưa đủ để kết luận chất lượng. Cần xem thêm công nghệ hoạt hóa, BET, chỉ số Iodine, độ tro, độ ẩm, kích thước hạt và kiểm soát sản xuất.",
      bullet1: "Gáo dừa thường được chọn khi cần độ cứng, ít bụi và cấu trúc vi mao quản tốt.",
      bullet2: "Gỗ hoặc tre có thể phù hợp với nhu cầu khử màu, xử lý phân tử lớn hơn hoặc ứng dụng sinh học.",
      bullet3: "Than đá có nhiều dòng khác nhau, có thể phù hợp cho xử lý nước, khí và một số chất ô nhiễm đặc thù.",
      section3Title: "Nhóm nguyên liệu tham khảo",
      section3Copy:
        "Các nhóm dưới đây giúp định hướng khi trao đổi với nhà cung cấp. Thông số thử nghiệm thực tế vẫn là phần quan trọng nhất.",
      range1Text: "Cứng, bền, thường giàu vi mao quản, hay dùng cho lọc nước và khí.",
      range2Text: "Có thể tạo nhiều trung mao quản hơn, phù hợp khử màu hoặc xử lý phân tử lớn hơn.",
      range3Text: "Nguồn tái sinh nhanh, cần kiểm tra độ tro, độ bền và mục tiêu ứng dụng.",
      range4Text: "Có nhiều cấp chất lượng, cần xem loại than nền và thông số hấp phụ cụ thể.",
      sidebarLabel: "Tóm tắt nguồn nguyên liệu",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "Tên nguyên liệu giúp định hướng, nhưng chất lượng thật nằm ở thông số kỹ thuật và kiểm soát sản xuất.",
      unitTitle: "Cần xem",
      unitCopy: "Độ tro, độ ẩm, độ cứng, phân bố mao quản và hồ sơ chất lượng.",
      fitTitle: "Nguồn phổ biến",
      fit1: "Gáo dừa",
      fit2: "Gỗ hoặc tre",
      fit3: "Than đá",
    },
    en: {
      pageTitle: "Activated Carbon Raw Material Source | THT Activated Carbon",
      metaDescription:
        "Raw materials such as coconut shell, wood, bamboo, or coal affect activated carbon hardness, ash content, pore structure, and applications.",
      heroEyebrow: "Technical specification",
      heroTitle: "Raw material source",
      heroLead:
        "Activated carbon can be made from many carbon-rich feedstocks. The starting material affects hardness, ash content, pore distribution, and performance in each application.",
      backSpecs: "Back to specs",
      relatedArticle: "View Application Fit",
      section1Title: "How feedstock affects carbon",
      section1Copy1:
        "Common sources include coconut shell, wood, bamboo, coal, peat, lignite, and other carbon-rich materials. Each source creates a different structural base before activation.",
      section1Copy2:
        "For example, coconut shell and bituminous coal often produce harder, denser carbons with more microporous structures; wood and some lower-rank coals tend to create more mesopores and macropores.",
      section2Title: "More than a material name",
      section2Copy:
        "Raw material is only the starting point. Quality also depends on activation method, BET, Iodine Number, ash content, moisture, particle size, and process control.",
      bullet1: "Coconut shell is often selected when hardness, low dust, and microporosity are important.",
      bullet2: "Wood or bamboo may fit decolorization, larger molecule adsorption, or bio-based applications.",
      bullet3: "Coal-based carbons vary widely and can fit water, air, and some specific contaminant applications.",
      section3Title: "Reference feedstock groups",
      section3Copy:
        "These groups help guide supplier discussions. Actual test data remains the most important part.",
      range1Text: "Hard, durable, often microporous, commonly used in water and air filtration.",
      range2Text: "Can provide more mesoporosity, useful for decolorization or larger molecules.",
      range3Text: "Fast-renewing source; ash content, durability, and application fit should be checked.",
      range4Text: "Many quality grades; review base coal type and adsorption specifications.",
      sidebarLabel: "Raw material summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "The material name helps orient selection, but real quality comes from specifications and process control.",
      unitTitle: "Check",
      unitCopy: "Ash, moisture, hardness, pore distribution, and quality records.",
      fitTitle: "Common sources",
      fit1: "Coconut shell",
      fit2: "Wood or bamboo",
      fit3: "Coal",
    },
  },
  fit: {
    vi: {
      pageTitle: "Chọn than hoạt tính theo ứng dụng | Than Hoạt Tính THT",
      metaDescription:
        "Chọn than hoạt tính theo mục tiêu xử lý như lọc nước, khử mùi, xử lý khí, khử màu, công nghiệp, nông nghiệp hoặc ao nuôi.",
      heroEyebrow: "Thông số kỹ thuật",
      heroTitle: "Ứng dụng phù hợp",
      heroLead:
        "Than hoạt tính nên được chọn theo bài toán xử lý cụ thể, không chỉ theo giá hoặc một thông số đơn lẻ. Mục tiêu khác nhau cần dạng than, kích thước hạt và cấu trúc mao quản khác nhau.",
      backSpecs: "Quay lại thông số",
      relatedArticle: "Xem Diện tích bề mặt BET",
      section1Title: "Bắt đầu từ chất cần xử lý",
      section1Copy1:
        "Than hoạt tính thường được dùng để hấp phụ chất hữu cơ, mùi, màu, một số hóa chất trong nước hoặc khí. Trong nhiều hệ thống, nó đóng vai trò là bước lọc, đánh bóng hoặc bảo vệ công đoạn sau.",
      section1Copy2:
        "Hiệu quả phụ thuộc vào loại chất cần loại bỏ, nồng độ đầu vào, pH, nhiệt độ, thời gian tiếp xúc, lưu lượng và cách bố trí cột lọc hoặc bồn xử lý.",
      section2Title: "Chọn theo môi trường sử dụng",
      section2Copy:
        "Nước uống, nước thải, khí thải, thực phẩm, dược phẩm, ao nuôi hoặc cải tạo môi trường đều có yêu cầu khác nhau. Vì vậy nên xác định mục tiêu đầu ra trước khi chọn vật liệu.",
      bullet1: "Lọc nước thường cần cân bằng giữa kích thước hạt, thời gian tiếp xúc, độ sạch và khả năng rửa/thay vật liệu.",
      bullet2: "Xử lý khí thường chú ý đến độ bền hạt, tổn thất áp suất, độ ẩm và loại hơi/khí cần hấp phụ.",
      bullet3: "Khử màu hoặc tinh lọc chất lỏng thường cần xem khả năng hấp phụ phân tử lớn, độ mịn và khả năng tách lọc sau xử lý.",
      section3Title: "Nhóm ứng dụng thường gặp",
      section3Copy:
        "Các nhóm dưới đây giúp chọn hướng ban đầu. Với hệ lớn hoặc yêu cầu nghiêm ngặt, nên thử mẫu hoặc thiết kế dựa trên dữ liệu thực tế.",
      range1Text: "Giảm mùi, màu, clo dư, hợp chất hữu cơ và bước đánh bóng chất lượng nước.",
      range2Text: "Hấp phụ hơi dung môi, mùi, VOC hoặc một số khí ô nhiễm trong hệ phù hợp.",
      range3Text: "Khử màu, khử mùi, tinh lọc nguyên liệu hoặc hỗ trợ quy trình sản xuất sạch hơn.",
      range4Text: "Hỗ trợ xử lý nước ao, nước tưới hoặc cải thiện môi trường khi dùng đúng cách.",
      sidebarLabel: "Tóm tắt ứng dụng phù hợp",
      rememberTitle: "Điểm cần nhớ",
      rememberCopy:
        "Một loại than hoạt tính không tối ưu cho mọi bài toán. Hãy chọn theo chất cần xử lý và điều kiện vận hành.",
      unitTitle: "Cần hỏi",
      unitCopy: "Xử lý chất gì, lưu lượng bao nhiêu, đầu ra mong muốn và hệ thống đang dùng là gì.",
      fitTitle: "Mục tiêu phổ biến",
      fit1: "Lọc nước",
      fit2: "Xử lý khí",
      fit3: "Khử màu, khử mùi",
    },
    en: {
      pageTitle: "Choosing Activated Carbon by Application | THT Activated Carbon",
      metaDescription:
        "Choose activated carbon by treatment goal: water filtration, odor removal, gas treatment, decolorization, industry, agriculture, or aquaculture.",
      heroEyebrow: "Technical specification",
      heroTitle: "Application fit",
      heroLead:
        "Activated carbon should be selected by the actual treatment challenge, not only by price or a single specification. Different goals need different forms, particle sizes, and pore structures.",
      backSpecs: "Back to specs",
      relatedArticle: "View BET Surface Area",
      section1Title: "Start with the target contaminant",
      section1Copy1:
        "Activated carbon is commonly used to adsorb organics, odor, color, and certain chemicals from water or air. In many systems, it serves as filtration, polishing, or protection for later treatment steps.",
      section1Copy2:
        "Performance depends on contaminant type, inlet concentration, pH, temperature, contact time, flow rate, and how the filter column or treatment tank is arranged.",
      section2Title: "Choose by operating environment",
      section2Copy:
        "Drinking water, wastewater, exhaust air, food, pharmaceuticals, aquaculture, and environmental improvement all have different requirements. Define the target outlet quality before choosing carbon.",
      bullet1: "Water filtration balances particle size, contact time, cleanliness target, and the ability to backwash or replace media.",
      bullet2: "Gas treatment often focuses on particle strength, pressure drop, moisture, and the vapor or gas being adsorbed.",
      bullet3: "Decolorization or liquid purification often requires larger-molecule adsorption, suitable fineness, and separation after treatment.",
      section3Title: "Common application groups",
      section3Copy:
        "These groups help choose an initial direction. For larger or stricter systems, sample testing or design based on real data is recommended.",
      range1Text: "Reduces odor, color, residual chlorine, organic compounds, and supports water polishing.",
      range2Text: "Adsorbs solvent vapor, odor, VOCs, or some polluted gases in suitable systems.",
      range3Text: "Supports decolorization, deodorization, raw material purification, or cleaner production.",
      range4Text: "Can support pond water, irrigation water, or environmental improvement when used correctly.",
      sidebarLabel: "Application fit summary",
      rememberTitle: "Key takeaway",
      rememberCopy:
        "One activated carbon grade is not optimal for every problem. Choose by target contaminant and operating conditions.",
      unitTitle: "Ask first",
      unitCopy: "What is being treated, what flow rate is needed, what outlet quality is required, and what system is already installed.",
      fitTitle: "Common goals",
      fit1: "Water filtration",
      fit2: "Air treatment",
      fit3: "Color and odor removal",
    },
  },
};

const articleLanguages = ["vi", "en"];
let articleLanguage = localStorage.getItem("tht-language") || "vi";

if (!articleLanguages.includes(articleLanguage)) {
  articleLanguage = "vi";
}

function translateArticle(language) {
  const dictionary = {
    ...commonArticleTranslations[language],
    ...articleTranslations[articleType][language],
  };

  document.documentElement.lang = language;
  document.title = dictionary.pageTitle;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", dictionary.metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  articleButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

articleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextLanguage = button.dataset.lang;
    if (!articleLanguages.includes(nextLanguage)) {
      return;
    }

    articleLanguage = nextLanguage;
    localStorage.setItem("tht-language", articleLanguage);
    translateArticle(articleLanguage);
  });
});

if (articleType && articleTranslations[articleType]) {
  translateArticle(articleLanguage);
}

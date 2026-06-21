const languageButtons = document.querySelectorAll("[data-lang]");

const translations = {
  vi: {
    pageTitle: "Than Hoạt Tính THT | Lọc sạch - Bảo vệ - Tái tạo cuộc sống xanh",
    metaDescription:
      "Than Hoạt Tính THT - giải pháp lọc nước, khử mùi, cải tạo đất, xử lý nước thải và lọc khí cho đời sống, nông nghiệp, công nghiệp.",
    navLabel: "Điều hướng chính",
    languageLabel: "Chọn ngôn ngữ",
    navWhatIs: "Than hoạt tính là gì?",
    navApplications: "Ứng dụng",
    navBenefits: "Lợi ích",
    navCompare: "So sánh",
    navSpecs: "Thông số",
    navContact: "Liên hệ",
    headerCta: "Tư vấn ngay",
    heroAlt: "Than hoạt tính, nước sạch và mầm xanh",
    heroEyebrow: "Giải pháp than hoạt tính đa ngành",
    heroTitle: "Than Hoạt Tính THT",
    heroSubtitle: "Lọc sạch - Bảo vệ - Tái tạo cuộc sống xanh",
    heroCopy:
      "Vật liệu lọc từ nguyên liệu tự nhiên, hoạt hóa ở nhiệt độ cao để tạo cấu trúc xốp giúp hấp phụ độc tố, kim loại nặng, mùi, màu và các chất gây ô nhiễm.",
    heroCta: "Nhận tư vấn loại than phù hợp",
    metricsLabel: "Điểm mạnh của THT",
    metricApplications: "Nhóm ứng dụng chính",
    metricSupport: "Hỗ trợ nhu cầu lọc, khử mùi, xử lý môi trường",
    metricNationwide: "Toàn quốc",
    metricSupply: "Cung cấp cho dân dụng, nông nghiệp và công nghiệp",
    introEyebrow: "THT là gì?",
    introTitle: "Không chỉ là vật liệu lọc, mà là giải pháp làm sạch toàn diện.",
    introCopy:
      "Than hoạt tính THT được sản xuất từ nguyên liệu tự nhiên qua quá trình hoạt hóa ở nhiệt độ cao, tạo hệ mao quản xốp có khả năng hấp phụ mạnh.",
    introPoint1: "Hấp phụ độc tố, kim loại nặng và chất hữu cơ.",
    introPoint2: "Khử mùi, khử màu, cải thiện môi trường nước và không khí.",
    introPoint3: "Hỗ trợ cải thiện chất lượng đất trong canh tác.",
    introPoint4: "Ứng dụng linh hoạt trong đời sống, nông nghiệp và công nghiệp.",
    knowledgeEyebrow: "Kiến thức cơ bản",
    knowledgeTitle: "Than hoạt tính hoạt động nhờ hệ mao quản siêu nhỏ.",
    knowledgeCopy:
      "Sau quá trình hoạt hóa, vật liệu carbon hình thành mạng lưới lỗ rỗng phát triển, tạo diện tích bề mặt lớn để hấp phụ mùi, màu, hợp chất hữu cơ và nhiều tạp chất.",
    definitionTitle: "Than hoạt tính là gì?",
    definitionCopy1:
      "Than hoạt tính (Activated Carbon) là một dạng vật liệu carbon được xử lý bằng quá trình hoạt hóa nhằm tạo ra hệ thống lỗ rỗng phát triển bên trong vật liệu.",
    definitionCopy2:
      "Nhờ diện tích bề mặt rất lớn và cấu trúc mao quản đặc biệt, than hoạt tính có khả năng hấp phụ mạnh đối với nhiều chất trong nước, không khí và các dung dịch công nghiệp.",
    definitionCopy3:
      "Ngày nay, than hoạt tính được sử dụng rộng rãi trong xử lý nước, thực phẩm, dược phẩm, công nghiệp và nhiều ứng dụng liên quan đến chất lượng môi trường.",
    knowledgePoreTitle: "Cấu trúc mao quản",
    knowledgePoreCopy:
      "Bên trong mỗi hạt than là hệ lỗ rỗng liên kết với nhau, giúp tăng diện tích tiếp xúc trên mỗi gam vật liệu.",
    knowledgeAdsorbTitle: "Nguyên lý hấp phụ",
    knowledgeAdsorbCopy:
      "Các chất gây mùi, gây màu và hợp chất hữu cơ được giữ lại trên bề mặt mao quản thay vì chỉ bị lọc cơ học.",
    knowledgeMaterialTitle: "Nguyên liệu sản xuất",
    knowledgeMaterial1: "Gáo dừa",
    knowledgeMaterial2: "Tre",
    knowledgeMaterial3: "Gỗ",
    knowledgeMaterial4: "Than đá",
    knowledgeActivationTitle: "Công nghệ hoạt hóa",
    knowledgeSteam: "Hoạt hóa bằng hơi nước ở nhiệt độ cao để phát triển hệ mao quản.",
    knowledgeChemical: "Hoạt hóa bằng tác nhân hóa học để tạo cấu trúc lỗ rỗng theo mục tiêu ứng dụng.",
    knowledgeNoteTitle: "Ghi chú chất lượng",
    knowledgeNoteCopy:
      "Với các ứng dụng liên quan đến nước uống, thực phẩm hoặc dược phẩm, nên ưu tiên vật liệu có nguồn gốc rõ ràng, hồ sơ chất lượng minh bạch và quy trình kiểm soát phù hợp.",
    appsEyebrow: "Ứng dụng thực tế",
    appsTitle: "Một vật liệu, nhiều bài toán làm sạch.",
    lifeTitle: "Đời sống",
    lifeCopy: "An toàn cho cuộc sống sạch, khỏe, tự nhiên trong gia đình và chăm sóc cá nhân.",
    lifePoint1: "Lọc nước sinh hoạt, giảm clo dư, mùi hôi và chất hữu cơ.",
    lifePoint2: "Khử mùi tủ lạnh, nhà vệ sinh, phòng kín và VOC từ nội thất.",
    lifePoint3: "Ứng dụng trong mặt nạ, sữa rửa mặt, sản phẩm làm sạch sâu.",
    agriTitle: "Nông nghiệp",
    agriCopy: "Giúp đất khỏe hơn, cây hấp thụ tốt hơn và môi trường nuôi trồng ổn định hơn.",
    agriPoint1: "Tăng độ tơi xốp, giữ nước và giữ dinh dưỡng lâu hơn.",
    agriPoint2: "Hạn chế thất thoát phân bón, giảm chi phí canh tác.",
    agriPoint3: "Lọc nước ao nuôi, giảm khí độc NH3, H2S cho tôm cá.",
    industryTitle: "Công nghiệp",
    industryCopy: "Hỗ trợ doanh nghiệp vừa sản xuất hiệu quả, vừa kiểm soát tác động môi trường.",
    industryPoint1: "Xử lý nước thải, hấp phụ kim loại nặng và hóa chất độc hại.",
    industryPoint2: "Làm sạch dung môi, khử màu, tinh lọc nguyên liệu.",
    industryPoint3: "Lọc khí công nghiệp, giảm ô nhiễm và bảo vệ người lao động.",
    benefitsEyebrow: "Vì sao chọn THT?",
    benefitsTitle: "Hiệu quả ổn định cho nhu cầu sản xuất và thương mại.",
    benefit1Title: "Độ hấp phụ cao",
    benefit1Copy: "Cấu trúc xốp giúp tăng diện tích tiếp xúc và khả năng giữ chất ô nhiễm.",
    benefit2Title: "Nguyên liệu tự nhiên",
    benefit2Copy: "Phù hợp cho các nhu cầu làm sạch hướng tới an toàn và bền vững.",
    benefit3Title: "Ứng dụng đa ngành",
    benefit3Copy: "Từ gia đình, trang trại đến nhà máy, dễ chọn giải pháp theo mục tiêu.",
    benefit4Title: "Chi phí tối ưu",
    benefit4Copy: "Giúp cân bằng hiệu quả xử lý, tuổi thọ sử dụng và ngân sách vận hành.",
    compareEyebrow: "So sánh hiệu quả",
    compareTitle: "Than hoạt tính THT vượt trội ở các bài toán lọc và khử mùi.",
    tableCriteria: "Tiêu chí",
    tableRegular: "Than thường",
    tableTht: "Than hoạt tính THT",
    tableFilter: "Khả năng lọc",
    tableLow: "Thấp",
    tableHigh: "Cao",
    tableOdor: "Khử mùi",
    tableMedium: "Trung bình",
    tableStrong: "Rất mạnh",
    tableLifespan: "Tuổi thọ",
    tableShort: "Ngắn",
    tableLonger: "Dài hơn",
    tableApplications: "Ứng dụng",
    tableLimited: "Hạn chế",
    tableMultiIndustry: "Đa ngành",
    guideEyebrow: "Thông số & cách chọn",
    guideTitle: "Chọn than hoạt tính theo mục tiêu xử lý, không chỉ theo giá.",
    guideCopy:
      "Các chỉ tiêu kỹ thuật giúp đánh giá vật liệu phù hợp hơn cho lọc nước, khử mùi, xử lý khí, cải tạo môi trường hoặc ứng dụng sản xuất.",
    guideBetTitle: "Diện tích bề mặt BET",
    guideBetAria: "Đọc thêm về diện tích bề mặt BET",
    guideBet: "Diện tích bề mặt riêng càng phù hợp thì khả năng tiếp xúc và hấp phụ càng ổn định cho đúng ứng dụng.",
    guideIodineTitle: "Chỉ số Iodine",
    guideIodineAria: "Đọc thêm về chỉ số Iodine",
    guideIodine: "Chỉ số tham khảo khả năng hấp phụ phân tử nhỏ, thường dùng khi đánh giá than cho xử lý nước và công nghiệp.",
    guideParticleTitle: "Kích thước hạt",
    guideParticleAria: "Đọc thêm về kích thước hạt",
    guideParticle: "Hạt lớn, hạt nhỏ hoặc dạng bột ảnh hưởng đến lưu lượng, thời gian tiếp xúc và cách vận hành hệ thống.",
    guideActivationTitle: "Công nghệ hoạt hóa",
    guideActivationAria: "Đọc thêm về công nghệ hoạt hóa",
    guideActivation: "Hoạt hóa hơi nước hoặc hoạt hóa hóa học tạo cấu trúc mao quản khác nhau, cần chọn theo yêu cầu chất lượng.",
    guideMaterialTitle: "Nguồn nguyên liệu",
    guideMaterialAria: "Đọc thêm về nguồn nguyên liệu",
    guideMaterial: "Gáo dừa, tre, gỗ hoặc than đá có đặc tính khác nhau về độ cứng, độ tro, mao quản và phạm vi ứng dụng.",
    guideFitTitle: "Ứng dụng phù hợp",
    guideFitAria: "Đọc thêm về ứng dụng phù hợp",
    guideFit: "Nên chọn theo mục tiêu thực tế: giảm mùi, khử màu, hấp phụ hữu cơ, xử lý khí, ao nuôi hoặc cải tạo đất.",
    limitEyebrow: "Lưu ý kỹ thuật",
    limitTitle: "Than hoạt tính không thay thế mọi công nghệ xử lý.",
    limitPoint1: "Không làm mềm nước cứng như hệ trao đổi ion.",
    limitPoint2: "Không thay thế màng RO hoặc hệ xử lý TDS cao.",
    limitPoint3: "Không phải thiết bị khử trùng chuyên dụng.",
    limitPoint4: "Hiệu quả phụ thuộc vào loại than, thời gian tiếp xúc và thiết kế hệ thống.",
    futureEyebrow: "Hướng tới tương lai xanh",
    futureTitle: "Làm sạch hôm nay, bảo vệ ngày mai.",
    futurePoint1: "Giảm ô nhiễm môi trường bằng vật liệu hấp phụ hiệu quả.",
    futurePoint2: "Hỗ trợ nông nghiệp bền vững và sản xuất sạch hơn.",
    futurePoint3: "Tối ưu xử lý nước, khí, mùi và màu cho nhiều quy mô sử dụng.",
    footerBrand: "Than Hoạt Tính THT",
    footerTagline: "Vật liệu Bio-Carbon tiên tiến cho một tương lai xanh.",
    footerContactTitle: "Liên hệ",
    footerHotlineLabel: "Hotline:",
    footerEmailLabel: "Email:",
    footerWebsiteLabel: "Website:",
  },
  en: {
    pageTitle: "THT Activated Carbon | Purify - Protect - Regenerate Green Living",
    metaDescription:
      "THT Activated Carbon provides water filtration, odor removal, soil improvement, wastewater treatment, and air filtration solutions for home, agriculture, and industry.",
    navLabel: "Main navigation",
    languageLabel: "Choose language",
    navWhatIs: "What is activated carbon?",
    navApplications: "Applications",
    navBenefits: "Benefits",
    navCompare: "Comparison",
    navSpecs: "Specs",
    navContact: "Contact",
    headerCta: "Get Advice",
    heroAlt: "Activated carbon, clean water, and green seedlings",
    heroEyebrow: "Multi-industry activated carbon solution",
    heroTitle: "THT Activated Carbon",
    heroSubtitle: "Purify - Protect - Regenerate Green Living",
    heroCopy:
      "A natural filtration material activated at high temperature to create a porous structure that adsorbs toxins, heavy metals, odors, colors, and environmental pollutants.",
    heroCta: "Get the right carbon recommendation",
    metricsLabel: "THT strengths",
    metricApplications: "Core application groups",
    metricSupport: "Supports filtration, odor removal, and environmental treatment needs",
    metricNationwide: "Nationwide",
    metricSupply: "Supplying residential, agricultural, and industrial use",
    introEyebrow: "What is THT?",
    introTitle: "More than a filter material, it is a complete purification solution.",
    introCopy:
      "THT activated carbon is made from natural raw materials through high-temperature activation, creating a porous network with strong adsorption capability.",
    introPoint1: "Adsorbs toxins, heavy metals, and organic compounds.",
    introPoint2: "Removes odors and colors while improving water and air quality.",
    introPoint3: "Helps improve soil quality in cultivation.",
    introPoint4: "Flexible applications across home, agriculture, and industry.",
    knowledgeEyebrow: "Core knowledge",
    knowledgeTitle: "Activated carbon works through a network of tiny pores.",
    knowledgeCopy:
      "After activation, carbon material develops a porous network with large surface area for adsorbing odors, colors, organic compounds, and many impurities.",
    definitionTitle: "What is activated carbon?",
    definitionCopy1:
      "Activated carbon is a form of carbon material processed through activation to create a developed pore system inside the material.",
    definitionCopy2:
      "Thanks to its very large surface area and special pore structure, activated carbon can strongly adsorb many substances in water, air, and industrial solutions.",
    definitionCopy3:
      "Today, activated carbon is widely used in water treatment, food, pharmaceuticals, industry, and many applications related to environmental quality.",
    knowledgePoreTitle: "Pore structure",
    knowledgePoreCopy:
      "Inside each carbon granule, connected pores increase contact area per gram of material.",
    knowledgeAdsorbTitle: "Adsorption principle",
    knowledgeAdsorbCopy:
      "Odor, color, and organic compounds are retained on pore surfaces rather than only being mechanically filtered.",
    knowledgeMaterialTitle: "Raw materials",
    knowledgeMaterial1: "Coconut shell",
    knowledgeMaterial2: "Bamboo",
    knowledgeMaterial3: "Wood",
    knowledgeMaterial4: "Coal",
    knowledgeActivationTitle: "Activation methods",
    knowledgeSteam: "High-temperature steam activation develops the pore network.",
    knowledgeChemical: "Chemical activation forms a pore structure targeted to specific applications.",
    knowledgeNoteTitle: "Quality note",
    knowledgeNoteCopy:
      "For drinking water, food, or pharmaceutical applications, prioritize materials with clear origin, transparent quality records, and suitable process control.",
    appsEyebrow: "Practical applications",
    appsTitle: "One material, many purification challenges.",
    lifeTitle: "Daily life",
    lifeCopy: "A safe choice for cleaner, healthier, more natural living and personal care.",
    lifePoint1: "Filters household water, reducing residual chlorine, odors, and organic matter.",
    lifePoint2: "Deodorizes refrigerators, bathrooms, enclosed rooms, and VOCs from interiors.",
    lifePoint3: "Used in masks, facial cleansers, and deep-cleansing personal care products.",
    agriTitle: "Agriculture",
    agriCopy: "Helps soil stay healthier, plants absorb nutrients better, and aquaculture environments remain stable.",
    agriPoint1: "Improves soil aeration while retaining water and nutrients longer.",
    agriPoint2: "Reduces fertilizer loss and helps lower farming costs.",
    agriPoint3: "Filters pond water and reduces toxic NH3 and H2S for shrimp and fish.",
    industryTitle: "Industry",
    industryCopy: "Helps businesses produce efficiently while controlling environmental impact.",
    industryPoint1: "Treats wastewater by adsorbing heavy metals and harmful chemicals.",
    industryPoint2: "Purifies solvents, removes color, and refines raw materials.",
    industryPoint3: "Filters industrial air, reduces pollution, and protects workers' health.",
    benefitsEyebrow: "Why choose THT?",
    benefitsTitle: "Stable performance for production and commercial needs.",
    benefit1Title: "High adsorption",
    benefit1Copy: "A porous structure increases contact area and pollutant retention.",
    benefit2Title: "Natural raw materials",
    benefit2Copy: "Suitable for purification needs focused on safety and sustainability.",
    benefit3Title: "Multi-industry use",
    benefit3Copy: "From homes and farms to factories, solutions can be matched to each goal.",
    benefit4Title: "Optimized cost",
    benefit4Copy: "Balances treatment performance, service life, and operating budget.",
    compareEyebrow: "Performance comparison",
    compareTitle: "THT activated carbon stands out in filtration and odor-removal use cases.",
    tableCriteria: "Criteria",
    tableRegular: "Regular charcoal",
    tableTht: "THT activated carbon",
    tableFilter: "Filtration capability",
    tableLow: "Low",
    tableHigh: "High",
    tableOdor: "Odor removal",
    tableMedium: "Medium",
    tableStrong: "Very strong",
    tableLifespan: "Service life",
    tableShort: "Short",
    tableLonger: "Longer",
    tableApplications: "Applications",
    tableLimited: "Limited",
    tableMultiIndustry: "Multi-industry",
    guideEyebrow: "Specs & selection",
    guideTitle: "Choose activated carbon by treatment goal, not price alone.",
    guideCopy:
      "Technical indicators help match the material to water filtration, odor removal, air treatment, environmental improvement, or production use.",
    guideBetTitle: "BET Surface Area",
    guideBetAria: "Read more about BET Surface Area",
    guideBet: "A suitable surface area supports stable contact and adsorption performance for the intended application.",
    guideIodineTitle: "Iodine Number",
    guideIodineAria: "Read more about Iodine Number",
    guideIodine: "A common reference for adsorption of smaller molecules, often used when evaluating carbon for water and industrial use.",
    guideParticleTitle: "Particle size",
    guideParticleAria: "Read more about particle size",
    guideParticle: "Granular size or powder form affects flow rate, contact time, and how the system is operated.",
    guideActivationTitle: "Activation method",
    guideActivationAria: "Read more about activation methods",
    guideActivation: "Steam activation and chemical activation create different pore structures, so selection should follow quality requirements.",
    guideMaterialTitle: "Raw material source",
    guideMaterialAria: "Read more about raw material source",
    guideMaterial: "Coconut shell, bamboo, wood, or coal can differ in hardness, ash content, pore structure, and use cases.",
    guideFitTitle: "Application fit",
    guideFitAria: "Read more about application fit",
    guideFit: "Select by real goal: odor reduction, decolorization, organic adsorption, air treatment, aquaculture, or soil improvement.",
    limitEyebrow: "Technical note",
    limitTitle: "Activated carbon does not replace every treatment technology.",
    limitPoint1: "It does not soften hard water like an ion-exchange system.",
    limitPoint2: "It does not replace RO membranes or high-TDS treatment systems.",
    limitPoint3: "It is not a dedicated disinfection device.",
    limitPoint4: "Performance depends on carbon type, contact time, and system design.",
    futureEyebrow: "Toward a greener future",
    futureTitle: "Purify today, protect tomorrow.",
    futurePoint1: "Reduce environmental pollution with effective adsorption materials.",
    futurePoint2: "Support sustainable agriculture and cleaner production.",
    futurePoint3: "Optimize water, air, odor, and color treatment across different scales.",
    footerBrand: "THT Activated Carbon",
    footerTagline: "Advanced Bio-Carbon Materials for a Green Future.",
    footerContactTitle: "Get in touch",
    footerHotlineLabel: "Corporate Hotline:",
    footerEmailLabel: "Email:",
    footerWebsiteLabel: "Website:",
  },
};

const supportedLanguages = Object.keys(translations);
let currentLanguage = localStorage.getItem("tht-language") || "vi";

if (!supportedLanguages.includes(currentLanguage)) {
  currentLanguage = "vi";
}

function translatePage(language) {
  const dictionary = translations[language];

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

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (dictionary[key]) {
      element.setAttribute("placeholder", dictionary[key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (dictionary[key]) {
      element.setAttribute("alt", dictionary[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextLanguage = button.dataset.lang;
    if (!supportedLanguages.includes(nextLanguage)) {
      return;
    }

    currentLanguage = nextLanguage;
    localStorage.setItem("tht-language", currentLanguage);
    translatePage(currentLanguage);
  });
});

translatePage(currentLanguage);

const revealSelectors = [
  ".section-heading",
  ".intro-grid > *",
  ".definition-panel",
  ".knowledge-card",
  ".quality-note",
  ".metric",
  ".application-card",
  ".benefit-item",
  ".table-wrap",
  ".guide-card",
  ".limit-panel",
  ".future-inner > div:first-child",
  ".future-points p",
  ".footer-brand",
  ".footer-column",
];

const revealElements = document.querySelectorAll(revealSelectors.join(","));

revealElements.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${(index % 5) * 70}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.16,
    },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

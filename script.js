// =========================================================
// DỮ LIỆU CHO MÁY GẮP BÓNG (HERO) & NGÔI LÀNG DỰ ÁN (PROJECTS)
// =========================================================
const CAPSULE_DATA = {
  about: {
    emoji: "🌸",
    tag: "Folder Hồ Sơ · Giới thiệu",
    heading: "Hi, I'm Ngọc Ánh! – TTS Truyền Thông",
    text: "Sinh viên năm 2 Digital Marketing (ĐH Ngoại Thương). Từng thực tập TTS Truyền thông tại Tiếng Trung Thầy Hưng và đang chuẩn bị start-up một cửa hàng bán đồ online.",
    href: "#about",
    linkLabel: "Đi tới mục About Me →",
    clawLeft: "22%",
  },
  skills: {
    emoji: "✨",
    tag: "Folder Kỹ Năng · Công cụ",
    heading: "Content, Thiết kế, AI & Google Workspace",
    text: "Viết content Facebook/Instagram, Content SEO, thiết kế Canva, biết sử dụng AI hỗ trợ thiết kế, CapCut cơ bản và Google Docs/Sheets/Forms.",
    href: "#skills",
    linkLabel: "Đi tới mục Skills →",
    clawLeft: "41%",
  },
  projects: {
    emoji: "🏡",
    tag: "Folder Dự Án · Ngôi Làng",
    heading: "Khám phá Ngôi Làng Dự Án",
    text: "5 ngôi nhà tương ứng với Dự án & bài tập trên lớp, Poster & AI, Tiếng Trung Thầy Hưng, Thực hành Content SEO và Start-up Online.",
    href: "#projects",
    linkLabel: "Đi tới Ngôi Làng Dự Án →",
    clawLeft: "59%",
  },
  contact: {
    emoji: "💌",
    tag: "Folder Liên Hệ · Hà Nội",
    heading: "Kết nối với Ngọc Ánh",
    text: "Email: lieungocanh2k6@gmail.com · SĐT: 0332989586 · Khu vực: Quận Đống Đa – Hà Nội.",
    href: "#contact",
    linkLabel: "Đi tới mục Contact →",
    clawLeft: "78%",
  },
};

const PROJECT_DETAILS = {
  study: {
    emoji: "🌸",
    tag: "Ngôi nhà 1 · Các dự án & bài tập trên lớp",
    title: "Các dự án và bài tập trên lớp (Digital Marketing)",
    desc: "Trong quá trình học tập ngành Digital Marketing, tôi đã có cơ hội tham gia nhiều dự án cá nhân và dự án nhóm thuộc các lĩnh vực nghiên cứu thị trường, truyền thông, xây dựng chiến lược Marketing và phát triển năng lực nghề nghiệp. Mỗi dự án là một cơ hội để vận dụng kiến thức vào tình huống thực tế, phát triển tư duy phân tích, khả năng sáng tạo và kỹ năng giải quyết vấn đề.",
    tech: ["Digital Marketing", "Marketing Research", "Service Marketing", "Personal Branding"],
    bearPos: { x: 150, y: 74 },
    thumbClass: "thumb-pink",
    thumbHtml: `
      <svg viewBox="0 0 320 180" role="img" aria-label="Minh họa các dự án và bài tập trên lớp ngành Digital Marketing">
        <rect width="320" height="180" rx="16" fill="currentColor" opacity="0.12" />
        <rect x="44" y="28" width="232" height="124" rx="14" fill="#fff9fb" stroke="#f0a6be" stroke-width="2" />
        <circle cx="68" cy="48" r="5" fill="#f08cae" />
        <circle cx="84" cy="48" r="5" fill="#f7d08a" />
        <circle cx="100" cy="48" r="5" fill="#a8e0c9" />
        <rect x="64" y="68" width="110" height="12" rx="6" fill="#f4b8cb" />
        <rect x="64" y="90" width="192" height="8" rx="4" fill="#e6d7ec" />
        <rect x="64" y="106" width="160" height="8" rx="4" fill="#e6d7ec" />
        <rect x="64" y="122" width="120" height="8" rx="4" fill="#e6d7ec" />
        <circle cx="236" cy="68" r="18" fill="#fde2eb" />
        <text x="236" y="74" text-anchor="middle" font-size="18">🌸</text>
      </svg>
    `,
    extraHtml: `
      <div class="study-projects-list">
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>01. Định hướng và phát triển nghề nghiệp</strong>
            <span class="study-course-badge">FDMAP 1 &amp; 2</span>
          </div>
          <p>Phân tích thị trường tuyển dụng, yêu cầu công việc, đánh giá năng lực cá nhân và xây dựng lộ trình phát triển nghề nghiệp.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>02. Nghiên cứu thị trường và hành vi khách hàng</strong>
            <span class="study-course-badge">Marketing Research</span>
          </div>
          <p>Thiết kế bảng hỏi, xây dựng phương pháp thu thập dữ liệu, phân tích hành vi và nhu cầu khách hàng.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>03. Xây dựng chiến dịch Digital Marketing</strong>
            <span class="study-course-badge">Digital Marketing</span>
          </div>
          <p>Phân tích thương hiệu, xác định khách hàng mục tiêu, phát triển ý tưởng và đề xuất kế hoạch truyền thông.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>04. Phân tích trải nghiệm khách hàng</strong>
            <span class="study-course-badge">Service Marketing</span>
          </div>
          <p>Phân tích tình huống doanh nghiệp, hành vi người tiêu dùng và các yếu tố ảnh hưởng đến trải nghiệm dịch vụ.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>05. Xây dựng thương hiệu cá nhân và Portfolio</strong>
            <span class="study-course-badge">Personal Branding Project</span>
          </div>
          <p>Xây dựng định vị cá nhân, phát triển concept sáng tạo, thiết kế giao diện và truyền tải câu chuyện nghề nghiệp thông qua portfolio.</p>
        </div>
      </div>
    `,
    items: [
      "01. Định hướng và phát triển nghề nghiệp (FDMAP 1 & 2): Phân tích thị trường tuyển dụng, yêu cầu công việc, đánh giá năng lực cá nhân và xây dựng lộ trình phát triển nghề nghiệp.",
      "02. Nghiên cứu thị trường và hành vi khách hàng (Marketing Research): Thiết kế bảng hỏi, xây dựng phương pháp thu thập dữ liệu, phân tích hành vi và nhu cầu khách hàng.",
      "03. Xây dựng chiến dịch Digital Marketing (Digital Marketing): Phân tích thương hiệu, xác định khách hàng mục tiêu, phát triển ý tưởng và đề xuất kế hoạch truyền thông.",
      "04. Phân tích trải nghiệm khách hàng (Service Marketing): Phân tích tình huống doanh nghiệp, hành vi người tiêu dùng và các yếu tố ảnh hưởng đến trải nghiệm dịch vụ.",
      "05. Xây dựng thương hiệu cá nhân và Portfolio (Personal Branding Project): Xây dựng định vị cá nhân, phát triển concept sáng tạo, thiết kế giao diện và truyền tải câu chuyện nghề nghiệp.",
    ],
  },
  poster: {
    emoji: "🎨",
    tag: "Ngôi nhà 2 · Poster Design, AI & Portfolio",
    title: "Poster Design, AI Application & Portfolio Cá Nhân",
    desc: "Kết hợp tư duy thẩm mỹ Canva trong thiết kế ấn phẩm truyền thông, ứng dụng AI tối ưu hiệu suất Marketing và xây dựng chính website portfolio này.",
    tech: ["Canva", "Poster Design", "AI Prompting", "Brand Visual", "Portfolio"],
    bearPos: { x: 226, y: 128 },
    thumbClass: "thumb-pink",
    thumbHtml: `
      <img
        src="assets/proj-poster-ai.jpg"
        alt="Minh họa thiết kế Poster Shop Online và Website Portfolio"
        class="proj-cover-img"
      />
    `,
    extraHtml: `
      <div class="study-projects-list">
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>01. Poster Design – Thiết kế ấn phẩm truyền thông</strong>
            <span class="study-course-badge">Canva &amp; Visual</span>
          </div>
          <p>• Có tư duy thẩm mỹ và khả năng lên ý tưởng hình ảnh.</p>
          <p>• Biết sử dụng Canva để thiết kế các ấn phẩm truyền thông cơ bản.</p>
          <p>• Có nhận thức về bố cục, màu sắc và sự nhất quán trong hình ảnh thương hiệu.</p>
          <p>• Đang phát triển kỹ năng thiết kế nội dung trực quan phục vụ hoạt động Marketing.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>02. AI Application – Ứng dụng AI trong Marketing</strong>
            <span class="study-course-badge">AI &amp; Prompt</span>
          </div>
          <p>• Biết ứng dụng các công cụ AI để tìm kiếm ý tưởng và hỗ trợ xây dựng nội dung.</p>
          <p>• Có khả năng xây dựng prompt phục vụ các nhiệm vụ học tập và sáng tạo.</p>
          <p>• Biết chọn lọc, kiểm tra và chỉnh sửa nội dung do AI tạo ra.</p>
          <p>• Chủ động tìm hiểu cách ứng dụng AI nhằm nâng cao hiệu suất công việc.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>03. Thiết kế Website Portfolio Cá Nhân</strong>
            <span class="study-course-badge">Chính trang web này!</span>
          </div>
          <p>Lên concept Ngôi làng dự án &amp; Máy gắp bóng, phối màu Light/Dark Mode và hoàn thiện giao diện với sự hỗ trợ của AI.</p>
        </div>
      </div>
    `,
    items: [
      "Poster Design: Có tư duy thẩm mỹ, lên ý tưởng hình ảnh, sử dụng Canva thiết kế ấn phẩm truyền thông cơ bản, chú trọng bố cục, màu sắc và nhất quán thương hiệu.",
      "AI Application: Ứng dụng AI tìm kiếm ý tưởng, xây dựng prompt cho học tập & sáng tạo, chọn lọc/chỉnh sửa nội dung AI nhằm nâng cao hiệu suất công việc.",
      "Website Portfolio Cá Nhân (chính trang web này): Lên concept Ngôi làng dự án & Máy gắp bóng pastel kết hợp AI.",
    ],
  },
  internship: {
    emoji: "💼",
    tag: "Ngôi nhà 3 · Thực tập thực tế",
    title: "Trung tâm Tiếng Trung Thầy Hưng",
    desc: "Overview: Vị trí Thực tập sinh (TTS) Truyền thông — trực tiếp tham gia sản xuất nội dung, nghiên cứu và vận hành kênh truyền thông của trung tâm.",
    tech: ["Content Facebook", "Thiết kế hình ảnh", "Nghiên cứu & Bắt trend", "Lên lịch đăng bài"],
    bearPos: { x: 416, y: 74 },
    thumbClass: "thumb-lavender",
    thumbHtml: `
      <div class="proj-logo-wrap">
        <img
          src="assets/logo-tieng-trung-thay-hung.png"
          alt="Logo Tiếng Trung Thầy Hưng"
          class="proj-brand-logo"
        />
      </div>
    `,
    extraHtml: `
      <p class="internship-tasks-title">Công việc đã thực hiện (TTS Truyền thông):</p>
      <div class="internship-tasks-pills">
        <span>Lên ý tưởng bài đăng</span>
        <span>Viết bài Facebook</span>
        <span>Thiết kế hình ảnh</span>
        <span>Tìm hiểu đối thủ</span>
        <span>Tìm hiểu khách hàng</span>
        <span>Bắt trend</span>
        <span>Lên lịch đăng bài</span>
        <span>Hỗ trợ truyền thông</span>
        <span>Theo dõi hiệu quả bài đăng</span>
      </div>

      <div class="contributions-box">
        <div class="contributions-header">
          <h4>My Contributions in Numbers</h4>
          <p>Minh họa cách trình bày – thay bằng số liệu thực tế của bạn.</p>
        </div>
        <div class="contributions-grid">
          <div class="contrib-item">
            <span class="contrib-num">3</span>
            <span class="contrib-label">Months</span>
            <span class="contrib-sub">Hands-on experience</span>
          </div>
          <div class="contrib-item">
            <span class="contrib-num">20+</span>
            <span class="contrib-label">Social Posts</span>
            <span class="contrib-sub">Content created</span>
          </div>
          <div class="contrib-item">
            <span class="contrib-num">10+</span>
            <span class="contrib-label">Visual Assets</span>
            <span class="contrib-sub">Creative designs</span>
          </div>
          <div class="contrib-item">
            <span class="contrib-num">5+</span>
            <span class="contrib-label">Videos</span>
            <span class="contrib-sub">Short-form content</span>
          </div>
          <div class="contrib-item">
            <span class="contrib-num">2</span>
            <span class="contrib-label">Campaigns</span>
            <span class="contrib-sub">Marketing support</span>
          </div>
          <div class="contrib-item">
            <span class="contrib-num">3+</span>
            <span class="contrib-label">Digital Tools</span>
            <span class="contrib-sub">Practical application</span>
          </div>
        </div>
      </div>
    `,
    items: [
      "Overview: Vị trí TTS Truyền thông tại Trung tâm Tiếng Trung Thầy Hưng.",
      "Lên ý tưởng bài đăng, viết bài Facebook và thiết kế hình ảnh truyền thông.",
      "Tìm hiểu đối thủ, tìm hiểu khách hàng mục tiêu và bắt trend nội dung.",
      "Lên lịch đăng bài, hỗ trợ truyền thông và theo dõi hiệu quả bài đăng.",
    ],
  },
  seo: {
    emoji: "✍️",
    tag: "Ngôi nhà 4 · Content Creation & Copywriting",
    title: "Content Creation & Copywriting",
    desc: "Có khả năng sáng tạo nội dung bán hàng, xây dựng thông điệp thu hút và khai thác xu hướng trên mạng xã hội. Chủ động phát triển kỹ năng SEO Content và tối ưu hóa nội dung.",
    tech: ["Content Creation", "Copywriting", "Social Media", "10.000+ Views/Bài", "SEO Content"],
    bearPos: { x: 222, y: 208 },
    thumbClass: "thumb-pink",
    thumbHtml: `
      <img
        src="assets/proj-content-copywriting.png"
        alt="Content Creation & Copywriting – 10.000+ lượt xem trung bình"
        class="proj-copy-banner"
      />
    `,
    extraHtml: `
      <div class="study-projects-list">
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>Kinh nghiệm &amp; Năng lực triển khai</strong>
            <span class="study-course-badge">10.000+ views/bài</span>
          </div>
          <p>• Có khả năng lên ý tưởng và triển khai nội dung bán hàng trên các nền tảng mạng xã hội.</p>
          <p>• Biết cách xây dựng tiêu đề, thông điệp và nội dung thu hút sự chú ý của khách hàng mục tiêu.</p>
          <p>• Có kinh nghiệm sáng tạo nội dung bán hàng với lượt xem trung bình trên 10.000 lượt/bài.</p>
          <p>• Biết khai thác xu hướng và điều chỉnh nội dung phù hợp với hành vi khách hàng.</p>
          <p>• Đang phát triển kiến thức về SEO Content và tối ưu hóa nội dung.</p>
        </div>
      </div>
    `,
    items: [
      "Có khả năng lên ý tưởng và triển khai nội dung bán hàng trên các nền tảng mạng xã hội.",
      "Biết cách xây dựng tiêu đề, thông điệp và nội dung thu hút sự chú ý của khách hàng mục tiêu.",
      "Có kinh nghiệm sáng tạo nội dung bán hàng với lượt xem trung bình trên 10.000 lượt/bài.",
      "Biết khai thác xu hướng và điều chỉnh nội dung phù hợp với hành vi khách hàng.",
      "Đang phát triển kiến thức về SEO Content và tối ưu hóa nội dung.",
    ],
  },
  startup: {
    emoji: "🌷",
    tag: "Ngôi nhà 5 · Định hướng hiện tại",
    title: "Chuẩn bị Start-up Cửa hàng bán đồ Online",
    desc: "Đang trong giai đoạn chuẩn bị khởi nghiệp một cửa hàng bán đồ online — trực tiếp lên kế hoạch từ sản phẩm, hình ảnh thương hiệu đến nội dung truyền thông.",
    tech: ["Phân tích sản phẩm", "Canva & AI Design", "Facebook / IG", "CapCut", "Google Sheets"],
    bearPos: { x: 386, y: 218 },
    thumbClass: "thumb-lavender",
    thumbHtml: `
      <img
        src="assets/proj-startup-shop.jpg"
        alt="Minh họa chuẩn bị start-up cửa hàng bán đồ online"
        class="proj-cover-img"
      />
    `,
    extraHtml: `
      <div class="study-projects-list">
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>Phân tích sản phẩm &amp; Khách hàng mục tiêu</strong>
            <span class="study-course-badge">Planning</span>
          </div>
          <p>Lựa chọn dòng sản phẩm, xác định chân dung khách hàng và thông điệp bán hàng phù hợp.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>Xây dựng hình ảnh &amp; Thiết kế Canva / AI</strong>
            <span class="study-course-badge">Branding</span>
          </div>
          <p>Chuẩn bị ảnh sản phẩm, poster giới thiệu đồng bộ phong cách nhẹ nhàng, nữ tính.</p>
        </div>
        <div class="study-project-item">
          <div class="study-project-head">
            <strong>Kế hoạch Content &amp; Video ngắn</strong>
            <span class="study-course-badge">Marketing</span>
          </div>
          <p>Lên lịch đăng bài Facebook/Instagram, edit video ngắn bằng CapCut và quản lý trên Google Sheets.</p>
        </div>
      </div>
    `,
    items: [
      "Phân tích sản phẩm và xác định khách hàng mục tiêu cho cửa hàng online.",
      "Ứng dụng Canva, CapCut và AI hỗ trợ thiết kế để chuẩn bị hình ảnh thương hiệu.",
      "Lên kế hoạch đăng bài truyền thông và quản lý thông tin trên Google Sheets.",
    ],
  },
};

let activeHouseKey = "study";

// =========================================================
// 1. HIỆU ỨNG CÁNH HOA RƠI NHẸ Ở NỀN
// =========================================================
function createFloatingPetals() {
  const layer = document.getElementById("petalLayer");
  if (!layer) return;

  const symbols = ["🌸", "✿", "✦", "🌷"];
  const totalPetals = 14;

  for (let i = 0; i < totalPetals; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[i % symbols.length];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${9 + Math.random() * 8}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petal.style.fontSize = `${12 + Math.random() * 8}px`;
    layer.appendChild(petal);
  }
}

// =========================================================
// 2. DARK MODE TOGGLE (LƯU VÀO LOCALSTORAGE)
// =========================================================
function setupThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (icon) {
      icon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    localStorage.setItem("portfolio-theme", theme);
  }

  applyTheme(initialTheme);

  toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

// =========================================================
// 3. MENU MOBILE TOGGLE
// =========================================================
function setupMobileMenu() {
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// =========================================================
// 4. MÁY GẮP & NHẢ BÓNG HỒ SƠ Ở HERO (BLOOM CAPSULE PROFILE)
// =========================================================
function setupGashaponMachine() {
  const claw = document.getElementById("clawAssembly");
  const crankDial = document.getElementById("grabRandomBtn");
  const grabBtn = document.getElementById("grabActionBtn");
  const balls = document.querySelectorAll(".capsule-ball");

  const folderBox = document.getElementById("openedFolder");
  const folderEmoji = document.getElementById("folderEmoji");
  const folderTag = document.getElementById("folderTag");
  const folderHeading = document.getElementById("folderHeading");
  const folderText = document.getElementById("folderText");
  const folderLink = document.getElementById("folderLink");

  const keys = Object.keys(CAPSULE_DATA);
  let currentIndex = 0;
  let isAnimating = false;

  function playCapsuleGrab(capsuleKey) {
    if (isAnimating) return;
    const data = CAPSULE_DATA[capsuleKey];
    if (!data) return;

    isAnimating = true;
    const targetBall = document.querySelector(`.capsule-ball[data-capsule="${capsuleKey}"]`);

    crankDial?.classList.add("spinning");
    if (claw) {
      claw.style.left = data.clawLeft;
      setTimeout(() => claw.classList.add("grabbing"), 220);
    }

    setTimeout(() => {
      targetBall?.classList.add("is-picked");
    }, 450);

    setTimeout(() => {
      if (folderEmoji) folderEmoji.textContent = data.emoji;
      if (folderTag) folderTag.textContent = data.tag;
      if (folderHeading) folderHeading.textContent = data.heading;
      if (folderText) folderText.textContent = data.text;
      if (folderLink) {
        folderLink.href = data.href;
        folderLink.textContent = data.linkLabel;
      }

      if (folderBox) {
        folderBox.classList.remove("pop");
        void folderBox.offsetWidth;
        folderBox.classList.add("pop");
      }

      claw?.classList.remove("grabbing");
      crankDial?.classList.remove("spinning");
      targetBall?.classList.remove("is-picked");
      isAnimating = false;

      if (data.href) {
        setTimeout(() => {
          document.querySelector(data.href)?.scrollIntoView({ behavior: "smooth" });
        }, 250);
      }
    }, 950);
  }

  function grabNextCapsule() {
    const key = keys[currentIndex];
    currentIndex = (currentIndex + 1) % keys.length;
    playCapsuleGrab(key);
  }

  balls.forEach((ball) => {
    ball.addEventListener("click", () => {
      const key = ball.getAttribute("data-capsule");
      if (key) playCapsuleGrab(key);
    });
  });

  crankDial?.addEventListener("click", grabNextCapsule);
  grabBtn?.addEventListener("click", grabNextCapsule);
}

// =========================================================
// 5. NGÔI LÀNG DỰ ÁN Ở MỤC PROJECTS (BẤM NGÔI NHÀ MỞ PROJECT)
// =========================================================
function setupVillageMap() {
  const houses = document.querySelectorAll(".village-house");
  const chips = document.querySelectorAll(".house-chip");
  const bear = document.getElementById("bearPostman");

  const box = document.getElementById("villageProjectBox");
  const thumbEl = document.getElementById("villageProjThumb");
  const emojiEl = document.getElementById("villageProjEmoji");
  const tagEl = document.getElementById("villageProjTag");
  const titleEl = document.getElementById("villageProjTitle");
  const descEl = document.getElementById("villageProjDesc");
  const extraEl = document.getElementById("villageProjExtra");
  const techEl = document.getElementById("villageProjTech");

  function selectHouse(key, shouldScroll = false) {
    const project = PROJECT_DETAILS[key];
    if (!project) return;
    activeHouseKey = key;

    houses.forEach((h) => {
      h.classList.toggle("is-active", h.getAttribute("data-house") === key);
      h.setAttribute("aria-pressed", String(h.getAttribute("data-house") === key));
    });
    chips.forEach((c) => {
      c.classList.toggle("is-active", c.getAttribute("data-house") === key);
      c.setAttribute("aria-pressed", String(c.getAttribute("data-house") === key));
    });

    if (bear && project.bearPos) {
      bear.setAttribute("transform", `translate(${project.bearPos.x}, ${project.bearPos.y})`);
    }

    if (thumbEl) {
      thumbEl.className = `project-thumb ${project.thumbClass}`;
      thumbEl.innerHTML = project.thumbHtml;
    }
    if (emojiEl) emojiEl.textContent = project.emoji;
    if (tagEl) tagEl.textContent = project.tag;
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.desc;
    if (extraEl) extraEl.innerHTML = project.extraHtml || "";
    if (techEl) {
      techEl.innerHTML = project.tech.map((t) => `<span>${t}</span>`).join("");
    }

    if (box) {
      // Đặt tiêu đề và nội dung ngay dưới thanh điều hướng, kể cả trên mobile.
      // Không đo vị trí trong animation scale vì sẽ làm lệch điểm cuộn.
      if (shouldScroll) {
        const target = box.querySelector(".project-body") || box;
        const header = document.querySelector(".site-header");
        const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom || 0);
        titleEl?.focus({ preventScroll: true });
        const targetY = target.getBoundingClientRect().top + window.scrollY - headerBottom - 16;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "instant" });
      }
    }
  }

  houses.forEach((house) => {
    const key = house.getAttribute("data-house");
    house.addEventListener("click", () => {
      if (key) selectHouse(key, true);
    });
    house.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && key) {
        event.preventDefault();
        selectHouse(key, true);
      }
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-house");
      if (key) selectHouse(key, true);
    });
  });

  selectHouse(activeHouseKey, false);
}

// =========================================================
// 6. TOAST THÔNG BÁO & SAO CHÉP NHANH
// =========================================================
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function setupCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Đã sao chép: ${value}`);
      } catch {
        showToast(`Thông tin liên hệ: ${value}`);
      }
    });
  });
}

// =========================================================
// 7. MODAL XEM CV GỐC & CHI TIẾT DỰ ÁN
// =========================================================
function setupModals() {
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalCloseBtn");
  const openCvBtn = document.getElementById("openCvModalBtn");
  const villageDetailBtn = document.getElementById("villageProjDetailBtn");

  function openModal(title, htmlContent) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  openCvBtn?.addEventListener("click", () => {
    openModal(
      "CV gốc – Liễu Ngọc Ánh",
      `<img src="assets/CV-Lieu-Ngoc-Anh.jpg" alt="CV gốc của Liễu Ngọc Ánh" class="modal-cv-img" />`
    );
  });

  villageDetailBtn?.addEventListener("click", () => {
    const detail = PROJECT_DETAILS[activeHouseKey];
    if (!detail) return;
    const listItems = detail.items.map((item) => `<li>${item}</li>`).join("");
    openModal(detail.title, `<ul class="skill-list">${listItems}</ul>`);
  });

  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const note = link.getAttribute("data-link-note");
      if (note) showToast(note);
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

// =========================================================
// 8. FORM LIÊN HỆ QUA MAILTO
// =========================================================
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const subject = document.getElementById("senderSubject")?.value.trim() || "Liên hệ từ Portfolio";
    const message = document.getElementById("senderMessage")?.value.trim() || "";

    const bodyText = `Xin chào Ngọc Ánh,\n\nMình là: ${name}\n\n${message}`;
    const mailtoUrl = `mailto:lieungocanh2k6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    showToast("Đang mở ứng dụng Email với nội dung đã soạn sẵn!");
  });
}

// Khởi chạy tất cả tính năng khi trang tải xong
document.addEventListener("DOMContentLoaded", () => {
  createFloatingPetals();
  setupThemeToggle();
  setupMobileMenu();
  setupGashaponMachine();
  setupVillageMap();
  setupCopyButtons();
  setupModals();
  setupContactForm();
});

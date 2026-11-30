/* =========================================
   Birhanu Abay — Portfolio Interactive Script
   - Bilingual EN / AM switcher
   - Dark / Light theme persistence
   - Smooth active-nav & sticky header state
   - Scroll-reveal animations (IntersectionObserver)
   - Project filter & accessible detail modal
   - Download CV (Print to PDF) & Contact form
========================================= */

const translations = {
  en: {
    pageTitle: "Birhanu Abay | Information Technology Education & Developer Portfolio",
    brandName: "Birhanu Abay",
    navHome: "Home",
    navAbout: "About Me",
    navEducation: "Education",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Contact",

    heroBadge: "IT Education • Bahir Dar University",
    heroTitle: 'Hi, I\'m <span class="gradient-text">Birhanu Abay</span>.',
    heroTagline:
      "Information Technology Education Student & Aspiring Software/Web Developer",
    heroSubtitle:
      "Based in Bahir Dar, Ethiopia, I combine foundational programming experience in C++ and Java with active hands-on learning in HTML, CSS, JavaScript, and C# to build clean, practical digital solutions.",
    heroBtnProjects: "View Projects",
    heroBtnContact: "Contact Me",
    heroBtnCv: "Download CV",
    metaDeptLabel: "Department",
    metaDeptValue: "IT Education",
    metaLocationLabel: "Location",
    metaLocationValue: "Bahir Dar, Ethiopia",
    metaLearningLabel: "Active Stack",

    profileRole: "Information Technology Education • BDU",
    highlight1: "C++ Mobile Banking academic project",
    highlight2: "Java Vehicle Contract system",
    highlight3: "Learning HTML, CSS, JS & C#",
    profileCvLink: "Resume",

    aboutEyebrow: "01 / Profile",
    aboutTitle: "About Me",
    aboutStoryTitle: "Professional Introduction",
    aboutStoryP1:
      "I am Birhanu Abay, an undergraduate student in the Department of Information Technology Education at Bahir Dar University in Bahir Dar, Ethiopia. My academic training connects core computer programming with practical technology education and problem solving.",
    aboutStoryP2:
      "Through earlier coursework, I built foundational projects using C++ and Java. Currently, I am focused on expanding my practical engineering skills in HTML5, CSS3, JavaScript, and C# to prepare for software development internships and collaborative tech opportunities.",
    aboutGoalTitle: "Interests & Career Direction",
    aboutGoalP1:
      "I am passionate about responsive web development, clean object-oriented programming, and building accessible digital tools that support learners and communities.",
    careerGoalLabel: "Career Goal",
    careerGoalText:
      "To grow into a capable software & web developer and IT educator—contributing to real-world projects, gaining hands-on internship experience, and sharing practical technical knowledge.",

    eduEyebrow: "02 / Academic Background",
    eduTitle: "Education",
    eduYear: "Undergraduate – Present",
    eduDegree: "Information Technology Education",
    eduSchool: "Bahir Dar University — Department of Information Technology Education",
    eduDesc:
      "Coursework covering programming fundamentals (C++), object-oriented programming (Java), web technologies, database concepts, and IT instructional methods.",
    eduFocusYear: "Ongoing Practice",
    eduFocusTag: "Self-Directed Learning",
    eduFocusTitle: "Modern Web & C# Development",
    eduFocusPlace: "Hands-On Project Building & Version Control",
    eduFocusDesc:
      "Building responsive web interfaces with HTML5, CSS3, and JavaScript, practicing C# programming, and organizing projects using Git and GitHub.",

    skillsEyebrow: "03 / Technical Stack",
    skillsTitle: "Skills & Technologies",
    skillCatWeb: "Web Development",
    skillCatWebDesc:
      "Actively learning front-end fundamentals and responsive UI design.",
    skillCatLang: "Programming Languages",
    skillCatLangDesc:
      "Coursework programming foundations and active C# practice.",
    skillCatTools: "Tools & Strengths",
    skillCatToolsDesc:
      "Development environment, collaboration, and bilingual communication.",
    tagBilingual: "English & Amharic",
    tagTeaching: "IT Education & Teamwork",

    projectsEyebrow: "04 / Selected Work",
    projectsTitle: "Projects",
    filterAll: "All",
    projLastYear: "Academic Project",
    projNow: "Current",
    projInProgress: "In Progress",
    proj1Title: "Mobile Banking System",
    proj1Desc:
      "A console-based mobile banking simulation built in C++ supporting account setup, balance inquiry, deposits, withdrawals, and fund transfers.",
    proj2Title: "Vehicle Contract System",
    proj2Desc:
      "An object-oriented Java application designed to manage vehicle contract records, client details, rental durations, and payment calculations.",
    proj3Title: "Developer Portfolio Website",
    proj3Desc:
      "A responsive bilingual (English & Amharic) developer portfolio built with semantic HTML, modern CSS, and vanilla JavaScript.",
    proj4Title: "C# Student Utility App",
    proj4Desc:
      "An active C# practice project (student task & grade tracker) applying OOP principles to build practical desktop/console utilities.",
    viewDetails: "View details →",
    githubRepo: "GitHub",

    cvEyebrow: "05 / Resume",
    cvTitle: "Curriculum Vitae (CV)",
    printCvBtn: "Download CV (PDF)",
    cvSubtitle: "Information Technology Education Student • Bahir Dar University",
    cvObjTitle: "Career Goal",
    cvProjTitle: "Key Projects",
    cvProj1:
      "<strong>Mobile Banking System (C++):</strong> Simulated account setup, deposits, withdrawals, and transfers.",
    cvProj2:
      "<strong>Vehicle Contract System (Java):</strong> Modeled vehicle and client rental contracts using OOP principles.",
    cvProj3:
      "<strong>Developer Portfolio (HTML/CSS/JS):</strong> Built a responsive English/Amharic personal portfolio.",
    cvEduTitle: "Education",
    cvEduText:
      "<strong>Information Technology Education</strong><br />Bahir Dar University — Bahir Dar, Ethiopia",
    cvSkillsTitle: "Technical Skills",
    cvSkill1: "<strong>Learning Now:</strong> HTML5, CSS3, JavaScript, C#",
    cvSkill2: "<strong>Coursework:</strong> C++, Java (OOP)",
    cvSkill3: "<strong>Languages:</strong> Amharic (Native), English (Working)",

    contactEyebrow: "06 / Get In Touch",
    contactTitle: "Contact Me",
    contactInfoTitle: "Direct Channels",
    contactInfoDesc:
      "Open to internships, entry-level opportunities, and student developer collaborations. Replace the placeholders below with your active links.",
    labelLocation: "Location",
    labelEmail: "Email",
    formTitle: "Send a Message",
    formName: "Your Name",
    formEmail: "Your Email",
    formMessage: "Message",
    formSubmit: "Send Message",
    formSuccess:
      "Message preview ready! Connect Formspree or EmailJS to receive live emails.",

    footerText: "© 2026 Birhanu Abay — Bahir Dar, Ethiopia.",
    backToTop: "Back to top ↑",
    modalHighlightsTitle: "Key Features & Notes"
  },

  am: {
    pageTitle: "ብርሃኑ አባይ | የኢንፎርሜሽን ቴክኖሎጂ ትምህርት ፖርትፎሊዮ",
    brandName: "ብርሃኑ አባይ",
    navHome: "መነሻ",
    navAbout: "ስለ እኔ",
    navEducation: "ትምህርት",
    navSkills: "ክህሎቶች",
    navProjects: "ፕሮጀክቶች",
    navContact: "መገናኛ",

    heroBadge: "IT Education • ባህር ዳር ዩኒቨርሲቲ",
    heroTitle: 'ሰላም፣ <span class="gradient-text">ብርሃኑ አባይ</span> እባላለሁ።',
    heroTagline: "የኢንፎርሜሽን ቴክኖሎጂ ትምህርት ተማሪ እና ጀማሪ ሶፍትዌር/ድረ-ገጽ ዲቨሎፐር",
    heroSubtitle:
      "መቀመጫዬ በባህር ዳር፣ ኢትዮጵያ ሲሆን በC++ እና በJava ያገኘሁትን መሠረታዊ የፕሮግራሚንግ ልምድ አሁን እየተማርኳቸው ካሉት HTML፣ CSS፣ JavaScript እና C# ጋር በማጣመር ተግባራዊ ፕሮጀክቶችን እየገነባሁ ነው።",
    heroBtnProjects: "ፕሮጀክቶችን ይመልከቱ",
    heroBtnContact: "ያግኙኝ",
    heroBtnCv: "CV አውርድ",
    metaDeptLabel: "ትምህርት ክፍል",
    metaDeptValue: "IT Education",
    metaLocationLabel: "አድራሻ",
    metaLocationValue: "ባህር ዳር፣ ኢትዮጵያ",
    metaLearningLabel: "አሁን እየተማርኩ",

    profileRole: "Information Technology Education • BDU",
    highlight1: "በC++ የሞባይል ባንኪንግ ትምህርት ፕሮጀክት",
    highlight2: "በJava የተሽከርካሪ ውል (Vehicle Contract) ሲስተም",
    highlight3: "HTML፣ CSS፣ JS እና C# በመማር ላይ",
    profileCvLink: "CV",

    aboutEyebrow: "01 / ማንነቴ",
    aboutTitle: "ስለ እኔ",
    aboutStoryTitle: "የሙያ መግቢያ",
    aboutStoryP1:
      "ብርሃኑ አባይ እባላለሁ፤ በባህር ዳር ዩኒቨርሲቲ የኢንፎርሜሽን ቴክኖሎጂ ትምህርት (Information Technology Education) ክፍል ተማሪ ነኝ። የትምህርት ዝግጅቴ መሠረታዊ የኮምፒውተር ፕሮግራሚንግን ከIT ትምህርት እና ችግር መፍታት ጋር ያገናኛል።",
    aboutStoryP2:
      "ቀደም ሲል በC++ እና በJava የትምህርት ፕሮጀክቶችን ሠርቻለሁ። አሁን ደግሞ ለInternship እና ለቴክኖሎጂ ሥራዎች ለመዘጋጀት HTML5፣ CSS3፣ JavaScript እና C# በተግባር እየተለማመድኩ ነው።",
    aboutGoalTitle: "ፍላጎቶች እና የሙያ አቅጣጫ",
    aboutGoalP1:
      "ለሁሉም ስክሪኖች ምቹ የሆኑ ድረ-ገጾችን መገንባት፣ ንጹህ Object-Oriented ፕሮግራሚንግ እና ለተማሪዎች ጠቃሚ የሆኑ ዲጂታል መሣሪያዎችን መፍጠር ያስደስተኛል።",
    careerGoalLabel: "የሙያ ግብ (Career Goal)",
    careerGoalText:
      "በInternship እና በእውነተኛ ፕሮጀክቶች ላይ ተግባራዊ ልምድ እያካበትኩ፣ ጠቃሚ መፍትሄዎችን የሚገነባ ብቁ የሶፍትዌርና ድረ-ገጽ ዲቨሎፐር እንዲሁም የIT አስተማሪ መሆን።",

    eduEyebrow: "02 / የትምህርት ዳራ",
    eduTitle: "ትምህርት",
    eduYear: "የመጀመሪያ ዲግሪ – አሁን",
    eduDegree: "Information Technology Education",
    eduSchool: "ባህር ዳር ዩኒቨርሲቲ — የኢንፎርሜሽን ቴክኖሎጂ ትምህርት ክፍል",
    eduDesc:
      "Programming fundamentals (C++)፣ Object-Oriented Programming (Java)፣ Web Technologies፣ Databases እና የIT ማስተማሪያ ዘዴዎችን በመማር ላይ።",
    eduFocusYear: "ቀጣይ ልምምድ",
    eduFocusTag: "የግል ጥናት",
    eduFocusTitle: "ዘመናዊ የድረ-ገጽ እና C# ልማት",
    eduFocusPlace: "ተግባራዊ ፕሮጀክት እና Git/GitHub",
    eduFocusDesc:
      "በHTML5፣ CSS3 እና JavaScript ድረ-ገጾችን በመገንባት፣ C# በመለማመድ እና ፕሮጀክቶችን በGit እና GitHub በማደራጀት ላይ።",

    skillsEyebrow: "03 / ቴክኒካል ክህሎት",
    skillsTitle: "ክህሎቶች እና ቴክኖሎጂዎች",
    skillCatWeb: "የድረ-ገጽ ልማት",
    skillCatWebDesc: "ለሁሉም ስክሪኖች ምቹ የሆኑ ድረ-ገጾችን በንቃት በመማር ላይ።",
    skillCatLang: "የፕሮግራሚንግ ቋንቋዎች",
    skillCatLangDesc: "የዩኒቨርሲቲ መሠረቶች እና አሁን እየተለማመድኩት ያለው C#።",
    skillCatTools: "መሳሪያዎች እና ጥንካሬዎች",
    skillCatToolsDesc: "የልማት አካባቢ፣ ትብብር እና የሁለት ቋንቋ መግባባት።",
    tagBilingual: "አማርኛ እና እንግሊዝኛ",
    tagTeaching: "የIT ትምህርት እና የቡድን ሥራ",

    projectsEyebrow: "04 / የተመረጡ ሥራዎች",
    projectsTitle: "ፕሮጀክቶች",
    filterAll: "ሁሉም",
    projLastYear: "የትምህርት ፕሮጀክት",
    projNow: "አሁን",
    projInProgress: "በሂደት ላይ",
    proj1Title: "የሞባይል ባንኪንግ ሲስተም",
    proj1Desc:
      "በC++ የተሠራ የሞባይል ባንኪንግ ማስመሰያ ፕሮጀክት፤ አካውንት መክፈት፣ ቀሪ ሂሳብ ማየት፣ ማስገባት፣ ማውጣት እና ማስተላለፍን ያካትታል።",
    proj2Title: "የተሽከርካሪ ውል (Vehicle Contract) ሲስተም",
    proj2Desc:
      "በJava (OOP) የተሠራ መተግበሪያ፤ የተሽከርካሪ ውሎችን፣ የደንበኛ መረጃን፣ የኪራይ ጊዜን እና ክፍያን ያስተዳድራል።",
    proj3Title: "የዲቨሎፐር ፖርትፎሊዮ ድረ-ገጽ",
    proj3Desc:
      "በHTML፣ CSS እና JavaScript የተገነባ በአማርኛና በእንግሊዝኛ የሚሠራ ዘመናዊ የግል ፖርትፎሊዮ ድረ-ገጽ።",
    proj4Title: "የC# የተማሪ አጋዥ መተግበሪያ",
    proj4Desc:
      "የOOP መርሆችን በመጠቀም ተግባራዊ የC#/.NET መገልገያዎችን ለመገንባት እየተሠራ ያለ የልምምድ ፕሮጀክት።",
    viewDetails: "ዝርዝር ይመልከቱ →",
    githubRepo: "GitHub",

    cvEyebrow: "05 / የሥራ መገለጫ",
    cvTitle: "ካሪኩለም ቪቴ (CV)",
    printCvBtn: "CV አውርድ (PDF)",
    cvSubtitle: "የኢንፎርሜሽን ቴክኖሎጂ ትምህርት ተማሪ • ባህር ዳር ዩኒቨርሲቲ",
    cvObjTitle: "የሙያ ግብ",
    cvProjTitle: "ዋና ፕሮጀክቶች",
    cvProj1:
      "<strong>የሞባይል ባንኪንግ ሲስተም (C++)፦</strong> የሂሳብ መክፈት፣ ማስገባት፣ ማውጣት እና ማስተላለፍ።",
    cvProj2:
      "<strong>የተሽከርካሪ ውል ሲስተም (Java)፦</strong> የተሽከርካሪና የደንበኛ ውሎችን በOOP መገንባት።",
    cvProj3:
      "<strong>የዲቨሎፐር ፖርትፎሊዮ (HTML/CSS/JS)፦</strong> በአማርኛና እንግሊዝኛ የሚሠራ የግል ድረ-ገጽ።",
    cvEduTitle: "ትምህርት",
    cvEduText:
      "<strong>Information Technology Education</strong><br />ባህር ዳር ዩኒቨርሲቲ — ባህር ዳር፣ ኢትዮጵያ",
    cvSkillsTitle: "ቴክኒካል ክህሎቶች",
    cvSkill1: "<strong>አሁን እየተማርኩ፦</strong> HTML5, CSS3, JavaScript, C#",
    cvSkill2: "<strong>የትምህርት ኮርሶች፦</strong> C++, Java (OOP)",
    cvSkill3: "<strong>ቋንቋዎች፦</strong> አማርኛ፣ እንግሊዝኛ",

    contactEyebrow: "06 / ያግኙኝ",
    contactTitle: "መገናኛ",
    contactInfoTitle: "ቀጥታ መገናኛዎች",
    contactInfoDesc:
      "ለInternship፣ ለጀማሪ ሥራ ዕድሎች እና ለተማሪ ዲቨሎፐር ትብብር ያግኙኝ። ከታች ያሉትን ምሳሌ ሊንኮች በራስዎ ትክክለኛ አድራሻ ይተኩ።",
    labelLocation: "አድራሻ",
    labelEmail: "ኢሜይል",
    formTitle: "መልእክት ይላኩ",
    formName: "ስምዎ",
    formEmail: "ኢሜይልዎ",
    formMessage: "መልእክት",
    formSubmit: "መልእክት ላክ",
    formSuccess:
      "ሙከራው ተሳክቷል! ቀጥታ ኢሜይል ለመቀበል Formspree ወይም EmailJS ማገናኘት ይችላሉ።",

    footerText: "© 2026 ብርሃኑ አባይ — ባህር ዳር፣ ኢትዮጵያ።",
    backToTop: "ወደ ላይ ተመለስ ↑",
    modalHighlightsTitle: "ዋና ባህሪያት እና ማስታወሻዎች"
  }
};

const projectDetails = {
  "mobile-banking": {
    badge: "C++",
    en: {
      title: "Mobile Banking System (C++)",
      summary:
        "An academic programming project completed last year to practice structured logic, user menus, and transaction simulation.",
      highlights: [
        "Account creation & ID/PIN verification flow",
        "Deposit, withdrawal, balance inquiry, and transfer simulation",
        "Input validation & conditional control structures"
      ],
      tip: "Tip: Upload your cleaned C++ source code to GitHub and update the GitHub button URL on this card."
    },
    am: {
      title: "የሞባይል ባንኪንግ ሲስተም (C++)",
      summary:
        "ባለፈው ዓመት የፕሮግራሚንግ መሠረቶችን እና የሜኑ አሠራሮችን ለመለማመድ የተሠራ የትምህርት ፕሮጀክት።",
      highlights: [
        "አካውንት መክፈት እና መለያ ማረጋገጫ",
        "ገንዘብ ማስገባት፣ ማውጣት፣ ቀሪ ሂሳብ ማየት እና ማስተላለፍ",
        "የተጠቃሚ ግቤት ማረጋገጫ (Input Validation)"
      ],
      tip: "ምክር፦ ንጹህ የC++ ኮድዎን GitHub ላይ ጭነው የዚህን ካርድ GitHub ሊንክ ይቀይሩ።"
    }
  },
  "vehicle-contract": {
    badge: "Java (OOP)",
    en: {
      title: "Vehicle Contract System (Java)",
      summary:
        "An academic Object-Oriented Programming (OOP) project modeling vehicles, customer records, and contract fee calculation.",
      highlights: [
        "Classes & objects for Vehicle, Customer, and Contract entities",
        "Rental duration & total contract fee computation",
        "Structured list/record management in Java"
      ],
      tip: "Tip: Document the class structure in your GitHub README so recruiters can review your OOP approach."
    },
    am: {
      title: "የተሽከርካሪ ውል ሲስተም (Java)",
      summary:
        "ተሽከርካሪዎችን፣ ደንበኞችን እና የውል ክፍያዎችን በObject-Oriented Programming (OOP) መርህ ለማስተዳደር የተሠራ ፕሮጀክት።",
      highlights: [
        "ለVehicle፣ Customer እና Contract የተለዩ Class እና Object መፍጠር",
        "የኪራይ ቀናትን እና ጠቅላላ ክፍያን ማስላት",
        "መረጃዎችን በሥርዓት መመዝገብ"
      ],
      tip: "ምክር፦ የOOP መዋቅሩን በGitHub README ላይ ማብራራት ለቀጣሪዎች ጥሩ ምስል ይፈጥራል።"
    }
  },
  "portfolio-site": {
    badge: "HTML / CSS / JS",
    en: {
      title: "Developer Portfolio Website",
      summary:
        "A responsive bilingual (English & Amharic) developer portfolio built with semantic HTML5, modern CSS3, and vanilla JavaScript.",
      highlights: [
        "Instant English / Amharic language switcher saved in localStorage",
        "Modern dark developer theme with optional light toggle",
        "Filterable project cards and print-ready PDF CV download"
      ],
      tip: "Tip: Update your real email, GitHub, and LinkedIn handles, then publish free via GitHub Pages."
    },
    am: {
      title: "የዲቨሎፐር ፖርትፎሊዮ ድረ-ገጽ",
      summary:
        "ራስዎን፣ ትምህርትዎን፣ ክህሎትዎን እና ፕሮጀክቶችዎን ለማስተዋወቅ በHTML5፣ CSS3 እና JavaScript የተገነባ ድረ-ገጽ።",
      highlights: [
        "በእንግሊዝኛ እና በአማርኛ በቀላሉ የሚቀየር ገጽ",
        "ዘመናዊ Dark Developer ዲዛይን እና ለስልክ ምቹ አቀማመጥ",
        "የፕሮጀክት ማጣሪያ እና ወደ PDF የሚወርድ CV"
      ],
      tip: "ምክር፦ ትክክለኛ የኢሜይል፣ GitHub እና LinkedIn ሊንኮችን አክለው GitHub Pages ላይ በነጻ ይጫኑት።"
    }
  },
  "csharp-practice": {
    badge: "C#",
    en: {
      title: "C# Student Utility App (In Progress)",
      summary:
        "An active C# practice project to connect OOP fundamentals from Java/C++ with modern .NET development.",
      highlights: [
        "Practice C# classes, Lists, LINQ, and clean user input",
        "Great starter scope: GPA calculator or study planner",
        "Ready to link to your GitHub repository once pushed"
      ],
      tip: "Tip: Even a small finished C# console or desktop app looks great on a student GitHub profile."
    },
    am: {
      title: "የC# የተማሪ አጋዥ መተግበሪያ (በሂደት ላይ)",
      summary:
        "ከJava እና C++ ያገኙትን መሠረት ወደ C# እና .NET ለማሸጋገር የሚረዳ የልምምድ ፕሮጀክት።",
      highlights: [
        "የC# Classes፣ Lists እና መሠረታዊ ሎጂክን መለማመድ",
        "ጥሩ ሀሳብ፦ የGPA ማስያ ወይም የጥናት ዕቅድ መተግበሪያ",
        "ሲጠናቀቅ GitHub ላይ አስቀምጦ ማያያዝ"
      ],
      tip: "ምክር፦ ትንሽም ቢሆን የተጠናቀቀ የC# ፕሮጀክት በGitHub ላይ መኖሩ ትልቅ ጥቅም አለው።"
    }
  }
};

const htmlTranslationKeys = new Set([
  "heroTitle",
  "cvProj1",
  "cvProj2",
  "cvProj3",
  "cvEduText",
  "cvSkill1",
  "cvSkill2",
  "cvSkill3"
]);

let currentLang = localStorage.getItem("portfolioLang") || "en";
let currentTheme = localStorage.getItem("portfolioTheme") || "dark";

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : "en";
  localStorage.setItem("portfolioLang", currentLang);
  document.documentElement.lang = currentLang === "am" ? "am" : "en";
  document.title = translations[currentLang].pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations[currentLang][key];
    if (!value) return;

    if (htmlTranslationKeys.has(key)) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = currentLang === "en" ? "አማ / EN" : "EN / አማ";
  }
}

function applyTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  localStorage.setItem("portfolioTheme", currentTheme);
  document.documentElement.setAttribute("data-theme", currentTheme);

  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  applyTheme(currentTheme);

  // Fallback to initials avatar if profile photo fails to load
  const profilePhoto = document.getElementById("profilePhoto");
  const avatarFallback = document.getElementById("avatarFallback");
  if (profilePhoto && avatarFallback) {
    const showFallback = () => {
      profilePhoto.hidden = true;
      avatarFallback.hidden = false;
    };
    profilePhoto.addEventListener("error", showFallback);
    if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
      showFallback();
    }
  }

  // Language & Theme toggles
  document.getElementById("langToggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "am" : "en");
  });

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Sticky header state, active nav link, and back-to-top button
  const topHeader = document.getElementById("topHeader");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function handleScrollState() {
    const y = window.scrollY;
    topHeader?.classList.toggle("scrolled", y > 16);
    if (scrollTopBtn) {
      scrollTopBtn.hidden = y < 380;
    }

    const scrollPos = y + 130;
    let activeId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", handleScrollState, { passive: true });
  handleScrollState();

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Subtle scroll-reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Project filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // Project details modal
  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTip = document.getElementById("modalTip");
  let lastTriggerBtn = null;

  function openProjectModal(projectId, triggerBtn) {
    const item = projectDetails[projectId];
    if (!item) return;

    lastTriggerBtn = triggerBtn || null;
    const localized = item[currentLang] || item.en;
    modalBadge.textContent = item.badge;
    modalTitle.textContent = localized.title;
    modalSummary.textContent = localized.summary;
    modalTip.textContent = localized.tip;

    modalHighlights.innerHTML = "";
    localized.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modal.hidden = false;
    closeModalBtn?.focus();
  }

  function closeProjectModal() {
    modal.hidden = true;
    lastTriggerBtn?.focus();
  }

  document.querySelectorAll(".open-project-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"), btn);
    });
  });

  closeModalBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeProjectModal();
    }
  });

  // Download CV (triggers clean print-to-PDF layout)
  document.querySelectorAll(".js-download-cv").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.print();
    });
  });

  // Contact form preview
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = translations[currentLang].formSuccess;
    contactForm.reset();
  });
});

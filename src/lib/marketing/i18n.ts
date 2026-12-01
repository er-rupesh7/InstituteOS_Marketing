export type MarketingLocale = "en" | "hi";

export interface MarketingCopy {
  common: {
    brandSubtitle: string;
    scheduleDemo: string;
    instituteLogin: string;
    languageLabel: string;
  };
  nav: {
    features: string;
    portals: string;
    security: string;
    pricing: string;
    faqs: string;
    demo: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustPoints: [string, string, string];
  };
  heroPreview: {
    sampleBadge: string;
    sampleUrl: string;
    tabs: {
      director: string;
      admissions: string;
      exams: string;
      fees: string;
    };
    director: {
      card1Label: string;
      card1Value: string;
      card1Sub: string;
      card2Label: string;
      card2Value: string;
      card2Sub: string;
      card3Label: string;
      card3Value: string;
      card3Sub: string;
      panelTitle: string;
      panelTag: string;
      rows: { band: string; label: string; w: string }[];
    };
    admissions: {
      title: string;
      subtitle: string;
      rows: { name: string; code: string; stage: string; tone: string }[];
    };
    exams: {
      title: string;
      badge: string;
      card1Title: string;
      card1Desc: string;
      card2Title: string;
      card2Desc: string;
      footerNote: string;
    };
    fees: {
      title: string;
      badge: string;
      row1Label: string;
      row1Status: string;
      row2Label: string;
      row2Status: string;
      footerLeft: string;
      footerRight: string;
    };
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      title: string;
      tag: string;
      description: string;
    }[];
  };
  portals: {
    eyebrow: string;
    heading: string;
    subheading: string;
    statusTag: string;
    items: {
      id: string;
      label: string;
      roleBadge: string;
      headline: string;
      description: string;
      capabilities: string[];
      panelHeader: string;
      mockRows: { title: string; detail: string; status: string }[];
    }[];
  };
  websiteAndMobile: {
    websiteBadge: string;
    websiteHeading: string;
    websiteDescription: string;
    previewThemeLabel: string;
    liveTag: string;
    themes: {
      id: string;
      name: string;
      institute: string;
      slug: string;
      hex: string;
      bgClass: string;
      admissionsTag: string;
      heroTitle: string;
      heroSubtitle: string;
    }[];
    websiteBlocks: { title: string; desc: string }[];
    mobileBadge: string;
    mobileHeading: string;
    mobileDescription: string;
    phoneHeaderSub: string;
    phoneHeaderTitle: string;
    phoneCards: { label: string; title: string }[];
  };
  security: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: { title: string; detail: string }[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    subheading: string;
    monthlyLabel: string;
    yearlyLabel: string;
    perMonth: string;
    perYear: string;
    recommended: string;
    cta: string;
    upToStudents: string;
    storageLabel: string;
    coreFeatures: string;
    proctoringFeature: string;
    customDomainFeature: string;
    multiBranchFeature: string;
    planNames: Record<string, string>;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: { q: string; a: string }[];
  };
  demo: {
    eyebrow: string;
    heading: string;
    subheading: string;
    bullets: [string, string, string];
    formTitle: string;
    labels: {
      fullName: string;
      instituteName: string;
      email: string;
      phone: string;
      city: string;
      studentBand: string;
      notes: string;
    };
    placeholders: {
      fullName: string;
      instituteName: string;
      email: string;
      phone: string;
      city: string;
      notes: string;
    };
    studentBands: {
      under_200: string;
      "200_1000": string;
      "1000_5000": string;
      "5000_plus": string;
    };
    errors: {
      fullName: string;
      instituteName: string;
      email: string;
      phone: string;
      genericSubmit: string;
    };
    submitIdle: string;
    submitBusy: string;
    submitSuccess: string;
  };
  footer: {
    description: string;
    badge: string;
    colPlatform: string;
    colAccess: string;
    copyright: string;
    localeNote: string;
    ceoLink: string;
  };
}

export const MARKETING_COPY: Record<MarketingLocale, MarketingCopy> = {
  en: {
    common: {
      brandSubtitle: "Coaching Management Platform",
      scheduleDemo: "Schedule a Free Demo",
      instituteLogin: "Institute Login",
      languageLabel: "Choose language",
    },
    nav: {
      features: "Features",
      portals: "Portals",
      security: "Security",
      pricing: "Pricing",
      faqs: "FAQs",
      demo: "Book Demo",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      badge: "Coaching Institute Management Software & App",
      headline: "Run Your Entire Coaching Institute From One Place.",
      subheadline:
        "Manage admissions, student attendance, online tests, fees, scholarships and your institute's website — all from one place.",
      primaryCta: "Schedule a Free Demo",
      secondaryCta: "See How Portals Work",
      trustPoints: [
        "Separate login for Director, Teachers, Students & Parents",
        "Your institute data stays private and protected",
        "Direct UPI & bank fee tracking with zero extra charges",
      ],
    },
    heroPreview: {
      sampleBadge: "Sample Institute Preview",
      sampleUrl: "apex-academy.instituteos.app",
      tabs: {
        director: "Director View",
        admissions: "New Enquiries",
        exams: "Online Tests",
        fees: "Fee Tracking",
      },
      director: {
        card1Label: "Active Batches",
        card1Value: "12",
        card1Sub: "Main + 2 Branches",
        card2Label: "Student Grouping",
        card2Value: "Level A+ to D",
        card2Sub: "Sorted by test score",
        card3Label: "Fee Records",
        card3Value: "UPI & Bank",
        card3Sub: "Ready to verify",
        panelTitle: "Batch Placement & Scholarship Overview",
        panelTag: "Auto-Calculated",
        rows: [
          { band: "Top Performers (90%+)", label: "Top Merit Scholarship", w: "86%" },
          { band: "High Performers (75–89%)", label: "Gold Merit Scholarship", w: "68%" },
          { band: "Core Batch (60–74%)", label: "Regular Target Batch", w: "52%" },
        ],
      },
      admissions: {
        title: "Admission Enquiries & Follow-Ups",
        subtitle: "Counsellor List",
        rows: [
          {
            name: "Sample Enquiry · JEE 2-Year Batch",
            code: "ENQ-2026-041",
            stage: "Test Scheduled",
            tone: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
          },
          {
            name: "Sample Enquiry · NEET Target Batch",
            code: "ENQ-2026-042",
            stage: "Scholarship Offered",
            tone: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
          },
          {
            name: "Sample Enquiry · Class 9 Foundation",
            code: "ENQ-2026-043",
            stage: "Parent Approval Pending",
            tone: "text-amber-300 bg-amber-500/10 border-amber-500/30",
          },
        ],
      },
      exams: {
        title: "Fair & Secure Online Exams",
        badge: "Answers Protected",
        card1Title: "Camera & Screen Monitoring",
        card1Desc:
          "Test photos stay private to your institute, and tab switches are recorded for staff review.",
        card2Title: "Weak-Topic Practice Sheets",
        card2Desc:
          "After each test, students receive extra practice questions for topics they got wrong.",
        footerNote:
          "Scholarship recommendations wait for the Director's approval before changing any fee.",
      },
      fees: {
        title: "Direct UPI & Bank Fee Verification",
        badge: "Duplicate Check Included",
        row1Label: "Installment 1 · UPI Ref 432910884122",
        row1Status: "Approved",
        row2Label: "Installment 2 · Bank Transfer Ref",
        row2Status: "Waiting for Check",
        footerLeft: "Every fee approval is saved with date and staff name",
        footerRight: "No Extra Gateway Fee",
      },
    },
    capabilities: {
      eyebrow: "Built For Coaching Institutes",
      heading:
        "Replace paper registers, Excel sheets, and disconnected apps with one simple system",
      subheading:
        "From the day a student enquires until their final exam result, every step stays connected automatically.",
      items: [
        {
          title: "Complete Institute Management",
          tag: "All Branches",
          description:
            "Manage multiple branches, academic years, subjects, staff accounts, and daily operations from one dashboard.",
        },
        {
          title: "Admissions & Enquiry Tracking",
          tag: "More Admissions",
          description:
            "Save enquiries from your website, assign follow-ups to counsellors, schedule admission tests, and convert enquiries into students.",
        },
        {
          title: "Batch & Attendance Management",
          tag: "Daily Discipline",
          description:
            "Organize morning, evening, and repeater batches, mark daily attendance in seconds, and keep parents informed.",
        },
        {
          title: "Fair & Secure Online Exams",
          tag: "Auto-Checking",
          description:
            "Students take timed online tests while answers stay hidden. Results are checked automatically with camera and focus checks.",
        },
        {
          title: "Student Performance Reports",
          tag: "Clear Insights",
          description:
            "See subject-wise marks, accuracy, and batch rank trends so teachers know which students need help right away.",
        },
        {
          title: "Scholarships & Extra Practice",
          tag: "Better Results",
          description:
            "Group students into batches by score, offer merit scholarships with Director approval, and assign practice sheets for weak topics.",
        },
        {
          title: "Fees & Payment Management",
          tag: "Direct UPI / Bank",
          description:
            "Create fee installments, collect payments directly into your institute UPI or bank account, verify references, and share receipts.",
        },
        {
          title: "English & Hindi Ready",
          tag: "Easy For Everyone",
          description:
            "Designed so institute owners, staff, teachers, parents, and students can use the platform comfortably without training.",
        },
      ],
    },
    portals: {
      eyebrow: "Four Dedicated Logins",
      heading: "A simple, clear workspace for everyone in your institute",
      subheading:
        "Each person sees only what they need—Directors control the big picture, teachers focus on teaching, and parents stay updated.",
      statusTag: "Role Protected",
      items: [
        {
          id: "director",
          label: "Director Dashboard",
          roleBadge: "Institute Owner • Director",
          headline:
            "Full control over admissions, batches, teachers, fees, and branch growth.",
          description:
            "Approve merit scholarships, verify student UPI and bank fee payments, publish updates on your institute website, and monitor every branch in real time.",
          capabilities: [
            "Manage multiple branches, academic sessions, and batches",
            "Verify UPI / bank fee payments and issue digital receipts",
            "Review and approve merit scholarships before fee discounts",
            "Update your institute website, courses, faculty, and results",
          ],
          panelHeader: "Director Daily Actions",
          mockRows: [
            {
              title: "Scholarship Approval List",
              detail: "Review top test scorers before fee discount applies",
              status: "Needs Approval",
            },
            {
              title: "Fee Payment Verification",
              detail: "Check UPI reference numbers and approve receipts",
              status: "Record Saved",
            },
            {
              title: "Institute Website Update",
              detail: "Courses, teacher bios, and approved toppers live",
              status: "Published",
            },
          ],
        },
        {
          id: "teacher",
          label: "Teacher Portal",
          roleBadge: "Faculty • Mentors",
          headline:
            "Spend less time on paperwork and more time helping students improve.",
          description:
            "Mark batch attendance in seconds, build question papers, share daily practice sheets, and spot weak topics across your classes.",
          capabilities: [
            "Quick daily attendance marking for every batch",
            "Question bank organized by subject, topic, and difficulty",
            "Assign daily practice sheets and track student submissions",
            "See weak topics and create extra practice plans",
          ],
          panelHeader: "Teacher Daily Actions",
          mockRows: [
            {
              title: "Morning Physics Attendance",
              detail: "Marked in 20 seconds and visible to parents",
              status: "Done",
            },
            {
              title: "Practice Sheet for Weak Topics",
              detail: "Shared with students who scored low in Electrostatics",
              status: "Active",
            },
            {
              title: "Exam Monitoring Summary",
              detail: "Review flagged tab switches or test photos",
              status: "Checked",
            },
          ],
        },
        {
          id: "student",
          label: "Student Portal",
          roleBadge: "Students",
          headline:
            "Clean online tests, instant scorecards, and clear practice goals.",
          description:
            "Students take timed tests without distractions, see topic-wise results immediately, follow daily practice sheets, and check batch schedules.",
          capabilities: [
            "Smooth online exam experience with auto-saved answers",
            "Instant subject-wise and topic-wise score breakdown",
            "Extra practice sheets for weak topics after every test",
            "View batch timings, attendance, and fee receipts anytime",
          ],
          panelHeader: "Student View",
          mockRows: [
            {
              title: "Sunday Mock Test · JEE Pattern",
              detail: "Timed online exam with saved answers",
              status: "Open",
            },
            {
              title: "Batch Level: A",
              detail: "Updated automatically based on test performance",
              status: "Updated",
            },
            {
              title: "Weak-Topic Practice",
              detail: "Extra questions for Mechanics & Organic Chemistry",
              status: "3 Sheets",
            },
          ],
        },
        {
          id: "parent",
          label: "Parent Portal",
          roleBadge: "Parents & Guardians",
          headline:
            "Peace of mind for parents with clear attendance, marks, and fee receipts.",
          description:
            "Parents log in with mobile OTP to check daily attendance, test scores, upcoming fee due dates, and submit UPI payment details from home.",
          capabilities: [
            "Easy mobile OTP sign-in linked only to their own child",
            "Instant view of daily attendance and batch timings",
            "Submit UPI / bank payment reference and download receipts",
            "Give clear permission before student results are published",
          ],
          panelHeader: "Parent View",
          mockRows: [
            {
              title: "Daily Attendance Update",
              detail: "Check whether your child attended today's classes",
              status: "Present",
            },
            {
              title: "Term 2 Fee Payment",
              detail: "Enter UPI reference number and get your receipt",
              status: "Due",
            },
            {
              title: "Result Sharing Permission",
              detail: "Control permission for topper photos and announcements",
              status: "Saved",
            },
          ],
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "Institute Website Builder",
      websiteHeading:
        "Get your own branded institute website that brings in new admissions",
      websiteDescription:
        "Show your courses, teachers, announcements, and parent-approved student results on a clean website with your own name and logo. Every enquiry goes straight to your admissions list.",
      previewThemeLabel: "Try Colors:",
      liveTag: "Easy Website Editor",
      themes: [
        {
          id: "indigo",
          name: "Royal Indigo",
          institute: "Apex Science Academy",
          slug: "apex-science",
          hex: "#4338ca",
          bgClass: "bg-indigo-600",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Classroom & Online Coaching With Personal Attention",
          heroSubtitle:
            "Check batch timings, meet our teachers, view verified student results, and send an admission enquiry online.",
        },
        {
          id: "emerald",
          name: "Forest Green",
          institute: "Sankalp Medical Prep",
          slug: "sankalp-neet",
          hex: "#047857",
          bgClass: "bg-emerald-700",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Structured Medical Coaching With Weekly Mock Tests",
          heroSubtitle:
            "Check batch timings, meet our teachers, view verified student results, and send an admission enquiry online.",
        },
        {
          id: "slate",
          name: "Classic Dark",
          institute: "Vanguard Career Academy",
          slug: "vanguard-academy",
          hex: "#0f172a",
          bgClass: "bg-slate-900",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Focused Exam Preparation With Regular Parent Updates",
          heroSubtitle:
            "Check batch timings, meet our teachers, view verified student results, and send an admission enquiry online.",
        },
      ],
      websiteBlocks: [
        {
          title: "Course & Batch List",
          desc: "Display exam tracks, eligibility, and timings clearly",
        },
        {
          title: "Teacher Profiles",
          desc: "Highlight your faculty's subjects and experience",
        },
        {
          title: "Approved Toppers",
          desc: "Publish student achievements with parent permission",
        },
      ],
      mobileBadge: "Works On Any Mobile Phone",
      mobileHeading: "Easy for students, parents, and teachers on their phones",
      mobileDescription:
        "No large downloads needed. Everyone opens your institute portal straight on their smartphone browser with big buttons and clear screens.",
      phoneHeaderSub: "Student & Parent Mobile View",
      phoneHeaderTitle: "Today's Summary",
      phoneCards: [
        {
          label: "Morning Attendance",
          title: "Marked Present · Physics Class",
        },
        {
          label: "Practice Sheet",
          title: "Kinematics Practice Sheet Due Tonight",
        },
        {
          label: "Fee Installment",
          title: "Submit UPI Reference or Download Receipt",
        },
      ],
    },
    security: {
      eyebrow: "Privacy & Safety",
      heading: "Your institute's records stay private, separate, and protected",
      subheading:
        "You trust us with student details, exam papers, and fee records. Every institute's workspace is kept strictly private from everyone else.",
      items: [
        {
          title: "Separate Workspace For Every Institute",
          detail:
            "Your institute's information stays separate and protected. Other institutes cannot view or access your students' records or fees.",
        },
        {
          title: "Fair & Secure Online Exams",
          detail:
            "Students take online tests while the system automatically checks their answers and prepares results. Correct answers stay hidden before and during the exam.",
        },
        {
          title: "Private Student Documents & Photos",
          detail:
            "Admission forms, fee payment proofs, and exam photos are stored privately and can only be opened by authorized institute staff.",
        },
        {
          title: "Parent Permission For Student Results",
          detail:
            "Student topper photos and ranks are shared on your public website only after parent permission is recorded.",
        },
        {
          title: "Clear Access Limits For Every Role",
          detail:
            "Directors, counsellors, teachers, students, and parents only see the pages and records meant for them.",
        },
        {
          title: "Complete Record Of Important Actions",
          detail:
            "Every fee approval, scholarship change, and account update is recorded clearly so nothing gets lost or disputed.",
        },
      ],
    },
    pricing: {
      eyebrow: "Simple Pricing",
      heading: "Clear plans with zero extra charges on student fees",
      subheading:
        "Every plan includes your institute portals, fee tracking, and your own institute website. Collect student fees directly into your institute account.",
      monthlyLabel: "Monthly",
      yearlyLabel: "Yearly (Save 2 Months)",
      perMonth: "/ month",
      perYear: "/ year",
      recommended: "Most Popular",
      cta: "Schedule a Free Demo",
      upToStudents: "students included",
      storageLabel: "GB document & photo storage",
      coreFeatures: "Admissions, attendance, practice sheets & UPI fee tracking",
      proctoringFeature: "Online exam camera & focus monitoring",
      customDomainFeature: "Use your own website domain (e.g. youracademy.com)",
      multiBranchFeature: "Multi-branch management & combined reports",
      planNames: {
        starter: "Starter Academy",
        growth: "Growth Institute",
        pro: "Multi-Branch Network",
      },
    },
    faq: {
      eyebrow: "Common Questions",
      heading: "Questions coaching institute Directors ask us",
      subheading:
        "Everything you need to know before booking a walkthrough with our team.",
      items: [
        {
          q: "How quickly can our coaching institute start using InstituteOS?",
          a: "Once we set up your institute workspace during onboarding, your Director account is invited immediately. You can add batches, invite teachers, and publish your website right away.",
        },
        {
          q: "Do parents and students need to download a heavy mobile app?",
          a: "No. InstituteOS works smoothly in any mobile browser on Android and iPhone, so parents and students can open it in seconds without storage issues.",
        },
        {
          q: "Does InstituteOS charge any commission on student fee payments?",
          a: "No. Students and parents pay directly to your institute's UPI ID or bank account and enter the reference number. You verify and approve the receipt with zero commission.",
        },
        {
          q: "Do we get our own coaching website with our institute name?",
          a: "Yes. Every institute gets a customizable website showing your courses, teachers, announcements, and parent-approved topper results, connected straight to your admission enquiries.",
        },
        {
          q: "How does InstituteOS keep online tests fair?",
          a: "Correct answers are never shared with student screens during the exam, timers are controlled automatically, and tab switches or camera checks are recorded for staff review.",
        },
        {
          q: "Can another institute see our students or fee data?",
          a: "Never. Every institute has its own isolated workspace, so your students, enquiries, question papers, and fee records stay completely private.",
        },
      ],
    },
    demo: {
      eyebrow: "Start With A Walkthrough",
      heading: "See how InstituteOS fits your coaching institute",
      subheading:
        "Tell us a little about your institute. Our team will show you a live walkthrough and help set up your institute workspace and Director account.",
      bullets: [
        "Live walkthrough tailored to your batches and exams",
        "Your own institute website and Director login setup",
        "Fee installments, scholarships, and parent portal ready to go",
      ],
      formTitle: "Schedule a Free Demo",
      labels: {
        fullName: "Your Full Name",
        instituteName: "Coaching Institute Name",
        email: "Email Address",
        phone: "Mobile / WhatsApp Number",
        city: "City",
        studentBand: "Number of Students",
        notes: "What would you like to improve first?",
      },
      placeholders: {
        fullName: "e.g., Rajesh Kulkarni",
        instituteName: "e.g., Apex Science Academy",
        email: "director@youracademy.in",
        phone: "+91 98XXXXXXXX",
        city: "e.g., Pune, Kota, Delhi",
        notes: "e.g., Fee tracking, online mock tests, attendance, website...",
      },
      studentBands: {
        under_200: "Up to 200 students",
        "200_1000": "200 – 1,000 students",
        "1000_5000": "1,000 – 5,000 students",
        "5000_plus": "5,000+ students (Multiple branches)",
      },
      errors: {
        fullName: "Please enter your full name.",
        instituteName: "Please enter your institute name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid 10-digit or +91 phone number.",
        genericSubmit: "Could not send your request. Please check your details and try again.",
      },
      submitIdle: "Schedule a Free Demo",
      submitBusy: "Sending Request...",
      submitSuccess:
        "Thank you! Your demo request has been received. Our team will contact you shortly.",
    },
    footer: {
      description:
        "An all-in-one coaching institute platform for admissions, attendance, online tests, scholarships, fees, parent updates, and your own institute website.",
      badge: "Private & Separate Workspace For Every Institute",
      colPlatform: "Platform",
      colAccess: "Get Started",
      copyright: "InstituteOS. All rights reserved.",
      localeNote: "Available in English & हिन्दी",
      ceoLink: "CEO Control Center",
    },
  },
  hi: {
    common: {
      brandSubtitle: "कोचिंग मैनेजमेंट प्लेटफॉर्म",
      scheduleDemo: "फ्री डेमो बुक करें",
      instituteLogin: "इंस्टीट्यूट लॉगिन",
      languageLabel: "भाषा चुनें",
    },
    nav: {
      features: "फीचर्स",
      portals: "पोर्टल",
      security: "सुरक्षा",
      pricing: "प्लान और कीमत",
      faqs: "सवाल-जवाब",
      demo: "डेमो बुक करें",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
    },
    hero: {
      badge: "कोचिंग इंस्टीट्यूट मैनेजमेंट सॉफ्टवेयर और ऐप",
      headline: "अपने पूरे कोचिंग इंस्टीट्यूट को एक ही जगह से चलाएं।",
      subheadline:
        "एडमिशन, स्टूडेंट्स की अटेंडेंस, ऑनलाइन टेस्ट, फीस, स्कॉलरशिप और अपने इंस्टीट्यूट की वेबसाइट — सब कुछ एक ही जगह से आसानी से संभालें।",
      primaryCta: "फ्री डेमो बुक करें",
      secondaryCta: "देखें पोर्टल कैसे काम करते हैं",
      trustPoints: [
        "डायरेक्टर, टीचर, स्टूडेंट और पैरेंट्स के लिए अलग-अलग लॉगिन",
        "आपके इंस्टीट्यूट का पूरा डेटा बिल्कुल प्राइवेट और सुरक्षित",
        "सीधा UPI और बैंक से फीस लें — बिना किसी एक्स्ट्रा चार्ज के",
      ],
    },
    heroPreview: {
      sampleBadge: "सैंपल इंस्टीट्यूट प्रीव्यू",
      sampleUrl: "apex-academy.instituteos.app",
      tabs: {
        director: "डायरेक्टर व्यू",
        admissions: "नए एडमिशन",
        exams: "ऑनलाइन टेस्ट",
        fees: "फीस रिकॉर्ड",
      },
      director: {
        card1Label: "चल रहे बैच",
        card1Value: "12",
        card1Sub: "मेन + 2 ब्रांच",
        card2Label: "स्टूडेंट ग्रुप",
        card2Value: "लेवल A+ से D",
        card2Sub: "टेस्ट स्कोर के हिसाब से",
        card3Label: "फीस रिकॉर्ड",
        card3Value: "UPI और बैंक",
        card3Sub: "वेरिफिकेशन के लिए तैयार",
        panelTitle: "बैच और स्कॉलरशिप की झलक",
        panelTag: "ऑटो-कैलकुलेटेड",
        rows: [
          { band: "टॉप स्कोर (90%+)", label: "टॉप मेरिट स्कॉलरशिप", w: "86%" },
          { band: "अच्छे अंक (75–89%)", label: "गोल्ड मेरिट स्कॉलरशिप", w: "68%" },
          { band: "रेगुलर बैच (60–74%)", label: "टारगेट बैच", w: "52%" },
        ],
      },
      admissions: {
        title: "एडमिशन इन्क्वायरी और फॉलो-अप",
        subtitle: "काउंसलर लिस्ट",
        rows: [
          {
            name: "सैंपल इन्क्वायरी · JEE 2-ईयर बैच",
            code: "ENQ-2026-041",
            stage: "टेस्ट तय है",
            tone: "text-cyan-300 bg-cyan-500/10 border-cyan-500/30",
          },
          {
            name: "सैंपल इन्क्वायरी · NEET टारगेट बैच",
            code: "ENQ-2026-042",
            stage: "स्कॉलरशिप ऑफर",
            tone: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
          },
          {
            name: "सैंपल इन्क्वायरी · क्लास 9 फाउंडेशन",
            code: "ENQ-2026-043",
            stage: "पैरेंट्स की अनुमति बाकी",
            tone: "text-amber-300 bg-amber-500/10 border-amber-500/30",
          },
        ],
      },
      exams: {
        title: "सुरक्षित और निष्पक्ष ऑनलाइन टेस्ट",
        badge: "सही जवाब सुरक्षित",
        card1Title: "कैमरा और स्क्रीन निगरानी",
        card1Desc:
          "टेस्ट की फोटो सिर्फ आपके इंस्टीट्यूट को दिखती हैं और टैब बदलने का रिकॉर्ड सेव होता है।",
        card2Title: "कमज़ोर टॉपिक की एक्स्ट्रा प्रैक्टिस",
        card2Desc:
          "टेस्ट के बाद गलत हुए टॉपिक पर स्टूडेंट्स को तुरंत अलग से प्रैक्टिस सवाल मिलते हैं।",
        footerNote:
          "स्कॉलरशिप की छूट फीस में तभी लागू होती है जब डायरेक्टर उसे मंज़ूरी दें।",
      },
      fees: {
        title: "सीधा UPI और बैंक फीस वेरिफिकेशन",
        badge: "डुप्लीकेट रेफरेंस चेक",
        row1Label: "किस्त 1 · UPI Ref 432910884122",
        row1Status: "अप्रूव हो गई",
        row2Label: "किस्त 2 · बैंक ट्रांसफर रेफरेंस",
        row2Status: "चेक होना बाकी",
        footerLeft: "हर फीस की मंज़ूरी तारीख और स्टाफ के नाम के साथ सेव होती है",
        footerRight: "कोई एक्स्ट्रा फीस नहीं",
      },
    },
    capabilities: {
      eyebrow: "कोचिंग इंस्टीट्यूट के लिए बना",
      heading:
        "रजिस्टर, एक्सेल शीट और अलग-अलग ऐप्स की जगह एक ही आसान सिस्टम अपनाएं",
      subheading:
        "स्टूडेंट की पहली इन्क्वायरी से लेकर उसके फाइनल रिजल्ट और फीस तक — हर काम अपने आप जुड़ा रहता है।",
      items: [
        {
          title: "पूरे इंस्टीट्यूट का मैनेजमेंट",
          tag: "सभी ब्रांच",
          description:
            "एक ही डैशबोर्ड से अपनी सभी ब्रांच, सेशन, विषय, स्टाफ अकाउंट और रोज़ का काम संभालें।",
        },
        {
          title: "एडमिशन और इन्क्वायरी ट्रैकिंग",
          tag: "ज़्यादा एडमिशन",
          description:
            "वेबसाइट से आने वाली हर इन्क्वायरी सेव करें, काउंसलर को फॉलो-अप दें, टेस्ट तय करें और आसानी से एडमिशन पूरा करें।",
        },
        {
          title: "बैच और अटेंडेंस मैनेजमेंट",
          tag: "रोज़ की रिपोर्ट",
          description:
            "सुबह, शाम या रिपीटर बैच बनाएं, कुछ सेकंड में अटेंडेंस लगाएं और पैरेंट्स को तुरंत अपडेट दें।",
        },
        {
          title: "सुरक्षित और निष्पक्ष ऑनलाइन टेस्ट",
          tag: "ऑटो-चेकिंग",
          description:
            "स्टूडेंट्स ऑनलाइन टेस्ट देते हैं और सिस्टम अपने आप कॉपी चेक करके रिजल्ट बनाता है। सही जवाब पूरी तरह सुरक्षित रहते हैं।",
        },
        {
          title: "स्टूडेंट की परफॉर्मेंस रिपोर्ट",
          tag: "साफ रिपोर्ट",
          description:
            "हर विषय के नंबर, सटीकता और बैच रैंक देखें ताकि टीचर्स तुरंत जान सकें कि किस स्टूडेंट को मदद चाहिए।",
        },
        {
          title: "स्कॉलरशिप और एक्स्ट्रा प्रैक्टिस",
          tag: "बेहतर रिजल्ट",
          description:
            "नंबरों के हिसाब से बैच बनाएं, डायरेक्टर की मंज़ूरी से स्कॉलरशिप दें और कमज़ोर टॉपिक पर अलग प्रैक्टिस शीट भेजें।",
        },
        {
          title: "फीस और पेमेंट मैनेजमेंट",
          tag: "सीधा UPI / बैंक",
          description:
            "फीस की किस्तें सेट करें, सीधे अपने इंस्टीट्यूट के UPI या बैंक खाते में पेमेंट लें, रेफरेंस चेक करें और रसीद दें।",
        },
        {
          title: "English और हिन्दी में आसान",
          tag: "सबके लिए सरल",
          description:
            "इस तरह बनाया गया है कि डायरेक्टर, स्टाफ, टीचर, पैरेंट्स और स्टूडेंट्स बिना किसी ट्रेनिंग के इसे चला सकें।",
        },
      ],
    },
    portals: {
      eyebrow: "चार अलग-अलग लॉगिन",
      heading: "इंस्टीट्यूट के हर व्यक्ति के लिए साफ और आसान पोर्टल",
      subheading:
        "हर किसी को सिर्फ वही जानकारी दिखती है जो उसके काम की है — डायरेक्टर के पास पूरा कंट्रोल, टीचर्स के पास पढ़ाई और पैरेंट्स को हर अपडेट।",
      statusTag: "रोल के हिसाब से सुरक्षित",
      items: [
        {
          id: "director",
          label: "डायरेक्टर डैशबोर्ड",
          roleBadge: "इंस्टीट्यूट ओनर • डायरेक्टर",
          headline:
            "एडमिशन, बैच, टीचर्स, फीस और हर ब्रांच पर पूरा कंट्रोल।",
          description:
            "स्कॉलरशिप को मंज़ूरी दें, स्टूडेंट्स की UPI व बैंक फीस चेक करें, अपनी वेबसाइट अपडेट करें और हर ब्रांच की प्रगति देखें।",
          capabilities: [
            "सभी ब्रांच, एकेडमिक सेशन और बैच एक जगह संभालें",
            "UPI / बैंक पेमेंट वेरिफाई करें और डिजिटल रसीद जारी करें",
            "फीस छूट से पहले मेरिट स्कॉलरशिप रिव्यू और अप्रूव करें",
            "अपने इंस्टीट्यूट की वेबसाइट, कोर्स, टीचर और रिजल्ट अपडेट करें",
          ],
          panelHeader: "डायरेक्टर के रोज़ के काम",
          mockRows: [
            {
              title: "स्कॉलरशिप अप्रूवल लिस्ट",
              detail: "फीस छूट देने से पहले टॉप स्कोर करने वाले स्टूडेंट्स देखें",
              status: "अप्रूवल बाकी",
            },
            {
              title: "फीस पेमेंट वेरिफिकेशन",
              detail: "UPI रेफरेंस नंबर जांचें और पक्की रसीद जारी करें",
              status: "रिकॉर्ड सेव",
            },
            {
              title: "इंस्टीट्यूट वेबसाइट अपडेट",
              detail: "कोर्स, टीचर्स की जानकारी और अप्रूव्ड रिजल्ट लाइव",
              status: "लाइव है",
            },
          ],
        },
        {
          id: "teacher",
          label: "टीचर पोर्टल",
          roleBadge: "टीचर्स • मेंटर्स",
          headline:
            "कागज़ी काम कम करें और स्टूडेंट्स को आगे बढ़ाने पर ध्यान दें।",
          description:
            "कुछ सेकंड में क्लास अटेंडेंस लें, टेस्ट पेपर बनाएं, रोज़ाना प्रैक्टिस शीट भेजें और देखें कि किस टॉपिक में बच्चे अटक रहे हैं।",
          capabilities: [
            "हर बैच की रोज़ की अटेंडेंस तुरंत दर्ज करें",
            "विषय, टॉपिक और कठिनाई के हिसाब से सवाल सेव करें",
            "प्रैक्टिस शीट भेजें और देखें किसने होमवर्क जमा किया",
            "कमज़ोर टॉपिक पहचान कर अलग प्रैक्टिस प्लान बनाएं",
          ],
          panelHeader: "टीचर के रोज़ के काम",
          mockRows: [
            {
              title: "सुबह की फिजिक्स अटेंडेंस",
              detail: "20 सेकंड में दर्ज और पैरेंट्स को तुरंत दिखाई दी",
              status: "पूरा हुआ",
            },
            {
              title: "कमज़ोर टॉपिक के लिए प्रैक्टिस शीट",
              detail: "Electrostatics में कम नंबर लाने वाले स्टूडेंट्स को भेजी गई",
              status: "चालू है",
            },
            {
              title: "टेस्ट निगरानी रिपोर्ट",
              detail: "टैब बदलने या टेस्ट फोटो की रिपोर्ट जांचें",
              status: "चेक किया गया",
            },
          ],
        },
        {
          id: "student",
          label: "स्टूडेंट पोर्टल",
          roleBadge: "स्टूडेंट्स",
          headline:
            "बिना परेशानी के ऑनलाइन टेस्ट, तुरंत रिजल्ट और साफ प्रैक्टिस प्लान।",
          description:
            "स्टूडेंट्स समयबद्ध ऑनलाइन टेस्ट देते हैं, हर विषय का रिजल्ट तुरंत देखते हैं, प्रैक्टिस शीट हल करते हैं और बैच टाइमिंग देखते हैं।",
          capabilities: [
            "आसान ऑनलाइन टेस्ट स्क्रीन जिसमें जवाब अपने आप सेव होते हैं",
            "हर विषय और टॉपिक के हिसाब से तुरंत स्कोर रिपोर्ट",
            "गलत हुए टॉपिक पर टेस्ट के बाद अलग प्रैक्टिस सवाल",
            "बैच शेड्यूल, अटेंडेंस और फीस की रसीद कभी भी देखें",
          ],
          panelHeader: "स्टूडेंट स्क्रीन",
          mockRows: [
            {
              title: "संडे मॉक टेस्ट · JEE पैटर्न",
              detail: "सेव होने वाले जवाबों के साथ समयबद्ध ऑनलाइन टेस्ट",
              status: "खुला है",
            },
            {
              title: "बैच लेवल: A",
              detail: "टेस्ट परफॉर्मेंस के हिसाब से अपने आप अपडेट",
              status: "अपडेटेड",
            },
            {
              title: "कमज़ोर टॉपिक की प्रैक्टिस",
              detail: "Mechanics और Organic Chemistry के एक्स्ट्रा सवाल",
              status: "3 शीट",
            },
          ],
        },
        {
          id: "parent",
          label: "पैरेंट पोर्टल",
          roleBadge: "पैरेंट्स और अभिभावक",
          headline:
            "रोज़ की अटेंडेंस, नंबर और फीस रसीद की पूरी जानकारी — सीधे फोन पर।",
          description:
            "पैरेंट्स मोबाइल OTP से लॉगिन करके अपने बच्चे की अटेंडेंस, टेस्ट के नंबर, फीस की अगली तारीख और UPI पेमेंट की जानकारी घर बैठे देख सकते हैं।",
          capabilities: [
            "आसान मोबाइल OTP लॉगिन — सिर्फ अपने बच्चे की जानकारी दिखती है",
            "रोज़ की क्लास अटेंडेंस और बैच टाइमिंग की साफ जानकारी",
            "घर बैठे UPI / बैंक रेफरेंस नंबर डालें और रसीद डाउनलोड करें",
            "बच्चे का रिजल्ट वेबसाइट पर दिखाने से पहले साफ अनुमति दें",
          ],
          panelHeader: "पैरेंट स्क्रीन",
          mockRows: [
            {
              title: "आज की अटेंडेंस",
              detail: "तुरंत देखें कि आपका बच्चा आज क्लास में आया या नहीं",
              status: "उपस्थित",
            },
            {
              title: "टर्म 2 फीस पेमेंट",
              detail: "UPI रेफरेंस नंबर भरें और रसीद डाउनलोड करें",
              status: "बाकी है",
            },
            {
              title: "रिजल्ट शेयर करने की अनुमति",
              detail: "टॉपर फोटो और नाम दिखाने की अनुमति कंट्रोल करें",
              status: "सेव है",
            },
          ],
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "इंस्टीट्यूट वेबसाइट बिल्डर",
      websiteHeading:
        "अपने इंस्टीट्यूट के नाम और लोगो वाली वेबसाइट पाएं — जो नए एडमिशन लाए",
      websiteDescription:
        "अपने कोर्स, टीचर्स, जरूरी सूचनाएं और पैरेंट्स की अनुमति वाले टॉपर रिजल्ट एक सुंदर वेबसाइट पर दिखाएं। वेबसाइट से आने वाली हर इन्क्वायरी सीधे आपकी एडमिशन लिस्ट में जुड़ती है।",
      previewThemeLabel: "रंग बदलकर देखें:",
      liveTag: "आसान वेबसाइट एडिटर",
      themes: [
        {
          id: "indigo",
          name: "रॉयल इंडिगो",
          institute: "Apex Science Academy",
          slug: "apex-science",
          hex: "#4338ca",
          bgClass: "bg-indigo-600",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "सही मार्गदर्शन के साथ क्लासरूम और ऑनलाइन कोचिंग",
          heroSubtitle:
            "बैच का समय देखें, हमारे टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
        {
          id: "emerald",
          name: "फॉरेस्ट ग्रीन",
          institute: "Sankalp Medical Prep",
          slug: "sankalp-neet",
          hex: "#047857",
          bgClass: "bg-emerald-700",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "नियमित मॉक टेस्ट के साथ NEET की पक्की तैयारी",
          heroSubtitle:
            "बैच का समय देखें, हमारे टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
        {
          id: "slate",
          name: "क्लासिक डार्क",
          institute: "Vanguard Career Academy",
          slug: "vanguard-academy",
          hex: "#0f172a",
          bgClass: "bg-slate-900",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "पैरेंट्स अपडेट्स के साथ फोकस्ड एग्जाम तैयारी",
          heroSubtitle:
            "बैच का समय देखें, हमारे टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
      ],
      websiteBlocks: [
        {
          title: "कोर्स और बैच की जानकारी",
          desc: "एग्जाम, योग्यता और बैच का समय साफ दिखाएं",
        },
        {
          title: "टीचर्स का परिचय",
          desc: "अपनी फैकल्टी का विषय और अनुभव दिखाएं",
        },
        {
          title: "अनुमति वाले टॉपर रिजल्ट",
          desc: "पैरेंट्स की अनुमति के बाद ही रिजल्ट दिखाएं",
        },
      ],
      mobileBadge: "हर मोबाइल फोन पर चलता है",
      mobileHeading:
        "स्टूडेंट्स, पैरेंट्स और टीचर्स के लिए मोबाइल पर चलाना बेहद आसान",
      mobileDescription:
        "भारी ऐप डाउनलोड करने की ज़रूरत नहीं। हर कोई अपने मोबाइल के ब्राउज़र में बड़े बटन और साफ स्क्रीन के साथ पूरा पोर्टल आसानी से चला सकता है।",
      phoneHeaderSub: "स्टूडेंट और पैरेंट मोबाइल व्यू",
      phoneHeaderTitle: "आज की जानकारी",
      phoneCards: [
        {
          label: "सुबह की अटेंडेंस",
          title: "उपस्थित दर्ज · फिजिक्स क्लास",
        },
        {
          label: "प्रैक्टिस शीट",
          title: "Kinematics की प्रैक्टिस शीट आज रात तक जमा करें",
        },
        {
          label: "फीस किस्त",
          title: "UPI रेफरेंस नंबर डालें या रसीद डाउनलोड करें",
        },
      ],
    },
    security: {
      eyebrow: "डेटा सुरक्षा और गोपनीयता",
      heading: "आपके इंस्टीट्यूट की हर जानकारी अलग, प्राइवेट और सुरक्षित रहती है",
      subheading:
        "स्टूडेंट्स का डेटा, टेस्ट पेपर और फीस का हिसाब सबसे कीमती होता है। हर इंस्टीट्यूट का रिकॉर्ड दूसरों से पूरी तरह अलग और सुरक्षित रखा जाता है।",
      items: [
        {
          title: "हर इंस्टीट्यूट का डेटा पूरी तरह अलग",
          detail:
            "आपके इंस्टीट्यूट की जानकारी अलग और सुरक्षित रहती है। कोई दूसरा इंस्टीट्यूट आपके स्टूडेंट्स या फीस का डेटा नहीं देख सकता।",
        },
        {
          title: "पेपर और सही जवाब पूरी तरह सुरक्षित",
          detail:
            "स्टूडेंट्स ऑनलाइन टेस्ट देते हैं और सिस्टम अपने आप कॉपी चेक करता है। परीक्षा से पहले या बीच में सही जवाब किसी को नहीं दिखते।",
        },
        {
          title: "डॉक्यूमेंट और फोटो पूरी तरह प्राइवेट",
          detail:
            "एडमिशन डॉक्यूमेंट, फीस की रसीदें और टेस्ट की फोटो प्राइवेट रहते हैं और सिर्फ इंस्टीट्यूट के अधिकृत स्टाफ को दिखते हैं।",
        },
        {
          title: "रिजल्ट दिखाने से पहले पैरेंट्स की अनुमति",
          detail:
            "किसी भी स्टूडेंट का नाम या फोटो वेबसाइट पर तभी पब्लिश होता है जब पैरेंट्स की अनुमति दर्ज हो।",
        },
        {
          title: "हर स्टाफ के लिए साफ दायरा",
          detail:
            "डायरेक्टर, काउंसलर, टीचर, स्टूडेंट और पैरेंट्स सिर्फ वही पेज देख सकते हैं जो उनके रोल के लिए तय हैं।",
        },
        {
          title: "हर ज़रूरी काम का पक्का रिकॉर्ड",
          detail:
            "फीस अप्रूवल, स्कॉलरशिप बदलाव और अकाउंट अपडेट तारीख के साथ सेव होते हैं ताकि कोई उलझन न रहे।",
        },
      ],
    },
    pricing: {
      eyebrow: "आसान प्लान और कीमत",
      heading: "साफ प्लान — स्टूडेंट फीस लेने पर कोई एक्स्ट्रा कमीशन नहीं",
      subheading:
        "हर प्लान में आपके इंस्टीट्यूट के चारों पोर्टल, फीस रिकॉर्ड और आपकी खुद की वेबसाइट शामिल है। फीस सीधे आपके अपने बैंक या UPI में आती है।",
      monthlyLabel: "महीने का प्लान",
      yearlyLabel: "सालाना (2 महीने की बचत)",
      perMonth: "/ महीना",
      perYear: "/ साल",
      recommended: "सबसे लोकप्रिय",
      cta: "फ्री डेमो बुक करें",
      upToStudents: "स्टूडेंट्स तक",
      storageLabel: "GB डॉक्यूमेंट और फोटो स्टोरेज",
      coreFeatures: "एडमिशन, अटेंडेंस, प्रैक्टिस शीट और UPI फीस रिकॉर्ड",
      proctoringFeature: "ऑनलाइन टेस्ट में कैमरा और स्क्रीन निगरानी",
      customDomainFeature: "अपना खुद का वेबसाइट डोमेन (जैसे youracademy.com)",
      multiBranchFeature: "एक से ज़्यादा ब्रांच और कम्बाइंड रिपोर्ट",
      planNames: {
        starter: "स्टार्टर एकेडमी",
        growth: "ग्रोथ इंस्टीट्यूट",
        pro: "मल्टी-ब्रांच नेटवर्क",
      },
    },
    faq: {
      eyebrow: "अक्सर पूछे जाने वाले सवाल",
      heading: "कोचिंग डायरेक्टर्स के आम सवाल और उनके सीधे जवाब",
      subheading:
        "फ्री डेमो बुक करने से पहले जानें कि InstituteOS आपके इंस्टीट्यूट में कैसे काम करता है।",
      items: [
        {
          q: "हमारा कोचिंग इंस्टीट्यूट InstituteOS कितने दिनों में शुरू कर सकता है?",
          a: "ऑनबोर्डिंग के दौरान आपका इंस्टीट्यूट स्पेस तैयार होते ही डायरेक्टर का अकाउंट शुरू हो जाता है। आप तुरंत बैच बना सकते हैं, टीचर्स जोड़ सकते हैं और वेबसाइट लाइव कर सकते हैं।",
        },
        {
          q: "क्या पैरेंट्स और स्टूडेंट्स को कोई भारी ऐप डाउनलोड करना होगा?",
          a: "नहीं। InstituteOS हर Android और iPhone के मोबाइल ब्राउज़र में तेज़ी से चलता है, इसलिए फोन में जगह भरने की समस्या नहीं होती।",
        },
        {
          q: "क्या स्टूडेंट्स की फीस लेने पर कोई कमीशन या गेटवे चार्ज लगता है?",
          a: "बिल्कुल नहीं। स्टूडेंट्स और पैरेंट्स सीधे आपके इंस्टीट्यूट के UPI ID या बैंक अकाउंट में फीस भेजते हैं और रेफरेंस नंबर डालते हैं। आप बिना किसी कमीशन के रसीद अप्रूव करते हैं।",
        },
        {
          q: "क्या हमें अपने इंस्टीट्यूट के नाम और लोगो वाली वेबसाइट मिलेगी?",
          a: "हाँ। हर इंस्टीट्यूट को अपनी अलग वेबसाइट मिलती है जिस पर आपके कोर्स, टीचर्स, सूचनाएं और पैरेंट्स की अनुमति वाले टॉपर रिजल्ट दिखते हैं।",
        },
        {
          q: "ऑनलाइन टेस्ट में नकल रोकने के लिए क्या इंतज़ाम हैं?",
          a: "टेस्ट के दौरान सही जवाब स्टूडेंट की स्क्रीन पर कभी नहीं आते, टाइमर अपने आप चलता है और टैब बदलने या कैमरा चेक का रिकॉर्ड स्टाफ के पास सेव होता है।",
        },
        {
          q: "क्या कोई दूसरा कोचिंग इंस्टीट्यूट हमारे स्टूडेंट्स या फीस का डेटा देख सकता है?",
          a: "कभी नहीं। हर इंस्टीट्यूट का डेटा पूरी तरह अलग और सुरक्षित रहता है, इसलिए आपके स्टूडेंट्स, टेस्ट और फीस की जानकारी सिर्फ आपके पास रहती है।",
        },
      ],
    },
    demo: {
      eyebrow: "लाइव डेमो देखें",
      heading: "देखें कि InstituteOS आपके इंस्टीट्यूट के लिए कैसे काम करेगा",
      subheading:
        "अपने कोचिंग इंस्टीट्यूट के बारे में थोड़ी जानकारी दें। हमारी टीम आपको लाइव डेमो दिखाएगी और आपका इंस्टीट्यूट अकाउंट शुरू करने में मदद करेगी।",
      bullets: [
        "आपके बैच और एग्जाम पैटर्न के हिसाब से लाइव डेमो",
        "आपके इंस्टीट्यूट की वेबसाइट और डायरेक्टर लॉगिन का सेटअप",
        "फीस किस्तें, स्कॉलरशिप और पैरेंट पोर्टल पूरी तरह तैयार",
      ],
      formTitle: "फ्री डेमो बुक करें",
      labels: {
        fullName: "आपका पूरा नाम",
        instituteName: "कोचिंग इंस्टीट्यूट का नाम",
        email: "ईमेल पता",
        phone: "मोबाइल / WhatsApp नंबर",
        city: "शहर",
        studentBand: "कुल स्टूडेंट्स की संख्या",
        notes: "आप सबसे पहले क्या बेहतर करना चाहते हैं?",
      },
      placeholders: {
        fullName: "जैसे: राजेश कुलकर्णी",
        instituteName: "जैसे: अपेक्स साइंस एकेडमी",
        email: "director@youracademy.in",
        phone: "+91 98XXXXXXXX",
        city: "जैसे: पुणे, कोटा, दिल्ली",
        notes: "जैसे: फीस रिकॉर्ड, ऑनलाइन टेस्ट, अटेंडेंस, वेबसाइट...",
      },
      studentBands: {
        under_200: "200 स्टूडेंट्स तक",
        "200_1000": "200 – 1,000 स्टूडेंट्स",
        "1000_5000": "1,000 – 5,000 स्टूडेंट्स",
        "5000_plus": "5,000+ स्टूडेंट्स (कई ब्रांच)",
      },
      errors: {
        fullName: "कृपया अपना पूरा नाम लिखें।",
        instituteName: "कृपया अपने इंस्टीट्यूट का नाम लिखें।",
        email: "कृपया सही ईमेल पता लिखें।",
        phone: "कृपया सही मोबाइल नंबर लिखें।",
        genericSubmit: "अनुरोध भेजा नहीं जा सका। कृपया जानकारी जांचकर दोबारा कोशिश करें।",
      },
      submitIdle: "फ्री डेमो बुक करें",
      submitBusy: "भेजा जा रहा है...",
      submitSuccess:
        "धन्यवाद! आपका डेमो अनुरोध मिल गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।",
    },
    footer: {
      description:
        "कोचिंग इंस्टीट्यूट के एडमिशन, अटेंडेंस, ऑनलाइन टेस्ट, स्कॉलरशिप, फीस, पैरेंट अपडेट्स और आपकी खुद की वेबसाइट के लिए एक आसान प्लेटफॉर्म।",
      badge: "हर इंस्टीट्यूट के लिए अलग और सुरक्षित सिस्टम",
      colPlatform: "प्लेटफॉर्म",
      colAccess: "शुरू करें",
      copyright: "InstituteOS. सर्वाधिकार सुरक्षित।",
      localeNote: "English और हिन्दी में उपलब्ध",
      ceoLink: "CEO कंट्रोल सेंटर",
    },
  },
};

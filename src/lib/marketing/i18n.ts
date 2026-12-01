export type MarketingLocale = "en" | "hi";

export interface MarketingCopy {
  common: {
    brandSubtitle: string;
    scheduleDemo: string;
    instituteLogin: string;
    languageLabel: string;
    sampleDataBadge: string;
    plannedBadge: string;
    availableBadge: string;
  };
  nav: {
    command: string;
    connected: string;
    finance: string;
    pricing: string;
    faqs: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    photoAlt: string;
    photoCaptionTitle: string;
    photoCaptionSub: string;
    browserTitle: string;
    sidebarItems: string[];
    kpis: { label: string; value: string; note: string }[];
    chartTitle: string;
    chartMonths: { label: string; value: number }[];
    feedTitle: string;
    feedRows: { actor: string; detail: string; time: string }[];
  };
  directorCommand: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photoCaption: string;
    bullets: string[];
    tabs: {
      id: "admissions" | "attendance" | "scholarships" | "branches";
      label: string;
      calloutTitle: string;
      calloutDetail: string;
      rows: { col1: string; col2: string; col3: string; badge: string }[];
    }[];
  };
  connectedRoles: {
    eyebrow: string;
    heading: string;
    subheading: string;
    roles: {
      id: "director" | "management" | "teacher" | "student" | "parent";
      title: string;
      roleTag: string;
      summary: string;
      screenTitle: string;
      actions: string[];
      previewRows: { title: string; detail: string; status: string }[];
    }[];
  };
  finance: {
    eyebrow: string;
    heading: string;
    subheading: string;
    bullets: string[];
    windowTitle: string;
    cards: { label: string; value: string; sub: string }[];
    chartTitle: string;
    months: { label: string; paid: number; pending: number }[];
    paidLegend: string;
    pendingLegend: string;
    queueTitle: string;
    queueRows: {
      student: string;
      installment: string;
      ref: string;
      amount: string;
      status: string;
    }[];
  };
  staff: {
    eyebrow: string;
    heading: string;
    subheading: string;
    bullets: string[];
    windowTitle: string;
    addButtonLabel: string;
    columns: [string, string, string, string];
    rows: {
      name: string;
      role: string;
      responsibility: string;
      branch: string;
      status: string;
    }[];
  };
  parentStudent: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photoAlt: string;
    photoCaption: string;
    parentTab: string;
    studentTab: string;
    parentScreen: {
      header: string;
      sub: string;
      attendanceLabel: string;
      attendanceSummary: string;
      days: { day: string; status: "P" | "A" }[];
      marksTitle: string;
      marks: { exam: string; score: string; trend: string }[];
      remarkTitle: string;
      remarkQuote: string;
      remarkBy: string;
      homeworkTitle: string;
      homeworks: { name: string; state: string }[];
      feeTitle: string;
      feeDetail: string;
      feePaid: string;
    };
    studentScreen: {
      header: string;
      badge: string;
      examCardTitle: string;
      examCardName: string;
      examCardMeta: string;
      progressTitle: string;
      scores: { label: string; pct: number }[];
      practiceTitle: string;
      practices: { name: string; tag: string }[];
      noteTitle: string;
      noteText: string;
    };
  };
  teacher: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photoAlt: string;
    photoCaption: string;
    bullets: string[];
    windowTitle: string;
    batches: string[];
    attendanceTitle: string;
    attendanceList: { name: string; status: string }[];
    dppTitle: string;
    dppSummary: string;
    remedialTitle: string;
    remedialRows: { name: string; gap: string; plan: string }[];
  };
  workflow: {
    eyebrow: string;
    heading: string;
    subheading: string;
    playLabel: string;
    pauseLabel: string;
    steps: {
      stepNumber: string;
      actor: string;
      title: string;
      detail: string;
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
    mobileLabel: string;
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
      brandSubtitle: "Institute Control Platform",
      scheduleDemo: "Schedule a Free Demo",
      instituteLogin: "Institute Login",
      languageLabel: "Choose language",
      sampleDataBadge: "Demonstration Preview",
      plannedBadge: "Planned",
      availableBadge: "Available",
    },
    nav: {
      command: "Director Control",
      connected: "5 Roles",
      finance: "Fee Tracking",
      pricing: "Pricing",
      faqs: "FAQs",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      badge: "For Coaching Institutes & Schools",
      headline: "Your Entire Institute. Under One Control.",
      subheadline:
        "Manage students, staff, attendance, fees and academic operations from one connected platform. Spend less time coordinating and more time growing your institute.",
      primaryCta: "Schedule a Free Demo",
      secondaryCta: "See Director Command Center",
      photoAlt: "Coaching institute Director reviewing institute operations at his office desk",
      photoCaptionTitle: "Built for Institute Directors",
      photoCaptionSub: "Clear visibility without chasing registers or staff",
      browserTitle: "apex-academy.instituteos.app — Director Overview",
      sidebarItems: [
        "Overview",
        "Admissions",
        "Batches & Attendance",
        "Fees & UPI",
        "Online Tests",
        "Staff & Roles",
        "Website",
      ],
      kpis: [
        { label: "Total Students", value: "486", note: "8 active batches" },
        { label: "Today's Attendance", value: "93.2%", note: "Marked by faculty" },
        { label: "Fees Collected", value: "₹6,42,000", note: "84.9% of billed dues" },
        { label: "Pending Dues", value: "₹1,14,000", note: "42 parent reminders" },
      ],
      chartTitle: "Monthly Fee Collection Trend (Sample Workspace)",
      chartMonths: [
        { label: "Jul", value: 52 },
        { label: "Aug", value: 64 },
        { label: "Sep", value: 73 },
        { label: "Oct", value: 84 },
        { label: "Nov", value: 92 },
      ],
      feedTitle: "Operational Updates",
      feedRows: [
        { actor: "Admissions", detail: "5 new enquiries assigned to counsellors", time: "10m ago" },
        { actor: "Fee Desk", detail: "Term 2 UPI payment verified & receipt issued", time: "24m ago" },
        { actor: "Physics Batch A", detail: "Morning attendance marked (41 / 43 present)", time: "1h ago" },
      ],
    },
    directorCommand: {
      eyebrow: "The Director's Command Center",
      heading: "Know What's Happening Across Your Institute. Without Chasing Updates.",
      subheading:
        "Stop asking three different staff members for today's attendance, new admissions, and pending fees. Inspect every key operation in one organized screen.",
      photoCaption: "One clear view of admissions, attendance, staff duties, and institute revenue.",
      bullets: [
        "See total student strength, active batches, and new admission stages immediately.",
        "Track daily attendance, fee collections, and pending parent payments without paper registers.",
        "Approve merit scholarships and publish website updates with complete accountability.",
      ],
      tabs: [
        {
          id: "admissions",
          label: "Strength & Admissions",
          calloutTitle: "Track every enquiry from website form to enrolled student",
          calloutDetail:
            "Counsellors log follow-ups, schedule admission tests, and convert enquiries straight into batches.",
          rows: [
            { col1: "Aarav Verma", col2: "JEE 2-Year", col3: "Test Scheduled", badge: "ENQ-2026-041" },
            { col1: "Ananya Patil", col2: "NEET Target", col3: "Scholarship Offered", badge: "ENQ-2026-042" },
            { col1: "Kabir Joshi", col2: "Class 10 Foundation", col3: "Enrolled", badge: "ADM-1084" },
          ],
        },
        {
          id: "attendance",
          label: "Batch Attendance",
          calloutTitle: "Monitor daily batch attendance across branches",
          calloutDetail:
            "Faculty mark session attendance in seconds while Directors and parents see presence immediately.",
          rows: [
            { col1: "JEE Morning A", col2: "Main Campus", col3: "41 / 43 Present", badge: "95.3%" },
            { col1: "NEET Target B", col2: "Main Campus", col3: "36 / 39 Present", badge: "92.3%" },
            { col1: "Class 9 Foundation", col2: "West Branch", col3: "28 / 31 Present", badge: "90.3%" },
          ],
        },
        {
          id: "scholarships",
          label: "Scholarships & Leveling",
          calloutTitle: "Approve merit fee waivers before invoices update",
          calloutDetail:
            "Automatic placement bands (A+ to D) and scholarship slabs require Director sign-off.",
          rows: [
            { col1: "Meera Kulkarni", col2: "96% Entrance Score", col3: "Merit Platinum (75%)", badge: "Approved" },
            { col1: "Rohan Nair", col2: "88% Entrance Score", col3: "Merit Gold (50%)", badge: "Pending Review" },
            { col1: "Diya Shah", col2: "79% Entrance Score", col3: "Merit Silver (25%)", badge: "Approved" },
          ],
        },
        {
          id: "branches",
          label: "Branches & Notices",
          calloutTitle: "Keep every branch aligned with shared notices",
          calloutDetail:
            "Publish admission announcements, holiday alerts, and scholarship dates across campuses.",
          rows: [
            { col1: "Main Campus", col2: "12 Batches", col3: "340 Students", badge: "Active" },
            { col1: "West Branch", col2: "5 Batches", col3: "146 Students", badge: "Active" },
            { col1: "Sunday Scholarship Test", col2: "All Campuses", col3: "Published to Website", badge: "Live" },
          ],
        },
      ],
    },
    connectedRoles: {
      eyebrow: "Your Institute, Finally Connected",
      heading: "Five dedicated portals working together automatically",
      subheading:
        "When your management desk enrolls a student or a teacher saves attendance and marks, everyone who needs to know sees the update immediately.",
      roles: [
        {
          id: "director",
          title: "Director",
          roleTag: "Full Oversight",
          summary: "Controls branches, fee approvals, scholarships & staff roles",
          screenTitle: "Director Control Portal",
          actions: [
            "Monitor strength, collections, and branch operations",
            "Approve merit scholarships and website updates",
            "Assign clear responsibilities to staff & teachers",
          ],
          previewRows: [
            { title: "Institute Overview", detail: "486 students · ₹6.42L collected", status: "Live" },
            { title: "Scholarship Queue", detail: "2 merit slabs awaiting Director sign-off", status: "Review" },
            { title: "Website Version", detail: "Courses, faculty & approved toppers published", status: "Published" },
          ],
        },
        {
          id: "management",
          title: "Management Team",
          roleTag: "Operations & CRM",
          summary: "Handles enquiries, admissions, and fee verification",
          screenTitle: "Management & Counsellor Desk",
          actions: [
            "Follow up on website enquiries with tracking codes",
            "Convert admitted students into batches & fee plans",
            "Verify student UPI / bank references and issue receipts",
          ],
          previewRows: [
            { title: "Enquiry Pipeline", detail: "18 active leads · 5 tests scheduled", status: "Active" },
            { title: "UPI Verification", detail: "UTR 432910884122 checked against invoice", status: "Verified" },
            { title: "Guardian Consent", detail: "Proctoring & result consent recorded", status: "Saved" },
          ],
        },
        {
          id: "teacher",
          title: "Teachers",
          roleTag: "Classroom & Exams",
          summary: "Marks attendance, assigns DPPs, and creates tests",
          screenTitle: "Faculty Workspace",
          actions: [
            "Mark daily batch attendance in one click",
            "Build subject/topic question banks & timed exams",
            "Assign practice sheets (DPPs) and remedial plans",
          ],
          previewRows: [
            { title: "Batch Attendance", detail: "JEE Morning A saved in 20 seconds", status: "Done" },
            { title: "Question Bank", detail: "Physics & Chemistry items tagged by topic", status: "Ready" },
            { title: "Remedial Plan", detail: "Extra Kinematics practice sent to weak cohort", status: "Assigned" },
          ],
        },
        {
          id: "student",
          title: "Students",
          roleTag: "Tests & Growth",
          summary: "Takes online tests, views scorecards & practices",
          screenTitle: "Student Learning Portal",
          actions: [
            "Attempt timed tests with protected answer keys",
            "Inspect topic-wise score breakdowns & batch level",
            "Complete assigned DPPs and check fee receipts",
          ],
          previewRows: [
            { title: "Sunday Mock Test", detail: "90 mins · Camera monitoring enabled", status: "Open" },
            { title: "Score & Level", detail: "Level A · Weak topics highlighted", status: "Updated" },
            { title: "Daily Practice (DPP)", detail: "Organic Chemistry Sheet #11 due tonight", status: "Pending" },
          ],
        },
        {
          id: "parent",
          title: "Parents",
          roleTag: "Home Visibility",
          summary: "Checks attendance, marks, and pays fees from home",
          screenTitle: "Parent Portal",
          actions: [
            "Log in securely via mobile OTP linked to their child",
            "Check daily attendance, exam scores & fee dues",
            "Submit UPI payment proof and manage consent",
          ],
          previewRows: [
            { title: "Attendance Alert", detail: "Present in today's morning Physics batch", status: "Present" },
            { title: "Test Result", detail: "84 / 100 in Physics Unit Test 3 (+9%)", status: "Viewed" },
            { title: "Term 2 Fee", detail: "Direct UPI reference submitted", status: "Receipt Ready" },
          ],
        },
      ],
    },
    finance: {
      eyebrow: "Complete Financial Visibility",
      heading: "Know Your Numbers. Stay Ahead of Your Collections.",
      subheading:
        "See exactly how much fee is collected, how much is pending, and which UPI or bank payments are waiting for verification — with zero payment gateway commission.",
      bullets: [
        "Set course fee plans and multi-installment schedules per student.",
        "Collect directly into your institute UPI ID or bank account and check duplicate UTR references automatically.",
        "Track collection trends, upcoming due dates, and issue verified receipts.",
      ],
      windowTitle: "Financial & Fee Collection Overview",
      cards: [
        { label: "Total Fee Collection", value: "₹6,42,000", sub: "Across 148 invoices" },
        { label: "Pending Dues", value: "₹1,14,000", sub: "24 upcoming installments" },
        { label: "Collection Rate", value: "84.9%", sub: "+6.2% vs last month" },
      ],
      chartTitle: "Paid vs Pending Collections (Monthly Trend)",
      months: [
        { label: "Jul", paid: 66, pending: 24 },
        { label: "Aug", paid: 72, pending: 20 },
        { label: "Sep", paid: 78, pending: 17 },
        { label: "Oct", paid: 85, pending: 14 },
        { label: "Nov", paid: 92, pending: 11 },
      ],
      paidLegend: "Collected",
      pendingLegend: "Pending",
      queueTitle: "Recent Payment Verification Ledger",
      queueRows: [
        {
          student: "Aarav Sharma",
          installment: "Term 2 · Arjuna JEE",
          ref: "UPI Ref 432910884122",
          amount: "₹25,000",
          status: "Pending Check",
        },
        {
          student: "Ananya Patil",
          installment: "Admission · Sankalp NEET",
          ref: "NEFT Ref HDFC902184",
          amount: "₹45,000",
          status: "Receipt Issued",
        },
        {
          student: "Kabir Joshi",
          installment: "Term 1 · Foundation",
          ref: "UPI Ref 432901129844",
          amount: "₹18,000",
          status: "Receipt Issued",
        },
      ],
    },
    staff: {
      eyebrow: "Keep Your Team Organized",
      heading: "Assign clear responsibilities to every staff member and teacher",
      subheading:
        "Directors can invite teachers, counsellors, and office managers into dedicated roles — so everyone knows what they own without verbal chasing.",
      bullets: [
        "Invite staff and Directors via secure email setup links — no shared passwords.",
        "Assign separate roles: Director, Management, Counsellor, and Teacher.",
        "Scope staff to specific branches so multi-campus operations stay organized.",
      ],
      windowTitle: "Staff & Role Responsibility Directory",
      addButtonLabel: "Role-Scoped Access",
      columns: ["Staff Member", "Assigned Role", "Primary Ownership", "Branch & Status"],
      rows: [
        {
          name: "Prof. Arvind Deshmukh",
          role: "Teacher",
          responsibility: "Physics Batches · Tests & DPPs",
          branch: "Main Campus · Active",
          status: "Active",
        },
        {
          name: "Sneha Kulkarni",
          role: "Counsellor",
          responsibility: "Admissions CRM & Enquiry Follow-ups",
          branch: "Main Campus · Active",
          status: "Active",
        },
        {
          name: "Vikram Joshi",
          role: "Management",
          responsibility: "Fee Invoices & UPI Verification",
          branch: "Main Campus · Active",
          status: "Active",
        },
        {
          name: "Dr. Meera Deshmukh",
          role: "Director",
          responsibility: "Branch Oversight & Scholarships",
          branch: "West Branch · Invited",
          status: "Invited",
        },
      ],
    },
    parentStudent: {
      eyebrow: "Parents Stay Informed. Students Stay Accountable.",
      heading: "Give families total clarity from home — without daily phone calls",
      subheading:
        "Parents see attendance, test performance, homework, and fee receipts in seconds, while students focus on tests and weak-topic improvement.",
      photoAlt: "Indian parent and teenage student reviewing academic progress together at home",
      photoCaption: "Transparent progress at home builds long-term trust with families.",
      parentTab: "Parent Portal View",
      studentTab: "Student Portal View",
      parentScreen: {
        header: "Aarav Sharma · Class 11 JEE",
        sub: "Morning Batch · Main Campus",
        attendanceLabel: "This Week's Attendance",
        attendanceSummary: "5 of 6 days present",
        days: [
          { day: "Mon", status: "P" },
          { day: "Tue", status: "P" },
          { day: "Wed", status: "A" },
          { day: "Thu", status: "P" },
          { day: "Fri", status: "P" },
          { day: "Sat", status: "P" },
        ],
        marksTitle: "Recent Test Results",
        marks: [
          { exam: "Physics Unit Test 3", score: "84 / 100", trend: "+9% vs last" },
          { exam: "Chemistry Mock 2", score: "78 / 100", trend: "+4% vs last" },
        ],
        remarkTitle: "Academic Note",
        remarkQuote:
          "\"Mechanics speed improved this week. Focus next on Calculus practice sheets.\"",
        remarkBy: "Physics Faculty",
        homeworkTitle: "Practice Sheets (DPPs)",
        homeworks: [
          { name: "Kinematics Sheet #14", state: "Submitted" },
          { name: "Calculus Revision #4", state: "Pending" },
        ],
        feeTitle: "Fee Updates",
        feeDetail: "Term 2 Due: ₹25,000 · Pay via institute UPI",
        feePaid: "Term 1 (₹30,000) Paid · Receipt Available",
      },
      studentScreen: {
        header: "Aarav Sharma · Placement Level A",
        badge: "JEE Main & Advanced",
        examCardTitle: "Online Test Ready",
        examCardName: "Physics & Chemistry Combined Mock",
        examCardMeta: "90 Mins · Camera & Focus Monitoring Active",
        progressTitle: "Score Improvement Over Time",
        scores: [
          { label: "Test 1", pct: 64 },
          { label: "Test 2", pct: 71 },
          { label: "Test 3", pct: 76 },
          { label: "Test 4", pct: 84 },
        ],
        practiceTitle: "Targeted Weak-Topic Practice",
        practices: [
          { name: "Rotational Mechanics Drill", tag: "Remedial Plan" },
          { name: "Organic Mechanisms DPP #11", tag: "Assigned" },
        ],
        noteTitle: "Protected Fair Exams",
        noteText: "Answer keys stay hidden until submission; grading runs automatically.",
      },
    },
    teacher: {
      eyebrow: "Teachers Focus on Teaching",
      heading: "Less register work. More time mentoring students.",
      subheading:
        "Teachers mark batch attendance, assign daily practice sheets, create topic-tagged tests, and spot students who need extra help from one clean workspace.",
      photoAlt: "Indian coaching institute teacher explaining concepts on a board to students",
      photoCaption: "Organized faculty workflows turn classroom time into measurable progress.",
      bullets: [
        "Record batch attendance in seconds with automatic parent visibility.",
        "Author subject & topic-tagged question banks with protected answer keys.",
        "Assign DPPs and generate targeted remedial plans for low-scoring topics.",
      ],
      windowTitle: "Teacher Portal · Faculty Workspace",
      batches: ["JEE Morning A", "NEET Target B", "Foundation 10"],
      attendanceTitle: "Batch Attendance · JEE Morning A",
      attendanceList: [
        { name: "Aarav Sharma", status: "Present" },
        { name: "Ananya Patil", status: "Present" },
        { name: "Kabir Joshi", status: "Absent" },
      ],
      dppTitle: "Daily Practice Sheets (DPPs)",
      dppSummary: "24 / 30 students submitted Electrostatics Sheet #8",
      remedialTitle: "Weak-Topic Remedial Focus",
      remedialRows: [
        { name: "Kabir Joshi", gap: "Low accuracy in Thermodynamics", plan: "Remedial Sheet Sent" },
        { name: "Riya Deshmukh", gap: "Rotational Motion review", plan: "Level Band B" },
      ],
    },
    workflow: {
      eyebrow: "From Admission to Results",
      heading: "One connected workflow from the first enquiry to fee collection",
      subheading:
        "Click any stage below to see how every department stays automatically in sync.",
      playLabel: "Auto-Play Flow",
      pauseLabel: "Pause Flow",
      steps: [
        {
          stepNumber: "01",
          actor: "Website",
          title: "Enquiry",
          detail: "A parent submits an enquiry on your institute website with a tracking code.",
        },
        {
          stepNumber: "02",
          actor: "Counsellor",
          title: "Admission",
          detail: "Staff log follow-ups, schedule a diagnostic test, and enroll the student.",
        },
        {
          stepNumber: "03",
          actor: "Director",
          title: "Batch Allocation",
          detail: "The student is placed into the right batch, branch, and fee installment plan.",
        },
        {
          stepNumber: "04",
          actor: "Teacher",
          title: "Attendance",
          detail: "Daily batch attendance is recorded cleanly without paper registers.",
        },
        {
          stepNumber: "05",
          actor: "Teacher",
          title: "Homework",
          detail: "Daily practice sheets (DPPs) are shared and submissions tracked.",
        },
        {
          stepNumber: "06",
          actor: "Student",
          title: "Online Test",
          detail: "Students take timed tests with isolated answer keys and optional proctoring.",
        },
        {
          stepNumber: "07",
          actor: "Academics",
          title: "Result & Leveling",
          detail: "Scores, level placement, scholarship slabs, and weak topics update automatically.",
        },
        {
          stepNumber: "08",
          actor: "Parent Portal",
          title: "Parent Update",
          detail: "Parents view attendance, test marks, and academic updates from home.",
        },
        {
          stepNumber: "09",
          actor: "Fee Desk",
          title: "Fee Collection",
          detail: "Parents submit UPI/bank references and receive verified receipts.",
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "Professional Institute Identity",
      websiteHeading:
        "Give your institute its own branded website on desktop and mobile",
      websiteDescription:
        "Present your courses, faculty profiles, notices, and parent-approved student achievements professionally—connected directly to your admissions pipeline.",
      previewThemeLabel: "Preview Color:",
      liveTag: "Branded Microsite",
      themes: [
        {
          id: "indigo",
          name: "Royal Indigo",
          institute: "Apex Science Academy",
          slug: "apex-science",
          hex: "#4338ca",
          bgClass: "bg-indigo-600",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Structured Coaching for JEE, NEET & Foundation",
          heroSubtitle:
            "Explore batches, meet senior faculty, check verified results, and submit your admission enquiry online.",
        },
        {
          id: "emerald",
          name: "Forest Green",
          institute: "Sankalp Medical Prep",
          slug: "sankalp-neet",
          hex: "#047857",
          bgClass: "bg-emerald-700",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Dedicated Medical Entrance Coaching & Test Series",
          heroSubtitle:
            "Explore batches, meet senior faculty, check verified results, and submit your admission enquiry online.",
        },
        {
          id: "slate",
          name: "Executive Slate",
          institute: "Vanguard Career Academy",
          slug: "vanguard-academy",
          hex: "#0f172a",
          bgClass: "bg-slate-900",
          admissionsTag: "Admissions Open · 2026–27",
          heroTitle: "Focused Academic Mentoring With Parent Clarity",
          heroSubtitle:
            "Explore batches, meet senior faculty, check verified results, and submit your admission enquiry online.",
        },
      ],
      websiteBlocks: [
        { title: "Courses & Batches", desc: "Target exams, eligibility & batch timings" },
        { title: "Faculty Directory", desc: "Qualifications, subjects & experience" },
        { title: "Approved Results", desc: "Topper highlights gated by parent consent" },
      ],
      mobileLabel: "Mobile Browser Experience",
    },
    security: {
      eyebrow: "Trust, Privacy & Security",
      heading: "Every institute's data stays strictly separate and protected",
      subheading:
        "Role-based access ensures each person sees only what belongs to their institute and their role.",
      items: [
        {
          title: "Strict Institute Isolation",
          detail: "Other institutes cannot view or access your student profiles, enquiries, or fee records.",
        },
        {
          title: "Role-Based Staff Permissions",
          detail: "Directors, management, counsellors, teachers, students, and parents have clear boundaries.",
        },
        {
          title: "Protected Exam Answer Keys",
          detail: "Correct answers remain hidden during tests while results are calculated automatically.",
        },
        {
          title: "Private Documents & Exam Photos",
          detail: "Payment proofs, student documents, and proctoring snapshots are restricted to authorized staff.",
        },
        {
          title: "Explicit Parent Consent",
          detail: "Proctoring and topper result publication on public pages require recorded guardian permission.",
        },
        {
          title: "Saved Approval Records",
          detail: "Fee verifications, scholarship approvals, and status updates are logged with timestamps.",
        },
      ],
    },
    pricing: {
      eyebrow: "Simple Plans",
      heading: "Transparent institute pricing with zero commission on fees",
      subheading:
        "Every plan includes your role portals, fee verification ledger, and branded institute website.",
      monthlyLabel: "Monthly",
      yearlyLabel: "Yearly (2 Months Included)",
      perMonth: "/ month",
      perYear: "/ year",
      recommended: "Most Popular",
      cta: "Schedule a Free Demo",
      upToStudents: "students included",
      storageLabel: "GB document & photo storage",
      coreFeatures: "Admissions CRM, attendance, DPPs & UPI fee ledger",
      proctoringFeature: "Online exam camera & focus monitoring",
      customDomainFeature: "Custom website domain mapping",
      multiBranchFeature: "Multi-branch network management",
      planNames: {
        starter: "Starter Academy",
        growth: "Growth Institute",
        pro: "Enterprise Network",
      },
    },
    faq: {
      eyebrow: "Common Questions",
      heading: "Answers for coaching institute owners and Directors",
      subheading: "Everything you should know before scheduling your live walkthrough.",
      items: [
        {
          q: "How quickly can our institute go live on InstituteOS?",
          a: "Once we provision your institute workspace, your Director receives a secure account setup invitation immediately. You can configure batches, invite teachers, and publish your website right away.",
        },
        {
          q: "Do students or parents have to install a separate mobile app?",
          a: "No. Every portal works smoothly in mobile browsers on Android and iPhone with responsive layouts.",
        },
        {
          q: "Is there any extra fee or commission on student fee collections?",
          a: "No. Parents and students pay directly to your institute UPI ID or bank account and submit the reference number for your staff to verify and issue a receipt.",
        },
        {
          q: "How is student and fee data protected from other institutes?",
          a: "Every institute operates inside an isolated workspace with strict role checks and database-level tenant separation.",
        },
      ],
    },
    demo: {
      eyebrow: "Book a Walkthrough",
      heading: "See how InstituteOS puts your entire institute under one control",
      subheading:
        "Share your institute details below. Our team will walk you through the Director, Management, Teacher, Student, and Parent experience live.",
      bullets: [
        "Live Director Command Center & Financial Ledger walkthrough",
        "Your branded institute website & Director invitation setup",
        "Admissions, attendance, online tests & parent portal ready",
      ],
      formTitle: "Schedule a Free Demo",
      labels: {
        fullName: "Your Full Name",
        instituteName: "Institute / School Name",
        email: "Work Email",
        phone: "Mobile / WhatsApp Number",
        city: "City",
        studentBand: "Total Student Strength",
        notes: "What do you want to improve first?",
      },
      placeholders: {
        fullName: "e.g., Rajesh Kulkarni",
        instituteName: "e.g., Apex Science Academy",
        email: "director@youracademy.in",
        phone: "+91 98XXXXXXXX",
        city: "e.g., Pune, Kota, Delhi",
        notes: "e.g., Fee tracking, parent updates, admissions, online tests...",
      },
      studentBands: {
        under_200: "Up to 200 students",
        "200_1000": "200 – 1,000 students",
        "1000_5000": "1,000 – 5,000 students",
        "5000_plus": "5,000+ students (Multi-branch)",
      },
      errors: {
        fullName: "Please enter your full name.",
        instituteName: "Please enter your institute name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        genericSubmit: "Could not send your request. Please check your details.",
      },
      submitIdle: "Schedule a Free Demo",
      submitBusy: "Sending Request...",
      submitSuccess:
        "Thank you! Your demo request has been received. Our team will contact you shortly.",
    },
    footer: {
      description:
        "Complete coaching and school institute management platform connecting Directors, management staff, teachers, students, and parents.",
      badge: "Strict Institute Isolation & Role-Based Access",
      colPlatform: "Platform",
      colAccess: "Get Started",
      copyright: "InstituteOS. All rights reserved.",
      localeNote: "Available in English & हिन्दी",
      ceoLink: "CEO Control Center",
    },
  },
  hi: {
    common: {
      brandSubtitle: "इंस्टीट्यूट कंट्रोल प्लेटफॉर्म",
      scheduleDemo: "फ्री डेमो बुक करें",
      instituteLogin: "इंस्टीट्यूट लॉगिन",
      languageLabel: "भाषा चुनें",
      sampleDataBadge: "डेमो प्रीव्यू डेटा",
      plannedBadge: "योजनाबद्ध",
      availableBadge: "उपलब्ध",
    },
    nav: {
      command: "डायरेक्टर कंट्रोल",
      connected: "5 पोर्टल",
      finance: "फीस हिसाब",
      pricing: "प्लान और कीमत",
      faqs: "सवाल-जवाब",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
    },
    hero: {
      badge: "कोचिंग इंस्टीट्यूट्स और स्कूलों के लिए",
      headline: "आपका पूरा इंस्टीट्यूट। पूरी तरह आपके कंट्रोल में।",
      subheadline:
        "स्टूडेंट्स, स्टाफ, अटेंडेंस, फीस और पढ़ाई से जुड़े सभी काम एक ही जुड़े हुए प्लेटफॉर्म से संभालें। तालमेल में कम समय और इंस्टीट्यूट को आगे बढ़ाने में ज़्यादा समय लगाएं।",
      primaryCta: "फ्री डेमो बुक करें",
      secondaryCta: "डायरेक्टर डैशबोर्ड देखें",
      photoAlt: "कोचिंग इंस्टीट्यूट के डायरेक्टर अपने ऑफिस डेस्क पर काम देखते हुए",
      photoCaptionTitle: "इंस्टीट्यूट डायरेक्टर्स के लिए बना",
      photoCaptionSub: "बिना रजिस्टर या स्टाफ से पूछे पूरी स्पष्टता",
      browserTitle: "apex-academy.instituteos.app — डायरेक्टर ओवरव्यू",
      sidebarItems: [
        "ओवरव्यू",
        "एडमिशन",
        "बैच व अटेंडेंस",
        "फीस व UPI",
        "ऑनलाइन टेस्ट",
        "स्टाफ व रोल",
        "वेबसाइट",
      ],
      kpis: [
        { label: "कुल स्टूडेंट्स", value: "486", note: "8 सक्रिय बैच" },
        { label: "आज की अटेंडेंस", value: "93.2%", note: "टीचर्स द्वारा दर्ज" },
        { label: "फीस जमा हुई", value: "₹6,42,000", note: "कुल बिल का 84.9%" },
        { label: "बाकी फीस", value: "₹1,14,000", note: "42 रिमाइंडर बाकी" },
      ],
      chartTitle: "महीने के हिसाब से फीस कलेक्शन (सैंपल डैशबोर्ड)",
      chartMonths: [
        { label: "जुलाई", value: 52 },
        { label: "अगस्त", value: 64 },
        { label: "सितं", value: 73 },
        { label: "अक्टू", value: 84 },
        { label: "नवं", value: 92 },
      ],
      feedTitle: "ताज़ा इंस्टीट्यूट अपडेट्स",
      feedRows: [
        { actor: "एडमिशन", detail: "5 नई इन्क्वायरी काउंसलर्स को सौंपी गईं", time: "10 मिनट पहले" },
        { actor: "फीस डेस्क", detail: "टर्म 2 UPI पेमेंट वेरिफाई होकर रसीद बनी", time: "24 मिनट पहले" },
        { actor: "फिजिक्स बैच A", detail: "सुबह की अटेंडेंस दर्ज (41 / 43 उपस्थित)", time: "1 घंटा पहले" },
      ],
    },
    directorCommand: {
      eyebrow: "डायरेक्टर का कमांड सेंटर",
      heading: "इंस्टीट्यूट में क्या चल रहा है, सब जानें — बिना किसी के पीछे भागे।",
      subheading:
        "आज की अटेंडेंस, नए एडमिशन और बाकी फीस जानने के लिए अलग-अलग कर्मचारियों से पूछना बंद करें। हर जरूरी जानकारी एक ही स्क्रीन पर देखें।",
      photoCaption: "एडमिशन, अटेंडेंस, स्टाफ ज़िम्मेदारी और फीस आमदनी की साफ झलक।",
      bullets: [
        "कुल स्टूडेंट्स, चलते बैच और नए एडमिशन की स्थिति तुरंत देखें।",
        "बिना कागज़ी रजिस्टर के रोज़ की अटेंडेंस, जमा फीस और बाकी भुगतान ट्रैक करें।",
        "मेरिट स्कॉलरशिप अप्रूव करें और इंस्टीट्यूट वेबसाइट अपडेट्स संभालें।",
      ],
      tabs: [
        {
          id: "admissions",
          label: "स्टूडेंट्स व एडमिशन",
          calloutTitle: "वेबसाइट इन्क्वायरी से एडमिशन तक हर चरण पर नज़र",
          calloutDetail:
            "काउंसलर फॉलो-अप लिखते हैं, एडमिशन टेस्ट तय करते हैं और स्टूडेंट को बैच में जोड़ते हैं।",
          rows: [
            { col1: "आरव वर्मा", col2: "JEE 2-ईयर", col3: "टेस्ट तय", badge: "ENQ-2026-041" },
            { col1: "अनन्या पाटिल", col2: "NEET टारगेट", col3: "स्कॉलरशिप ऑफर", badge: "ENQ-2026-042" },
            { col1: "कबीर जोशी", col2: "क्लास 10 फाउंडेशन", col3: "एडमिशन पक्का", badge: "ADM-1084" },
          ],
        },
        {
          id: "attendance",
          label: "बैच अटेंडेंस",
          calloutTitle: "सभी ब्रांच में रोज़ की बैच अटेंडेंस देखें",
          calloutDetail:
            "टीचर कुछ सेकंड में अटेंडेंस दर्ज करते हैं और डायरेक्टर व पैरेंट्स को तुरंत दिखती है।",
          rows: [
            { col1: "JEE सुबह A", col2: "मेन कैंपस", col3: "41 / 43 उपस्थित", badge: "95.3%" },
            { col1: "NEET टारगेट B", col2: "मेन कैंपस", col3: "36 / 39 उपस्थित", badge: "92.3%" },
            { col1: "क्लास 9 फाउंडेशन", col2: "वेस्ट ब्रांच", col3: "28 / 31 उपस्थित", badge: "90.3%" },
          ],
        },
        {
          id: "scholarships",
          label: "स्कॉलरशिप व लेवल",
          calloutTitle: "फीस बिल बदलने से पहले मेरिट छूट को मंज़ूरी दें",
          calloutDetail:
            "टेस्ट नंबरों के हिसाब से बैच लेवल (A+ से D) और स्कॉलरशिप स्लैब पर डायरेक्टर का कंट्रोल।",
          rows: [
            { col1: "मीरा कुलकर्णी", col2: "96% एंट्रेंस स्कोर", col3: "प्लैटिनम (75%)", badge: "अप्रूव्ड" },
            { col1: "रोहन नायर", col2: "88% एंट्रेंस स्कोर", col3: "गोल्ड (50%)", badge: "रिव्यू बाकी" },
            { col1: "दिया शाह", col2: "79% एंट्रेंस स्कोर", col3: "सिल्वर (25%)", badge: "अप्रूव्ड" },
          ],
        },
        {
          id: "branches",
          label: "ब्रांच व सूचनाएं",
          calloutTitle: "अपनी सभी ब्रांच और वेबसाइट को एक साथ अपडेट रखें",
          calloutDetail:
            "एडमिशन सूचनाएं, छुट्टियां और स्कॉलरशिप टेस्ट की तारीखें एक साथ पब्लिश करें।",
          rows: [
            { col1: "मेन कैंपस", col2: "12 बैच", col3: "340 स्टूडेंट्स", badge: "सक्रिय" },
            { col1: "वेस्ट ब्रांच", col2: "5 बैच", col3: "146 स्टूडेंट्स", badge: "सक्रिय" },
            { col1: "संडे स्कॉलरशिप टेस्ट", col2: "सभी ब्रांच", col3: "वेबसाइट पर लाइव", badge: "लाइव" },
          ],
        },
      ],
    },
    connectedRoles: {
      eyebrow: "आपका पूरा इंस्टीट्यूट, आपस में जुड़ा हुआ",
      heading: "पांच अलग-अलग पोर्टल जो अपने आप साथ काम करते हैं",
      subheading:
        "जब ऑफिस स्टाफ एडमिशन जोड़ता है या टीचर अटेंडेंस व नंबर सेव करते हैं, तो संबंधित हर व्यक्ति को सही अपडेट तुरंत मिलता है।",
      roles: [
        {
          id: "director",
          title: "डायरेक्टर",
          roleTag: "पूरा नियंत्रण",
          summary: "ब्रांच, फीस अप्रूवल, स्कॉलरशिप व स्टाफ संभालें",
          screenTitle: "डायरेक्टर कंट्रोल पोर्टल",
          actions: [
            "स्टूडेंट संख्या, फीस कलेक्शन और ब्रांच रिपोर्ट देखें",
            "मेरिट स्कॉलरशिप व वेबसाइट अपडेट को मंज़ूरी दें",
            "स्टाफ और टीचर्स को साफ ज़िम्मेदारियां दें",
          ],
          previewRows: [
            { title: "इंस्टीट्यूट ओवरव्यू", detail: "486 स्टूडेंट्स · ₹6.42L जमा", status: "लाइव" },
            { title: "स्कॉलरशिप कतार", detail: "2 मेरिट छूट डायरेक्टर मंज़ूरी के लिए बाकी", status: "रिव्यू" },
            { title: "वेबसाइट वर्जन", detail: "कोर्स, टीचर्स व टॉपर लिस्ट लाइव", status: "पब्लिश्ड" },
          ],
        },
        {
          id: "management",
          title: "मैनेजमेंट टीम",
          roleTag: "एडमिशन व फीस डेस्क",
          summary: "इन्क्वायरी फॉलो-अप, एडमिशन और UPI वेरिफिकेशन",
          screenTitle: "मैनेजमेंट व काउंसलर डेस्क",
          actions: [
            "वेबसाइट इन्क्वायरी का ट्रैकिंग कोड के साथ फॉलो-अप करें",
            "एडमिशन के बाद स्टूडेंट को बैच और फीस प्लान में जोड़ें",
            "UPI / बैंक रेफरेंस नंबर जांच कर पक्की रसीद बनाएं",
          ],
          previewRows: [
            { title: "इन्क्वायरी पाइपलाइन", detail: "18 सक्रिय लीड्स · 5 टेस्ट तय", status: "सक्रिय" },
            { title: "UPI वेरिफिकेशन", detail: "UTR 432910884122 इनवॉइस से मिलाया गया", status: "वेरिफाइड" },
            { title: "पैरेंट अनुमति", detail: "टेस्ट व रिजल्ट पब्लिकेशन अनुमति सेव", status: "सेव है" },
          ],
        },
        {
          id: "teacher",
          title: "टीचर्स",
          roleTag: "क्लास व परीक्षा",
          summary: "अटेंडेंस, प्रैक्टिस शीट और ऑनलाइन टेस्ट",
          screenTitle: "टीचर पोर्टल",
          actions: [
            "एक क्लिक में रोज़ की बैच अटेंडेंस दर्ज करें",
            "विषय व टॉपिक के हिसाब से सवाल और ऑनलाइन टेस्ट बनाएं",
            "कमज़ोर स्टूडेंट्स को अलग प्रैक्टिस शीट भेजें",
          ],
          previewRows: [
            { title: "बैच अटेंडेंस", detail: "JEE सुबह A 20 सेकंड में दर्ज", status: "पूरा" },
            { title: "क्वेश्चन बैंक", detail: "फिजिक्स व केमिस्ट्री सवाल टॉपिक-टैग्ड", status: "तैयार" },
            { title: "कमज़ोर टॉपिक प्लान", detail: "Kinematics एक्स्ट्रा प्रैक्टिस भेजी गई", status: "जारी" },
          ],
        },
        {
          id: "student",
          title: "स्टूडेंट्स",
          roleTag: "टेस्ट व सुधार",
          summary: "ऑनलाइन टेस्ट दें, स्कोर देखें और अभ्यास करें",
          screenTitle: "स्टूडेंट पोर्टल",
          actions: [
            "सही जवाब सुरक्षित रहते हुए समयबद्ध ऑनलाइन टेस्ट दें",
            "विषय-वार नंबर और अपना बैच लेवल देखें",
            "रोज़ की प्रैक्टिस शीट व फीस रसीद पाएं",
          ],
          previewRows: [
            { title: "संडे मॉक टेस्ट", detail: "90 मिनट · कैमरा निगरानी चालू", status: "खुला है" },
            { title: "स्कोर व लेवल", detail: "लेवल A · कमज़ोर टॉपिक दिखे", status: "अपडेटेड" },
            { title: "प्रैक्टिस शीट (DPP)", detail: "Organic Chemistry शीट #11 आज रात तक", status: "बाकी" },
          ],
        },
        {
          id: "parent",
          title: "पैरेंट्स",
          roleTag: "घर से जानकारी",
          summary: "अटेंडेंस, नंबर और फीस रसीद फोन पर देखें",
          screenTitle: "पैरेंट पोर्टल",
          actions: [
            "अपने बच्चे से जुड़े मोबाइल OTP से सुरक्षित लॉगिन करें",
            "रोज़ की अटेंडेंस, टेस्ट रिजल्ट और बाकी फीस देखें",
            "UPI पेमेंट रेफरेंस भेजें और रसीद डाउनलोड करें",
          ],
          previewRows: [
            { title: "अटेंडेंस अलर्ट", detail: "आज सुबह फिजिक्स क्लास में उपस्थित", status: "उपस्थित" },
            { title: "टेस्ट रिजल्ट", detail: "फिजिक्स टेस्ट 3 में 84 / 100 (+9%)", status: "देखा गया" },
            { title: "टर्म 2 फीस", detail: "सीधा UPI रेफरेंस जमा हुआ", status: "रसीद तैयार" },
          ],
        },
      ],
    },
    finance: {
      eyebrow: "पूरा वित्तीय नियंत्रण",
      heading: "अपनी आमदनी जानें। फीस कलेक्शन में हमेशा आगे रहें।",
      subheading:
        "तुरंत देखें कि कितनी फीस आ चुकी है, कितनी बाकी है और कौन से UPI या बैंक पेमेंट वेरिफाई होने हैं — बिना किसी पेमेंट गेटवे कमीशन के।",
      bullets: [
        "हर कोर्स के लिए फीस प्लान और किस्तों का शेड्यूल सेट करें।",
        "सीधे अपने इंस्टीट्यूट के UPI ID या बैंक खाते में फीस लें और डुप्लीकेट रेफरेंस से बचें।",
        "मासिक कलेक्शन ट्रेंड, अगली किस्त की तारीख और पक्की रसीदें देखें।",
      ],
      windowTitle: "फीस और कलेक्शन डैशबोर्ड",
      cards: [
        { label: "कुल फीस जमा", value: "₹6,42,000", sub: "148 इनवॉइस पर" },
        { label: "बाकी फीस", value: "₹1,14,000", sub: "24 किस्तें बाकी" },
        { label: "कलेक्शन दर", value: "84.9%", sub: "पिछले महीने से +6.2%" },
      ],
      chartTitle: "जमा फीस बनाम बाकी फीस (मासिक ट्रेंड)",
      months: [
        { label: "जुलाई", paid: 66, pending: 24 },
        { label: "अगस्त", paid: 72, pending: 20 },
        { label: "सितं", paid: 78, pending: 17 },
        { label: "अक्टू", paid: 85, pending: 14 },
        { label: "नवं", paid: 92, pending: 11 },
      ],
      paidLegend: "जमा हुई",
      pendingLegend: "बाकी",
      queueTitle: "ताज़ा पेमेंट वेरिफिकेशन लिस्ट",
      queueRows: [
        {
          student: "आरव शर्मा",
          installment: "टर्म 2 · अर्जुन JEE",
          ref: "UPI Ref 432910884122",
          amount: "₹25,000",
          status: "चेक बाकी",
        },
        {
          student: "अनन्या पाटिल",
          installment: "एडमिशन · संकल्प NEET",
          ref: "NEFT Ref HDFC902184",
          amount: "₹45,000",
          status: "रसीद जारी",
        },
        {
          student: "कबीर जोशी",
          installment: "टर्म 1 · फाउंडेशन",
          ref: "UPI Ref 432901129844",
          amount: "₹18,000",
          status: "रसीद जारी",
        },
      ],
    },
    staff: {
      eyebrow: "टीम को व्यवस्थित रखें",
      heading: "हर कर्मचारी और टीचर को साफ ज़िम्मेदारी सौंपें",
      subheading:
        "डायरेक्टर टीचर्स, काउंसलर्स और ऑफिस स्टाफ को अलग-अलग रोल में जोड़ सकते हैं — ताकि हर कोई अपनी ज़िम्मेदारी जाने और बार-बार पूछना न पड़े।",
      bullets: [
        "सुरक्षित ईमेल इनवाइट लिंक से डायरेक्टर और स्टाफ अकाउंट बनाएं।",
        "अलग रोल तय करें: डायरेक्टर, मैनेजमेंट, काउंसलर और टीचर।",
        "हर ब्रांच के हिसाब से स्टाफ का दायरा साफ रखें।",
      ],
      windowTitle: "स्टाफ व ज़िम्मेदारी डायरेक्टरी",
      addButtonLabel: "रोल के अनुसार एक्सेस",
      columns: ["कर्मचारी का नाम", "तय रोल", "मुख्य ज़िम्मेदारी", "ब्रांच व स्टेटस"],
      rows: [
        {
          name: "प्रो. अरविंद देशमुख",
          role: "टीचर",
          responsibility: "फिजिक्स बैच · टेस्ट व प्रैक्टिस शीट",
          branch: "मेन कैंपस · सक्रिय",
          status: "सक्रिय",
        },
        {
          name: "स्नेहा कुलकर्णी",
          role: "काउंसलर",
          responsibility: "एडमिशन CRM व इन्क्वायरी फॉलो-अप",
          branch: "मेन कैंपस · सक्रिय",
          status: "सक्रिय",
        },
        {
          name: "विक्रम जोशी",
          role: "मैनेजमेंट",
          responsibility: "फीस बिल व UPI वेरिफिकेशन",
          branch: "मेन कैंपस · सक्रिय",
          status: "सक्रिय",
        },
        {
          name: "डॉ. मीरा देशमुख",
          role: "डायरेक्टर",
          responsibility: "ब्रांच निगरानी व स्कॉलरशिप",
          branch: "वेस्ट ब्रांच · आमंत्रित",
          status: "आमंत्रित",
        },
      ],
    },
    parentStudent: {
      eyebrow: "पैरेंट्स निश्चिंत। स्टूडेंट्स जवाबदेह।",
      heading: "परिवारों को घर बैठे पूरी स्पष्टता दें — बिना रोज़ फोन कॉल्स के",
      subheading:
        "पैरेंट्स फोन पर अटेंडेंस, टेस्ट के नंबर, होमवर्क और फीस रसीद देखते हैं, जबकि स्टूडेंट्स टेस्ट देने और कमज़ोर टॉपिक सुधारने पर ध्यान लगाते हैं।",
      photoAlt: "घर पर पढ़ाई की प्रगति साथ देखते भारतीय अभिभावक और छात्र",
      photoCaption: "घर पर पारदर्शी अपडेट से परिवारों का भरोसा मजबूत होता है।",
      parentTab: "पैरेंट पोर्टल स्क्रीन",
      studentTab: "स्टूडेंट पोर्टल स्क्रीन",
      parentScreen: {
        header: "आरव शर्मा · क्लास 11 JEE",
        sub: "सुबह का बैच · मेन कैंपस",
        attendanceLabel: "इस हफ्ते की अटेंडेंस",
        attendanceSummary: "6 में से 5 दिन उपस्थित",
        days: [
          { day: "सोम", status: "P" },
          { day: "मंगल", status: "P" },
          { day: "बुध", status: "A" },
          { day: "गुरु", status: "P" },
          { day: "शुक्र", status: "P" },
          { day: "शनि", status: "P" },
        ],
        marksTitle: "हाल के टेस्ट रिजल्ट",
        marks: [
          { exam: "फिजिक्स यूनिट टेस्ट 3", score: "84 / 100", trend: "पिछले से +9%" },
          { exam: "केमिस्ट्री मॉक 2", score: "78 / 100", trend: "पिछले से +4%" },
        ],
        remarkTitle: "एकेडमिक टिप्पणी",
        remarkQuote:
          "\"इस हफ्ते Mechanics की स्पीड बेहतर हुई है। आगे Calculus प्रैक्टिस शीट पर ध्यान दें।\"",
        remarkBy: "फिजिक्स टीचर",
        homeworkTitle: "प्रैक्टिस शीट (DPPs)",
        homeworks: [
          { name: "Kinematics शीट #14", state: "जमा" },
          { name: "Calculus रिविज़न #4", state: "बाकी" },
        ],
        feeTitle: "फीस अपडेट",
        feeDetail: "टर्म 2 बाकी: ₹25,000 · इंस्टीट्यूट UPI से भरें",
        feePaid: "टर्म 1 (₹30,000) जमा · रसीद उपलब्ध",
      },
      studentScreen: {
        header: "आरव शर्मा · प्लेसमेंट लेवल A",
        badge: "JEE Main व Advanced",
        examCardTitle: "ऑनलाइन टेस्ट तैयार है",
        examCardName: "फिजिक्स व केमिस्ट्री कम्बाइंड मॉक",
        examCardMeta: "90 मिनट · कैमरा व फोकस निगरानी चालू",
        progressTitle: "समय के साथ नंबरों में सुधार",
        scores: [
          { label: "टेस्ट 1", pct: 64 },
          { label: "टेस्ट 2", pct: 71 },
          { label: "टेस्ट 3", pct: 76 },
          { label: "टेस्ट 4", pct: 84 },
        ],
        practiceTitle: "कमज़ोर टॉपिक की एक्स्ट्रा प्रैक्टिस",
        practices: [
          { name: "Rotational Mechanics ड्रिल", tag: "रिमेडियल प्लान" },
          { name: "Organic Mechanisms DPP #11", tag: "असाइन किया गया" },
        ],
        noteTitle: "निष्पक्ष ऑनलाइन परीक्षा",
        noteText: "टेस्ट के दौरान सही जवाब छिपे रहते हैं और कॉपी अपने आप चेक होती है।",
      },
    },
    teacher: {
      eyebrow: "टीचर्स का ध्यान सिर्फ पढ़ाने पर",
      heading: "रजिस्टर का बोझ कम। स्टूडेंट्स को आगे बढ़ाने में ज़्यादा समय।",
      subheading:
        "टीचर्स बैच अटेंडेंस दर्ज करते हैं, रोज़ाना प्रैक्टिस शीट देते हैं, टॉपिक-टैग्ड टेस्ट बनाते हैं और कमज़ोर स्टूडेंट्स को तुरंत पहचानते हैं।",
      photoAlt: "आधुनिक क्लासरूम में बोर्ड पर स्टूडेंट्स को पढ़ाते भारतीय शिक्षक",
      photoCaption: "व्यवस्थित टीचर टूल्स से क्लासरूम का हर मिनट असरदार बनता है।",
      bullets: [
        "कुछ सेकंड में बैच अटेंडेंस लगाएं जो पैरेंट्स को भी दिखे।",
        "सुरक्षित उत्तर कुंजी के साथ विषय व टॉपिक के अनुसार सवाल सेव करें।",
        "कम नंबर वाले टॉपिक पर तुरंत एक्स्ट्रा प्रैक्टिस प्लान भेजें।",
      ],
      windowTitle: "टीचर पोर्टल · फैकल्टी स्क्रीन",
      batches: ["JEE सुबह A", "NEET टारगेट B", "फाउंडेशन 10"],
      attendanceTitle: "बैच अटेंडेंस · JEE सुबह A",
      attendanceList: [
        { name: "आरव शर्मा", status: "उपस्थित" },
        { name: "अनन्या पाटिल", status: "उपस्थित" },
        { name: "कबीर जोशी", status: "अनुपस्थित" },
      ],
      dppTitle: "रोज़ाना प्रैक्टिस शीट (DPPs)",
      dppSummary: "30 में से 24 स्टूडेंट्स ने Electrostatics शीट #8 जमा की",
      remedialTitle: "कमज़ोर टॉपिक सुधार सूची",
      remedialRows: [
        { name: "कबीर जोशी", gap: "Thermodynamics में कम सटीकता", plan: "रिमेडियल शीट भेजी" },
        { name: "रिया देशमुख", gap: "Rotational Motion रिविज़न", plan: "लेवल बैंड B" },
      ],
    },
    workflow: {
      eyebrow: "एडमिशन से रिजल्ट तक",
      heading: "पहली इन्क्वायरी से फीस कलेक्शन तक एक जुड़ा हुआ सिस्टम",
      subheading:
        "नीचे किसी भी चरण पर क्लिक करके देखें कि पूरा इंस्टीट्यूट अपने आप कैसे तालमेल में रहता है।",
      playLabel: "ऑटो-प्ले चलाएं",
      pauseLabel: "रोकें",
      steps: [
        {
          stepNumber: "01",
          actor: "वेबसाइट",
          title: "इन्क्वायरी",
          detail: "पैरेंट आपकी वेबसाइट से ट्रैकिंग कोड के साथ एडमिशन इन्क्वायरी भरते हैं।",
        },
        {
          stepNumber: "02",
          actor: "काउंसलर",
          title: "एडमिशन",
          detail: "स्टाफ कॉल फॉलो-अप लिखते हैं, टेस्ट तय करते हैं और एडमिशन पूरा करते हैं।",
        },
        {
          stepNumber: "03",
          actor: "डायरेक्टर",
          title: "बैच अलॉटमेंट",
          detail: "स्टूडेंट को सही बैच, ब्रांच और फीस किस्त प्लान में जोड़ा जाता है।",
        },
        {
          stepNumber: "04",
          actor: "टीचर",
          title: "अटेंडेंस",
          detail: "बिना कागज़ के रजिस्टर के कुछ सेकंड में रोज़ की अटेंडेंस लगती है।",
        },
        {
          stepNumber: "05",
          actor: "टीचर",
          title: "होमवर्क (DPP)",
          detail: "प्रैक्टिस शीट भेजी जाती हैं और जमा होने का स्टेटस ट्रैक होता है।",
        },
        {
          stepNumber: "06",
          actor: "स्टूडेंट",
          title: "ऑनलाइन टेस्ट",
          detail: "सुरक्षित उत्तरों और समयबद्ध टाइमर के साथ स्टूडेंट टेस्ट देता है।",
        },
        {
          stepNumber: "07",
          actor: "एकेडमिक्स",
          title: "रिजल्ट व लेवल",
          detail: "नंबर, बैच लेवल, स्कॉलरशिप स्लैब और कमज़ोर टॉपिक अपने आप दिखते हैं।",
        },
        {
          stepNumber: "08",
          actor: "पैरेंट पोर्टल",
          title: "पैरेंट अपडेट",
          detail: "पैरेंट्स घर से फोन पर अटेंडेंस, नंबर और पढ़ाई के अपडेट्स देखते हैं।",
        },
        {
          stepNumber: "09",
          actor: "फीस डेस्क",
          title: "फीस कलेक्शन",
          detail: "पैरेंट UPI/बैंक रेफरेंस भरते हैं और वेरिफाइड रसीद पाते हैं।",
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "प्रोफेशनल डिजिटल पहचान",
      websiteHeading:
        "डेस्कटॉप और मोबाइल पर अपने इंस्टीट्यूट की खुद की ब्रांडेड वेबसाइट पाएं",
      websiteDescription:
        "अपने कोर्स, टीचर्स, सूचनाएं और पैरेंट्स की अनुमति वाले टॉपर रिजल्ट पेशेवर अंदाज में दिखाएं — जो सीधे आपकी एडमिशन लिस्ट से जुड़े रहते हैं।",
      previewThemeLabel: "रंग बदलकर देखें:",
      liveTag: "ब्रांडेड वेबसाइट",
      themes: [
        {
          id: "indigo",
          name: "रॉयल इंडिगो",
          institute: "Apex Science Academy",
          slug: "apex-science",
          hex: "#4338ca",
          bgClass: "bg-indigo-600",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "JEE, NEET और फाउंडेशन के लिए व्यवस्थित कोचिंग",
          heroSubtitle:
            "बैच का समय देखें, अनुभवी टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
        {
          id: "emerald",
          name: "फॉरेस्ट ग्रीन",
          institute: "Sankalp Medical Prep",
          slug: "sankalp-neet",
          hex: "#047857",
          bgClass: "bg-emerald-700",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "नियमित मॉक टेस्ट के साथ मेडिकल प्रवेश की पक्की तैयारी",
          heroSubtitle:
            "बैच का समय देखें, अनुभवी टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
        {
          id: "slate",
          name: "एग्जीक्यूटिव डार्क",
          institute: "Vanguard Career Academy",
          slug: "vanguard-academy",
          hex: "#0f172a",
          bgClass: "bg-slate-900",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "पैरेंट्स अपडेट्स के साथ फोकस्ड एकेडमिक मार्गदर्शन",
          heroSubtitle:
            "बैच का समय देखें, अनुभवी टीचर्स से जुड़ें, वेरिफाइड रिजल्ट देखें और ऑनलाइन एडमिशन इन्क्वायरी भेजें।",
        },
      ],
      websiteBlocks: [
        { title: "कोर्स व बैच", desc: "एग्जाम, योग्यता और समय की साफ जानकारी" },
        { title: "फैकल्टी परिचय", desc: "टीचर्स का अनुभव और विषय विशेषज्ञता" },
        { title: "अनुमति वाले रिजल्ट", desc: "पैरेंट अनुमति के बाद टॉपर सूची" },
      ],
      mobileLabel: "मोबाइल ब्राउज़र व्यू",
    },
    security: {
      eyebrow: "भरोसा, गोपनीयता और सुरक्षा",
      heading: "हर इंस्टीट्यूट का डेटा पूरी तरह अलग और सुरक्षित रहता है",
      subheading:
        "रोल के अनुसार एक्सेस से यह पक्का होता है कि हर व्यक्ति को सिर्फ उसके इंस्टीट्यूट और रोल की जानकारी ही दिखे।",
      items: [
        {
          title: "हर इंस्टीट्यूट का अलग स्पेस",
          detail: "कोई दूसरा इंस्टीट्यूट आपके स्टूडेंट्स, इन्क्वायरी या फीस रिकॉर्ड नहीं देख सकता।",
        },
        {
          title: "रोल के अनुसार स्टाफ एक्सेस",
          detail: "डायरेक्टर, मैनेजमेंट, काउंसलर, टीचर, स्टूडेंट और पैरेंट सबकी सीमा तय है।",
        },
        {
          title: "सुरक्षित टेस्ट उत्तर कुंजी",
          detail: "परीक्षा के समय सही जवाब छिपे रहते हैं और स्कोरिंग अपने आप होती है।",
        },
        {
          title: "प्राइवेट डॉक्यूमेंट और फोटो",
          detail: "पेमेंट प्रूफ, स्टूडेंट डॉक्यूमेंट और टेस्ट फोटो सिर्फ अधिकृत स्टाफ को दिखते हैं।",
        },
        {
          title: "पैरेंट की स्पष्ट अनुमति",
          detail: "प्रॉक्टरिंग और वेबसाइट पर टॉपर फोटो दिखाने के लिए अभिभावक की अनुमति दर्ज होती है।",
        },
        {
          title: "हर मंज़ूरी का सेव रिकॉर्ड",
          detail: "फीस वेरिफिकेशन, स्कॉलरशिप और स्टेटस बदलाव तारीख के साथ दर्ज रहते हैं।",
        },
      ],
    },
    pricing: {
      eyebrow: "सरल प्लान",
      heading: "साफ प्लान — स्टूडेंट फीस पर कोई एक्स्ट्रा कमीशन नहीं",
      subheading:
        "हर प्लान में सभी रोल पोर्टल, फीस वेरिफिकेशन और आपके इंस्टीट्यूट की ब्रांडेड वेबसाइट शामिल है।",
      monthlyLabel: "महीने का प्लान",
      yearlyLabel: "सालाना (2 महीने शामिल)",
      perMonth: "/ महीना",
      perYear: "/ साल",
      recommended: "सबसे लोकप्रिय",
      cta: "फ्री डेमो बुक करें",
      upToStudents: "स्टूडेंट्स तक",
      storageLabel: "GB डॉक्यूमेंट और फोटो स्टोरेज",
      coreFeatures: "एडमिशन CRM, अटेंडेंस, DPPs और UPI फीस रिकॉर्ड",
      proctoringFeature: "ऑनलाइन टेस्ट कैमरा और फोकस निगरानी",
      customDomainFeature: "अपना कस्टम वेबसाइट डोमेन",
      multiBranchFeature: "मल्टी-ब्रांच मैनेजमेंट",
      planNames: {
        starter: "स्टार्टर एकेडमी",
        growth: "ग्रोथ इंस्टीट्यूट",
        pro: "एंटरप्राइज़ नेटवर्क",
      },
    },
    faq: {
      eyebrow: "अक्सर पूछे जाने वाले सवाल",
      heading: "कोचिंग डायरेक्टर्स और स्कूल प्रबंधन के आम सवाल",
      subheading: "लाइव डेमो बुक करने से पहले जरूरी जानकारी।",
      items: [
        {
          q: "हमारा इंस्टीट्यूट InstituteOS कितनी जल्दी शुरू कर सकता है?",
          a: "आपका इंस्टीट्यूट स्पेस तैयार होते ही डायरेक्टर को सुरक्षित अकाउंट सेटअप लिंक मिल जाता है। आप तुरंत बैच बना सकते हैं, टीचर्स जोड़ सकते हैं और वेबसाइट पब्लिश कर सकते हैं।",
        },
        {
          q: "क्या स्टूडेंट्स या पैरेंट्स को अलग से कोई भारी ऐप इंस्टॉल करना होगा?",
          a: "नहीं। हर पोर्टल Android और iPhone के मोबाइल ब्राउज़र में तेज़ी से और साफ खुलता है।",
        },
        {
          q: "क्या स्टूडेंट फीस लेने पर कोई गेटवे कमीशन लगता है?",
          a: "नहीं। पैरेंट्स व स्टूडेंट्स सीधे आपके इंस्टीट्यूट के UPI ID या बैंक खाते में भुगतान करके रेफरेंस नंबर डालते हैं, जिसे आपका स्टाफ वेरिफाई करके रसीद जारी करता है।",
        },
        {
          q: "हमारे इंस्टीट्यूट का डेटा दूसरे इंस्टीट्यूट्स से कैसे सुरक्षित रहता है?",
          a: "हर इंस्टीट्यूट का डेटा डेटाबेस स्तर पर अलग और सुरक्षित रखा जाता है, और हर यूज़र को सिर्फ उसके रोल के मुताबिक ही एक्सेस मिलता है।",
        },
      ],
    },
    demo: {
      eyebrow: "लाइव डेमो बुक करें",
      heading: "देखें कैसे InstituteOS आपके पूरे इंस्टीट्यूट को एक कंट्रोल में लाता है",
      subheading:
        "अपने इंस्टीट्यूट की जानकारी साझा करें। हमारी टीम आपको डायरेक्टर, मैनेजमेंट, टीचर, स्टूडेंट और पैरेंट पोर्टल लाइव दिखाएगी।",
      bullets: [
        "डायरेक्टर कमांड सेंटर और फीस डैशबोर्ड का लाइव डेमो",
        "आपके इंस्टीट्यूट की ब्रांडेड वेबसाइट और डायरेक्टर इनवाइट सेटअप",
        "एडमिशन, अटेंडेंस, ऑनलाइन टेस्ट और पैरेंट पोर्टल तैयार",
      ],
      formTitle: "फ्री डेमो बुक करें",
      labels: {
        fullName: "आपका पूरा नाम",
        instituteName: "इंस्टीट्यूट / स्कूल का नाम",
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
        notes: "जैसे: फीस हिसाब, पैरेंट्स अपडेट्स, एडमिशन, ऑनलाइन टेस्ट...",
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
        genericSubmit: "अनुरोध भेजा नहीं जा सका। कृपया जानकारी जांचें।",
      },
      submitIdle: "फ्री डेमो बुक करें",
      submitBusy: "भेजा जा रहा है...",
      submitSuccess:
        "धन्यवाद! आपका डेमो अनुरोध मिल गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।",
    },
    footer: {
      description:
        "कोचिंग इंस्टीट्यूट्स और स्कूलों के डायरेक्टर, मैनेजमेंट स्टाफ, टीचर्स, स्टूडेंट्स और पैरेंट्स को जोड़ने वाला कम्प्लीट प्लेटफॉर्म।",
      badge: "अलग इंस्टीट्यूट स्पेस और रोल-आधारित सुरक्षा",
      colPlatform: "प्लेटफॉर्म",
      colAccess: "शुरू करें",
      copyright: "InstituteOS. सर्वाधिकार सुरक्षित।",
      localeNote: "English और हिन्दी में उपलब्ध",
      ceoLink: "CEO कंट्रोल सेंटर",
    },
  },
};

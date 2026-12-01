export type MarketingLocale = "en" | "hi";

export interface MarketingCopy {
  common: {
    brandSubtitle: string;
    scheduleDemo: string;
    instituteLogin: string;
    languageLabel: string;
    sampleDataBadge: string;
    plannedBadge: string;
    liveBadge: string;
  };
  nav: {
    portals: string;
    workflow: string;
    features: string;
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
    roleChips: { id: string; label: string; summary: string }[];
    previewWindowTitle: string;
    previewSummaryMetrics: {
      label: string;
      value: string;
      note: string;
    }[];
    previewFeedTitle: string;
    previewFeedRows: { role: string; text: string; badge: string }[];
  };
  portals: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      id: "director" | "parent" | "student" | "teacher";
      tabLabel: string;
      screenTitle: string;
      screenSubtitle: string;
      coreMessage: string;
      supportingText: string;
      highlights: { text: string; planned?: boolean }[];
    }[];
    directorMock: {
      kpis: { label: string; value: string; delta: string }[];
      chartTitle: string;
      chartMonths: { label: string; collected: number; pending: number }[];
      collectedLegend: string;
      pendingLegend: string;
      staffTitle: string;
      staffRows: {
        name: string;
        role: string;
        duty: string;
        attendance: string;
        planned?: boolean;
      }[];
      employeeAttendanceTitle: string;
      employeeAttendanceNote: string;
    };
    parentMock: {
      studentHeader: string;
      batchLabel: string;
      attendanceTitle: string;
      attendanceSummary: string;
      attendanceDays: { day: string; status: "P" | "A" }[];
      testTitle: string;
      testRows: { test: string; score: string; trend: string }[];
      remarkTitle: string;
      remarkText: string;
      remarkAuthor: string;
      homeworkTitle: string;
      homeworkRows: { title: string; status: string }[];
      feeTitle: string;
      feeAmount: string;
      feeStatus: string;
      feeAction: string;
    };
    studentMock: {
      greeting: string;
      levelPill: string;
      resultsTitle: string;
      resultsChart: { label: string; pct: number }[];
      upcomingTestTitle: string;
      upcomingTestName: string;
      upcomingTestMeta: string;
      upcomingTestTimer: string;
      homeworkTitle: string;
      homeworkItems: { task: string; due: string }[];
      doubtTitle: string;
      doubtQuestion: string;
      doubtReply: string;
      competitionTitle: string;
      competitionRows: { rank: string; name: string; score: string }[];
    };
    teacherMock: {
      headerTitle: string;
      batches: string[];
      attendanceTitle: string;
      attendanceAction: string;
      attendanceStudents: { name: string; status: string }[];
      attentionTitle: string;
      attentionRows: { student: string; topic: string; action: string }[];
      homeworkTitle: string;
      homeworkText: string;
      doubtTitle: string;
      doubtText: string;
    };
  };
  spotlights: {
    eyebrow: string;
    heading: string;
    director: {
      badge: string;
      title: string;
      subtitle: string;
      groups: {
        heading: string;
        planned?: boolean;
        points: { text: string; planned?: boolean }[];
      }[];
    };
    parent: {
      badge: string;
      title: string;
      quote: string;
      groups: {
        heading: string;
        points: { text: string; planned?: boolean }[];
      }[];
    };
    student: {
      badge: string;
      title: string;
      quote: string;
      groups: {
        heading: string;
        planned?: boolean;
        points: { text: string; planned?: boolean }[];
      }[];
    };
    teacher: {
      badge: string;
      title: string;
      quote: string;
      points: { text: string; planned?: boolean }[];
    };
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
    mobileBadge: string;
    mobileHeading: string;
    mobileDescription: string;
    phoneHeaderSub: string;
    phoneHeaderTitle: string;
    phoneCards: { label: string; title: string }[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      title: string;
      tag: string;
      description: string;
      planned?: boolean;
    }[];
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
      brandSubtitle: "Coaching Institute Platform",
      scheduleDemo: "Schedule a Free Demo",
      instituteLogin: "Institute Login",
      languageLabel: "Choose language",
      sampleDataBadge: "Demonstration Preview",
      plannedBadge: "Planned Feature",
      liveBadge: "Available",
    },
    nav: {
      portals: "4 Portals",
      workflow: "Daily Workflow",
      features: "Capabilities",
      pricing: "Pricing",
      faqs: "FAQs",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      badge: "Built for Indian Coaching Institutes",
      headline: "Your Entire Institute. Every Person. One Connected Platform.",
      subheadline:
        "Admissions, staff management, student attendance, fees, online examinations, parent updates and student performance — bring everything together in one simple platform.",
      primaryCta: "Schedule a Free Demo",
      secondaryCta: "Explore the 4 Portals",
      roleChips: [
        {
          id: "director",
          label: "Director",
          summary: "Controls staff, admissions, fees & branch reports",
        },
        {
          id: "parent",
          label: "Parent",
          summary: "Sees attendance, test marks, homework & fees",
        },
        {
          id: "student",
          label: "Student",
          summary: "Takes tests, tracks weak topics & competes",
        },
        {
          id: "teacher",
          label: "Teacher",
          summary: "Marks attendance, assigns practice & guides batches",
        },
      ],
      previewWindowTitle: "apex-academy.instituteos.app — Connected Institute Overview",
      previewSummaryMetrics: [
        { label: "Total Students", value: "486", note: "Across 8 active batches" },
        { label: "Today's Attendance", value: "93%", note: "Marked by batch teachers" },
        { label: "Fee Collection", value: "₹6.4L", note: "₹1.1L pending reminders" },
        { label: "Staff Present", value: "14 / 15", note: "12 teachers · 3 staff" },
      ],
      previewFeedTitle: "Live Institute Activity Across Roles",
      previewFeedRows: [
        {
          role: "Admission Staff",
          text: "New enquiry follow-up scheduled for JEE 2-Year Batch",
          badge: "Admissions",
        },
        {
          role: "Teacher",
          text: "Morning Physics attendance saved & practice sheet assigned",
          badge: "Classroom",
        },
        {
          role: "Student",
          text: "Completed Sunday Mock Test · Score & weak topics ready",
          badge: "Exam",
        },
        {
          role: "Parent",
          text: "Received attendance alert & submitted Term 2 UPI reference",
          badge: "Parent Update",
        },
      ],
    },
    portals: {
      eyebrow: "4 Dedicated Experiences",
      heading: "See what everyone in your institute can do inside InstituteOS",
      subheading:
        "Switch between the four portals below to preview the real daily tools designed for Directors, Parents, Students, and Teachers.",
      items: [
        {
          id: "director",
          tabLabel: "Director Portal",
          screenTitle: "Director Control Screen",
          screenSubtitle: "Complete institute health without chasing registers",
          coreMessage:
            "Understand your admissions, staff duties, attendance, and fees in one glance.",
          supportingText:
            "Assign attendance and admission responsibilities to specific employees, monitor fee collections vs pending dues, send parent reminders, and review batch performance.",
          highlights: [
            { text: "Add employees, teachers & counsellors and assign clear duties" },
            { text: "Monitor total students, new admissions, fees collected & pending dues" },
            { text: "Manage batches, classes, announcements & scholarship approvals" },
            {
              text: "Location & camera-photo employee attendance verification",
              planned: true,
            },
          ],
        },
        {
          id: "parent",
          tabLabel: "Parent Portal",
          screenTitle: "Parent Progress Screen",
          screenSubtitle: "Everything about your child on your phone",
          coreMessage:
            "Know how your child is doing — even when you are not at the institute.",
          supportingText:
            "Parents see daily attendance, repeated absences, test-by-test progress, homework completion, teacher remarks, and fee reminders from home.",
          highlights: [
            { text: "Check daily present/absent status and spot repeated absences early" },
            { text: "Track test marks over time, subject progress & teacher remarks" },
            { text: "View assigned, submitted, and pending homework status" },
            { text: "Get fee reminders, submit UPI payment details & view receipts" },
          ],
        },
        {
          id: "student",
          tabLabel: "Student Portal",
          screenTitle: "Student Learning & Exam Screen",
          screenSubtitle: "Built for active practice, testing, and growth",
          coreMessage: "Study. Take Tests. Track Your Progress. Compete. Improve.",
          supportingText:
            "Students attempt timed and camera-monitored online tests, compare scores over time, fix weak topics, interact with teachers, and join institute competitions.",
          highlights: [
            { text: "Take timed online exams (with camera monitoring when enabled)" },
            { text: "Compare current test marks with previous exams & spot weak topics" },
            { text: "Access homework & daily practice sheets in one place" },
            {
              text: "Ask teachers doubts & join competitive tests with leaderboards",
              planned: true,
            },
          ],
        },
        {
          id: "teacher",
          tabLabel: "Teacher Portal",
          screenTitle: "Teacher Classroom Screen",
          screenSubtitle: "Organized daily teaching without register headaches",
          coreMessage:
            "Spend less time managing registers and more time helping students learn.",
          supportingText:
            "Mark daily batch attendance in seconds, assign practice sheets, conduct online tests, write individual student remarks, and identify learners who need extra help.",
          highlights: [
            { text: "Mark student attendance and manage assigned batches effortlessly" },
            { text: "Create online tests, assign homework & review performance" },
            { text: "Spot weak students early, add remarks & update parents" },
            { text: "Reply to student academic doubts directly", planned: true },
          ],
        },
      ],
      directorMock: {
        kpis: [
          { label: "Total Students", value: "486", delta: "+38 this month" },
          { label: "Fees Collected", value: "₹6,42,000", delta: "85% of target" },
          { label: "Pending Fees", value: "₹1,14,000", delta: "42 reminders sent" },
          { label: "Daily Attendance", value: "93.2%", delta: "8 batches marked" },
        ],
        chartTitle: "Monthly Fee Collection vs Pending Dues",
        chartMonths: [
          { label: "Jul", collected: 68, pending: 22 },
          { label: "Aug", collected: 74, pending: 18 },
          { label: "Sep", collected: 80, pending: 16 },
          { label: "Oct", collected: 88, pending: 14 },
          { label: "Nov", collected: 92, pending: 12 },
        ],
        collectedLegend: "Collected",
        pendingLegend: "Pending",
        staffTitle: "Staff Responsibilities & Attendance",
        staffRows: [
          {
            name: "Prof. Arvind Deshmukh",
            role: "Senior Physics Teacher",
            duty: "JEE Batch A & B · Mock Tests",
            attendance: "Marked at campus · 08:15 AM",
          },
          {
            name: "Sneha Kulkarni",
            role: "Admission & Office Staff",
            duty: "Enquiry Follow-Ups & Fee Receipts",
            attendance: "Marked at campus · 09:02 AM",
          },
          {
            name: "Rohan Patil",
            role: "Attendance Coordinator",
            duty: "Morning & Evening Batch Attendance",
            attendance: "Location + Photo Check",
            planned: true,
          },
        ],
        employeeAttendanceTitle: "Location & Camera Employee Attendance",
        employeeAttendanceNote:
          "Staff capture a time-stamped campus photo so Directors can verify physical presence.",
      },
      parentMock: {
        studentHeader: "Aarav Sharma · Class 11 JEE Batch",
        batchLabel: "Morning Batch · Main Campus",
        attendanceTitle: "This Week's Attendance",
        attendanceSummary: "5 of 6 days present (Mon–Sat)",
        attendanceDays: [
          { day: "Mon", status: "P" },
          { day: "Tue", status: "P" },
          { day: "Wed", status: "A" },
          { day: "Thu", status: "P" },
          { day: "Fri", status: "P" },
          { day: "Sat", status: "P" },
        ],
        testTitle: "Recent Test Progress",
        testRows: [
          { test: "Physics Unit Test 3", score: "84 / 100", trend: "+9% vs last test" },
          { test: "Chemistry Mock 2", score: "78 / 100", trend: "+4% vs last test" },
          { test: "Maths Weekly Quiz", score: "71 / 100", trend: "Needs revision in Calculus" },
        ],
        remarkTitle: "Teacher Remark",
        remarkText:
          "\"Aarav's Mechanics speed improved this week. Complete the 20 Calculus practice questions before Saturday.\"",
        remarkAuthor: "Prof. Arvind Deshmukh · Physics Mentor",
        homeworkTitle: "Homework Status",
        homeworkRows: [
          { title: "Physics Sheet #14 — Kinematics", status: "Submitted" },
          { title: "Maths Practice — Limits & Continuity", status: "Pending" },
        ],
        feeTitle: "Fee Status",
        feeAmount: "Term 2 Installment: ₹25,000",
        feeStatus: "Reminder sent · Pay via institute UPI",
        feeAction: "Paid Term 1 (₹30,000) · Receipt Ready",
      },
      studentMock: {
        greeting: "Welcome back, Aarav · Level A",
        levelPill: "Target: JEE Main & Advanced",
        resultsTitle: "Your Score Improvement",
        resultsChart: [
          { label: "Test 1", pct: 64 },
          { label: "Test 2", pct: 71 },
          { label: "Test 3", pct: 76 },
          { label: "Test 4", pct: 84 },
        ],
        upcomingTestTitle: "Upcoming Online Exam",
        upcomingTestName: "All-Batch Physics & Chemistry Mock",
        upcomingTestMeta: "90 Mins · Camera Monitoring Enabled",
        upcomingTestTimer: "Starts in 02h : 15m",
        homeworkTitle: "Pending Homework & Practice",
        homeworkItems: [
          { task: "Calculus Weak-Topic Practice Sheet", due: "Due Today" },
          { task: "Organic Mechanisms DPP #11", due: "Due Tomorrow" },
        ],
        doubtTitle: "Ask Teacher a Doubt",
        doubtQuestion: "How do I find tension when two blocks accelerate on a wedge?",
        doubtReply: "Teacher reply: Draw separate free-body diagrams along the incline...",
        competitionTitle: "Institute Competition Leaderboard",
        competitionRows: [
          { rank: "#1", name: "Ananya Verma", score: "276 / 300" },
          { rank: "#2", name: "Aarav Sharma (You)", score: "268 / 300" },
          { rank: "#3", name: "Karan Joshi", score: "261 / 300" },
        ],
      },
      teacherMock: {
        headerTitle: "Today's Faculty Workspace",
        batches: ["JEE Morning A", "NEET Target B", "Class 10 Foundation"],
        attendanceTitle: "Quick Batch Attendance · JEE Morning A",
        attendanceAction: "Save Attendance (1 Click)",
        attendanceStudents: [
          { name: "Aarav Sharma", status: "Present" },
          { name: "Diya Patel", status: "Present" },
          { name: "Kabir Mehta", status: "Absent (Parent Notified)" },
        ],
        attentionTitle: "Students Needing Extra Attention",
        attentionRows: [
          {
            student: "Kabir Mehta",
            topic: "Missed 3 classes · Thermodynamics",
            action: "Assign remedial sheet",
          },
          {
            student: "Riya Deshmukh",
            topic: "Low accuracy in Rotational Motion",
            action: "Add remark for parent",
          },
        ],
        homeworkTitle: "Homework Assigned Today",
        homeworkText: "24 of 32 students submitted Electrostatics Sheet #8",
        doubtTitle: "Student Doubt Queue",
        doubtText: "3 academic doubts waiting for your reply",
      },
    },
    spotlights: {
      eyebrow: "Inside Every Portal",
      heading: "Built around real daily work in Indian coaching institutes",
      director: {
        badge: "A. Director Portal",
        title: "Complete control over staff, operations, attendance, and finances",
        subtitle:
          "Know the exact condition of your entire institute without checking multiple registers or chasing different staff members for daily updates.",
        groups: [
          {
            heading: "Employee & Staff Management",
            points: [
              { text: "Add teachers, counsellors, and office staff with specific roles" },
              { text: "Assign attendance duty or fee verification to designated staff" },
              { text: "Monitor assigned responsibilities across branches" },
            ],
          },
          {
            heading: "Daily Institute Operations",
            points: [
              { text: "Track student admissions, follow-ups, and batch enrollments" },
              { text: "Manage batches, classes, and institute announcements" },
              { text: "Send pending fee reminders directly to parents" },
              { text: "Structured batch timetables and schedules", planned: true },
            ],
          },
          {
            heading: "Employee Location & Photo Attendance",
            planned: true,
            points: [
              { text: "Location-based check-in when staff arrive at the institute", planned: true },
              { text: "Time-stamped photo captured via employee's device camera", planned: true },
              { text: "Daily staff attendance reports for the Director", planned: true },
            ],
          },
          {
            heading: "Visual Institute Analytics",
            points: [
              { text: "Total students, new admissions, and daily batch attendance" },
              { text: "Fee collection vs pending dues and income summaries" },
              { text: "Batch-wise and student-wise exam performance trends" },
            ],
          },
        ],
      },
      parent: {
        badge: "B. Parent Portal",
        title: "Keep parents informed and confident every single day",
        quote:
          "\"Know how your child is doing — even when you are not at the institute.\"",
        groups: [
          {
            heading: "Attendance & Discipline",
            points: [
              { text: "Daily present and absent updates with full history" },
              { text: "Helps parents spot repeated absences immediately" },
            ],
          },
          {
            heading: "Academic Progress & Homework",
            points: [
              { text: "Test-by-test marks, previous history & subject progress" },
              { text: "Teacher remarks plus completed and pending homework status" },
            ],
          },
          {
            heading: "Fees & Institute Communication",
            points: [
              { text: "Clear fee due reminders, UPI submission & payment receipts" },
              { text: "Important announcements, exam dates, and teacher updates" },
            ],
          },
        ],
      },
      student: {
        badge: "C. Student Portal",
        title: "Keep students active, tested, and steadily improving",
        quote: "\"Study. Take Tests. Track Your Progress. Compete. Improve.\"",
        groups: [
          {
            heading: "Results & Topic Improvement",
            points: [
              { text: "Compare current test marks against previous exams" },
              { text: "Spot weak subjects and get targeted extra practice sheets" },
            ],
          },
          {
            heading: "Online & Monitored Examinations",
            points: [
              { text: "Clear exam instructions, countdown timers & instant results" },
              { text: "Camera-monitored online tests when enabled by the institute" },
            ],
          },
          {
            heading: "Doubts & Competitive Exams",
            planned: true,
            points: [
              { text: "Access homework & daily practice assignments anytime" },
              { text: "Ask teachers academic doubts and read guidance", planned: true },
              {
                text: "Join institute competitions with rankings & prize recognition",
                planned: true,
              },
            ],
          },
        ],
      },
      teacher: {
        badge: "D. Teacher Portal",
        title: "Make teaching organized and focused on student results",
        quote:
          "\"Spend less time managing registers and more time helping students learn.\"",
        points: [
          { text: "Mark student attendance and manage assigned batches in seconds" },
          { text: "Assign homework and daily practice sheets" },
          { text: "Create online tests and evaluate student performance" },
          { text: "Identify weak students and add individual remarks" },
          { text: "Share academic updates with parents cleanly" },
          { text: "Respond to student doubts in one organized queue", planned: true },
        ],
      },
    },
    workflow: {
      eyebrow: "Real-Life Institute Story",
      heading:
        "Imagine Managing Your Entire Institute Without Chasing Registers, Messages and Reports.",
      subheading:
        "Follow how one student journey flows automatically across your staff, teachers, parents, and Director dashboard.",
      playLabel: "Auto-Play Steps",
      pauseLabel: "Pause Steps",
      steps: [
        {
          stepNumber: "01",
          actor: "Public Website",
          title: "A new student enquiry arrives",
          detail: "A parent submits an admission enquiry right from your institute website.",
        },
        {
          stepNumber: "02",
          actor: "Admission Team",
          title: "Counsellor follows up",
          detail: "Your staff logs the call, schedules an admission test, and tracks the lead.",
        },
        {
          stepNumber: "03",
          actor: "Director / Admin",
          title: "Student joins a batch",
          detail: "After enrollment, the student is placed into the right batch and fee plan.",
        },
        {
          stepNumber: "04",
          actor: "Teacher / Staff",
          title: "Attendance is recorded",
          detail: "Daily attendance is marked in seconds without passing around paper registers.",
        },
        {
          stepNumber: "05",
          actor: "Teacher",
          title: "Homework is assigned",
          detail: "Teachers send daily practice sheets and track who has submitted.",
        },
        {
          stepNumber: "06",
          actor: "Student",
          title: "Student takes an online test",
          detail: "Timed test runs smoothly with protected answers and camera checks if enabled.",
        },
        {
          stepNumber: "07",
          actor: "System + Teacher",
          title: "Result & weak topics appear",
          detail: "Scores are calculated automatically and weak topics are highlighted.",
        },
        {
          stepNumber: "08",
          actor: "Parent Portal",
          title: "Parents get progress updates",
          detail: "Parents see attendance, test marks, and teacher remarks on their phone.",
        },
        {
          stepNumber: "09",
          actor: "Fees & Accounts",
          title: "Fee reminder reaches parent",
          detail: "Parents pay directly to your institute UPI/bank and receive an approved receipt.",
        },
        {
          stepNumber: "10",
          actor: "Director Dashboard",
          title: "Director sees everything in one place",
          detail: "Admissions, attendance, results, and fee totals update live without asking anyone.",
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "Institute Website & Branding",
      websiteHeading:
        "Your own branded institute website connected straight to your admissions list",
      websiteDescription:
        "Showcase your courses, teachers, announcements, and parent-approved student results under your institute's own name and colors. Every enquiry goes straight into your admission pipeline.",
      previewThemeLabel: "Try Colors:",
      liveTag: "Connected Website",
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
            "View batch timings, meet our faculty, check parent-approved results, and send an admission enquiry online.",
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
            "View batch timings, meet our faculty, check parent-approved results, and send an admission enquiry online.",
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
            "View batch timings, meet our faculty, check parent-approved results, and send an admission enquiry online.",
        },
      ],
      websiteBlocks: [
        {
          title: "Course & Batch Details",
          desc: "Show exam tracks, eligibility, and timings clearly",
        },
        {
          title: "Teacher Profiles",
          desc: "Highlight your faculty's subjects and experience",
        },
        {
          title: "Approved Toppers",
          desc: "Display student results after parent permission",
        },
      ],
      mobileBadge: "Works On Any Mobile Phone",
      mobileHeading: "Easy for parents, students, teachers, and staff on their phones",
      mobileDescription:
        "No heavy downloads needed. Everyone opens your institute portal straight on their smartphone browser with clear screens and simple buttons.",
      phoneHeaderSub: "Parent & Student Mobile View",
      phoneHeaderTitle: "Today's Summary",
      phoneCards: [
        {
          label: "Morning Attendance",
          title: "Marked Present · Physics Class",
        },
        {
          label: "Homework & Practice",
          title: "Kinematics Practice Sheet Due Tonight",
        },
        {
          label: "Fee Installment",
          title: "Submit UPI Reference or View Receipt",
        },
      ],
    },
    capabilities: {
      eyebrow: "More Institute Capabilities",
      heading: "Everything needed to run single-branch or multi-branch academies",
      subheading:
        "Current operational modules alongside clearly marked upcoming roadmap capabilities.",
      items: [
        {
          title: "Multiple Branches & Campuses",
          tag: "Available",
          description:
            "Manage separate campuses under one institute account with combined Director visibility.",
        },
        {
          title: "Admissions & Enquiry Tracking",
          tag: "Available",
          description:
            "Capture enquiries, assign counsellor follow-ups, schedule admission tests, and convert to students.",
        },
        {
          title: "Scholarships & Remedial Support",
          tag: "Available",
          description:
            "Offer merit scholarship slabs with Director approval and assign extra practice for weak topics.",
        },
        {
          title: "Online Tests & Question Bank",
          tag: "Available",
          description:
            "Organize questions by subject and topic, run timed tests, and check answers automatically.",
        },
        {
          title: "Fee Records & UPI Verification",
          tag: "Available",
          description:
            "Set installment plans, verify direct UPI or bank references, and keep clean payment histories.",
        },
        {
          title: "Announcements & Parent Alerts",
          tag: "Available",
          description:
            "Publish holiday notices, scholarship test dates, and batch updates directly to parents and students.",
        },
        {
          title: "Staff Responsibilities & Access",
          tag: "Available",
          description:
            "Assign clear duties to teachers, counsellors, and office administrators without sharing everything.",
        },
        {
          title: "Employee Geo + Photo Attendance",
          tag: "Planned Feature",
          planned: true,
          description:
            "Upcoming location and camera-verified staff check-in to help Directors verify campus presence.",
        },
      ],
    },
    security: {
      eyebrow: "Privacy & Trust",
      heading: "Your institute's records stay private, separate, and protected",
      subheading:
        "You trust us with student details, exam papers, and fee records. Every institute's workspace is kept strictly private from everyone else.",
      items: [
        {
          title: "Separate Workspace For Every Institute",
          detail:
            "Other institutes cannot view or access your students' records, enquiries, or fee details.",
        },
        {
          title: "Fair & Protected Online Exams",
          detail:
            "Correct answers remain hidden from students during exams while results are checked automatically.",
        },
        {
          title: "Private Documents & Exam Photos",
          detail:
            "Admission documents, payment proofs, and exam snapshots are visible only to authorized institute staff.",
        },
        {
          title: "Parent Permission For Results",
          detail:
            "Student topper names and photos appear on your public website only after parent approval.",
        },
        {
          title: "Clear Role Limits",
          detail:
            "Directors, staff, teachers, students, and parents only see the information meant for their role.",
        },
        {
          title: "Saved Record Of Approvals",
          detail:
            "Fee approvals, scholarship decisions, and account updates are recorded cleanly with timestamps.",
        },
      ],
    },
    pricing: {
      eyebrow: "Simple Pricing",
      heading: "Clear plans with zero commission on student fees",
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
          q: "Are employee location attendance, doubt desk, and prize competitions live now?",
          a: "These capabilities are part of our active product roadmap and are clearly marked as Planned Features on this page. All core portals—admissions, batches, student attendance, online tests, scholarships, fees, parent tracking, and institute websites—are ready today.",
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
      heading: "See how InstituteOS connects your entire institute",
      subheading:
        "Tell us a little about your institute. Our team will show you all four portals live and help set up your institute workspace and Director account.",
      bullets: [
        "Live walkthrough of Director, Parent, Student & Teacher portals",
        "Your own institute website and Director login setup",
        "Fee installments, scholarships, and parent tracking ready to go",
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
        notes: "e.g., Parent updates, fee tracking, online tests, staff management...",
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
        "One connected platform uniting coaching institute Directors, staff, teachers, students, and parents.",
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
      brandSubtitle: "कोचिंग इंस्टीट्यूट प्लेटफॉर्म",
      scheduleDemo: "फ्री डेमो बुक करें",
      instituteLogin: "इंस्टीट्यूट लॉगिन",
      languageLabel: "भाषा चुनें",
      sampleDataBadge: "डेमो प्रीव्यू डेटा",
      plannedBadge: "जल्द आ रहा है",
      liveBadge: "उपलब्ध",
    },
    nav: {
      portals: "4 पोर्टल",
      workflow: "रोज़ का काम",
      features: "फीचर्स",
      pricing: "प्लान और कीमत",
      faqs: "सवाल-जवाब",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
    },
    hero: {
      badge: "भारतीय कोचिंग इंस्टीट्यूट्स के लिए बनाया गया",
      headline: "आपका पूरा इंस्टीट्यूट। हर व्यक्ति। एक ही प्लेटफॉर्म।",
      subheadline:
        "एडमिशन, स्टाफ मैनेजमेंट, स्टूडेंट्स की अटेंडेंस, फीस, ऑनलाइन टेस्ट, पैरेंट्स अपडेट्स और स्टूडेंट परफॉर्मेंस — सब कुछ एक ही आसान प्लेटफॉर्म पर।",
      primaryCta: "फ्री डेमो बुक करें",
      secondaryCta: "चारों पोर्टल देखें",
      roleChips: [
        {
          id: "director",
          label: "डायरेक्टर",
          summary: "स्टाफ, एडमिशन, फीस और ब्रांच रिपोर्ट संभालें",
        },
        {
          id: "parent",
          label: "पैरेंट्स",
          summary: "अटेंडेंस, टेस्ट के नंबर, होमवर्क और फीस देखें",
        },
        {
          id: "student",
          label: "स्टूडेंट",
          summary: "टेस्ट दें, कमज़ोर टॉपिक सुधारें और आगे बढ़ें",
        },
        {
          id: "teacher",
          label: "टीचर",
          summary: "अटेंडेंस लगाएं, होमवर्क दें और बैच संभालें",
        },
      ],
      previewWindowTitle: "apex-academy.instituteos.app — जुड़ा हुआ इंस्टीट्यूट डैशबोर्ड",
      previewSummaryMetrics: [
        { label: "कुल स्टूडेंट्स", value: "486", note: "8 सक्रिय बैच में" },
        { label: "आज की अटेंडेंस", value: "93%", note: "बैच टीचर्स द्वारा दर्ज" },
        { label: "फीस कलेक्शन", value: "₹6.4L", note: "₹1.1L रिमाइंडर बाकी" },
        { label: "आज का स्टाफ", value: "14 / 15", note: "12 टीचर · 3 ऑफिस स्टाफ" },
      ],
      previewFeedTitle: "हर रोल में चल रहा लाइव काम",
      previewFeedRows: [
        {
          role: "एडमिशन स्टाफ",
          text: "JEE 2-ईयर बैच के लिए नई इन्क्वायरी का फॉलो-अप तय हुआ",
          badge: "एडमिशन",
        },
        {
          role: "टीचर",
          text: "सुबह की फिजिक्स अटेंडेंस सेव हुई और प्रैक्टिस शीट भेजी गई",
          badge: "क्लासरूम",
        },
        {
          role: "स्टूडेंट",
          text: "संडे मॉक टेस्ट पूरा · स्कोर और कमज़ोर टॉपिक तैयार",
          badge: "एग्जाम",
        },
        {
          role: "पैरेंट्स",
          text: "अटेंडेंस अलर्ट मिला और टर्म 2 की UPI पेमेंट जानकारी भेजी",
          badge: "पैरेंट अपडेट",
        },
      ],
    },
    portals: {
      eyebrow: "4 अलग-अलग अनुभव",
      heading: "देखें कि आपके इंस्टीट्यूट में हर कोई InstituteOS से क्या कर सकता है",
      subheading:
        "नीचे चारों पोर्टल बदलकर देखें कि डायरेक्टर, पैरेंट्स, स्टूडेंट और टीचर को रोज़ के काम में कैसी स्क्रीन मिलती है।",
      items: [
        {
          id: "director",
          tabLabel: "डायरेक्टर पोर्टल",
          screenTitle: "डायरेक्टर कंट्रोल स्क्रीन",
          screenSubtitle: "बिना रजिस्टर मांगे पूरे इंस्टीट्यूट की साफ तस्वीर",
          coreMessage:
            "एडमिशन, स्टाफ की ज़िम्मेदारी, अटेंडेंस और फीस की पूरी स्थिति एक नज़र में जानें।",
          supportingText:
            "अलग-अलग स्टाफ को अटेंडेंस या एडमिशन का काम सौंपें, आई हुई और बाकी फीस देखें, पैरेंट्स को रिमाइंडर भेजें और हर बैच की प्रगति देखें।",
          highlights: [
            { text: "टीचर्स, काउंसलर और ऑफिस स्टाफ जोड़ें व अलग काम सौंपें" },
            { text: "कुल स्टूडेंट्स, नए एडमिशन, आई फीस और बकाया एक साथ देखें" },
            { text: "बैच, क्लास, सूचनाएं और स्कॉलरशिप अप्रूवल संभालें" },
            {
              text: "लोकेशन और डिवाइस कैमरे की फोटो से स्टाफ अटेंडेंस चेक",
              planned: true,
            },
          ],
        },
        {
          id: "parent",
          tabLabel: "पैरेंट पोर्टल",
          screenTitle: "पैरेंट प्रोग्रेस स्क्रीन",
          screenSubtitle: "बच्चे की पूरी पढ़ाई और उपस्थिति आपके फोन पर",
          coreMessage:
            "बच्चा इंस्टीट्यूट में क्या कर रहा है, उसकी पढ़ाई कैसी चल रही है — सब जानिए अपने फोन से।",
          supportingText:
            "पैरेंट्स रोज़ की अटेंडेंस, लगातार छुट्टियां, हर टेस्ट का स्कोर, होमवर्क की स्थिति, टीचर की टिप्पणी और फीस की तारीख घर बैठे देख सकते हैं।",
          highlights: [
            { text: "रोज़ का उपस्थित/अनुपस्थित रिकॉर्ड और लगातार छुट्टी पर ध्यान" },
            { text: "पिछले और नए टेस्ट के नंबर, सुधार और टीचर के रिमार्क देखें" },
            { text: "दिया गया, जमा हुआ और बाकी होमवर्क आसानी से देखें" },
            { text: "फीस रिमाइंडर पाएं, UPI डिटेल भेजें और रसीद डाउनलोड करें" },
          ],
        },
        {
          id: "student",
          tabLabel: "स्टूडेंट पोर्टल",
          screenTitle: "स्टूडेंट लर्निंग और टेस्ट स्क्रीन",
          screenSubtitle: "सिर्फ रिजल्ट देखने के लिए नहीं — सीखने और आगे बढ़ने के लिए",
          coreMessage:
            "पढ़ो, टेस्ट दो, अपनी प्रोग्रेस देखो और कॉम्पिटिशन में आगे बढ़ो।",
          supportingText:
            "स्टूडेंट्स ऑनलाइन टेस्ट देते हैं (कैमरा निगरानी के साथ जब चालू हो), अपने पिछले नंबरों से तुलना करते हैं, कमज़ोर टॉपिक सुधारते हैं और कॉम्पिटिशन में हिस्सा लेते हैं।",
          highlights: [
            { text: "समयबद्ध ऑनलाइन टेस्ट दें (ज़रूरत होने पर कैमरा निगरानी के साथ)" },
            { text: "पुराने और नए रिजल्ट की तुलना करें व कमज़ोर विषय पहचानें" },
            { text: "होमवर्क और रोज़ की प्रैक्टिस शीट एक ही जगह पाएं" },
            {
              text: "टीचर्स से डाउट पूछें और इनाम वाले कॉम्पिटिशन में रैंक देखें",
              planned: true,
            },
          ],
        },
        {
          id: "teacher",
          tabLabel: "टीचर पोर्टल",
          screenTitle: "टीचर क्लासरूम स्क्रीन",
          screenSubtitle: "रजिस्टर की झंझट के बिना व्यवस्थित पढ़ाई",
          coreMessage:
            "रजिस्टर संभालने में कम समय लगाएं और स्टूडेंट्स को सिखाने पर ज़्यादा ध्यान दें।",
          supportingText:
            "कुछ सेकंड में क्लास अटेंडेंस लगाएं, होमवर्क और टेस्ट दें, कमज़ोर स्टूडेंट्स को पहचानें, हर बच्चे के लिए रिमार्क लिखें और पैरेंट्स को अपडेट भेजें।",
          highlights: [
            { text: "तुरंत क्लास अटेंडेंस लगाएं और अपने बैच संभालें" },
            { text: "होमवर्क दें, टेस्ट बनाएं और स्टूडेंट परफॉर्मेंस चेक करें" },
            { text: "कमज़ोर बच्चों को पहचानें, रिमार्क लिखें और पैरेंट्स को बताएं" },
            { text: "स्टूडेंट्स के पढ़ाई के डाउट सीधे पोर्टल पर हल करें", planned: true },
          ],
        },
      ],
      directorMock: {
        kpis: [
          { label: "कुल स्टूडेंट्स", value: "486", delta: "इस महीने +38 नए" },
          { label: "फीस जमा हुई", value: "₹6,42,000", delta: "लक्ष्य का 85%" },
          { label: "बाकी फीस", value: "₹1,14,000", delta: "42 रिमाइंडर भेजे" },
          { label: "आज की अटेंडेंस", value: "93.2%", delta: "8 बैच दर्ज" },
        ],
        chartTitle: "महीने के हिसाब से फीस कलेक्शन बनाम बाकी फीस",
        chartMonths: [
          { label: "जुलाई", collected: 68, pending: 22 },
          { label: "अगस्त", collected: 74, pending: 18 },
          { label: "सितं", collected: 80, pending: 16 },
          { label: "अक्टू", collected: 88, pending: 14 },
          { label: "नवं", collected: 92, pending: 12 },
        ],
        collectedLegend: "जमा हुई",
        pendingLegend: "बाकी",
        staffTitle: "स्टाफ की ज़िम्मेदारियां और अटेंडेंस",
        staffRows: [
          {
            name: "प्रो. अरविंद देशमुख",
            role: "सीनियर फिजिक्स टीचर",
            duty: "JEE बैच A व B · मॉक टेस्ट",
            attendance: "कैंपस पर दर्ज · 08:15 AM",
          },
          {
            name: "स्नेहा कुलकर्णी",
            role: "एडमिशन व ऑफिस स्टाफ",
            duty: "इन्क्वायरी फॉलो-अप व फीस रसीद",
            attendance: "कैंपस पर दर्ज · 09:02 AM",
          },
          {
            name: "रोहन पाटिल",
            role: "अटेंडेंस कोऑर्डिनेटर",
            duty: "सुबह व शाम बैच अटेंडेंस",
            attendance: "लोकेशन + फोटो चेक",
            planned: true,
          },
        ],
        employeeAttendanceTitle: "लोकेशन और कैमरे से स्टाफ अटेंडेंस",
        employeeAttendanceNote:
          "कर्मचारी अपने फोन कैमरे से समय के साथ फोटो लेते हैं ताकि डायरेक्टर कैंपस उपस्थिति देख सकें।",
      },
      parentMock: {
        studentHeader: "आरव शर्मा · क्लास 11 JEE बैच",
        batchLabel: "सुबह का बैच · मेन कैंपस",
        attendanceTitle: "इस हफ्ते की अटेंडेंस",
        attendanceSummary: "6 में से 5 दिन उपस्थित (सोम–शनि)",
        attendanceDays: [
          { day: "सोम", status: "P" },
          { day: "मंगल", status: "P" },
          { day: "बुध", status: "A" },
          { day: "गुरु", status: "P" },
          { day: "शुक्र", status: "P" },
          { day: "शनि", status: "P" },
        ],
        testTitle: "पिछले टेस्ट के नंबर",
        testRows: [
          { test: "फिजिक्स यूनिट टेस्ट 3", score: "84 / 100", trend: "पिछले से +9% सुधार" },
          { test: "केमिस्ट्री मॉक 2", score: "78 / 100", trend: "पिछले से +4% सुधार" },
          { test: "मैथ्स साप्ताहिक टेस्ट", score: "71 / 100", trend: "Calculus में अभ्यास ज़रूरी" },
        ],
        remarkTitle: "टीचर का रिमार्क",
        remarkText:
          "\"इस हफ्ते आरव की Mechanics की स्पीड अच्छी हुई है। शनिवार से पहले Calculus के 20 सवाल पूरे करें।\"",
        remarkAuthor: "प्रो. अरविंद देशमुख · फिजिक्स टीचर",
        homeworkTitle: "होमवर्क की स्थिति",
        homeworkRows: [
          { title: "फिजिक्स शीट #14 — Kinematics", status: "जमा हो गया" },
          { title: "मैथ्स प्रैक्टिस — Limits", status: "बाकी है" },
        ],
        feeTitle: "फीस की स्थिति",
        feeAmount: "टर्म 2 किस्त: ₹25,000",
        feeStatus: "रिमाइंडर भेजा गया · इंस्टीट्यूट UPI से भरें",
        feeAction: "टर्म 1 जमा (₹30,000) · रसीद तैयार",
      },
      studentMock: {
        greeting: "स्वागत है, आरव · लेवल A",
        levelPill: "लक्ष्य: JEE Main और Advanced",
        resultsTitle: "आपके नंबरों में सुधार",
        resultsChart: [
          { label: "टेस्ट 1", pct: 64 },
          { label: "टेस्ट 2", pct: 71 },
          { label: "टेस्ट 3", pct: 76 },
          { label: "टेस्ट 4", pct: 84 },
        ],
        upcomingTestTitle: "आने वाला ऑनलाइन टेस्ट",
        upcomingTestName: "फिजिक्स और केमिस्ट्री कम्बाइंड मॉक",
        upcomingTestMeta: "90 मिनट · कैमरा निगरानी चालू",
        upcomingTestTimer: "02 घंटे : 15 मिनट में शुरू",
        homeworkTitle: "बाकी होमवर्क और प्रैक्टिस",
        homeworkItems: [
          { task: "Calculus कमज़ोर टॉपिक प्रैक्टिस शीट", due: "आज शाम तक" },
          { task: "Organic Chemistry शीट #11", due: "कल तक" },
        ],
        doubtTitle: "टीचर से डाउट पूछें",
        doubtQuestion: "वेज पर दो ब्लॉक साथ फिसलें तो टेंशन कैसे निकालें?",
        doubtReply: "टीचर का जवाब: दोनों ब्लॉक के लिए अलग-अलग बल आरेख बनाएं...",
        competitionTitle: "इंस्टीट्यूट कॉम्पिटिशन लीडरबोर्ड",
        competitionRows: [
          { rank: "#1", name: "अनन्या वर्मा", score: "276 / 300" },
          { rank: "#2", name: "आरव शर्मा (आप)", score: "268 / 300" },
          { rank: "#3", name: "करण जोशी", score: "261 / 300" },
        ],
      },
      teacherMock: {
        headerTitle: "आज का टीचर डैशबोर्ड",
        batches: ["JEE सुबह A", "NEET टारगेट B", "क्लास 10 फाउंडेशन"],
        attendanceTitle: "बैच अटेंडेंस · JEE सुबह A",
        attendanceAction: "अटेंडेंस सेव करें",
        attendanceStudents: [
          { name: "आरव शर्मा", status: "उपस्थित" },
          { name: "दिया पटेल", status: "उपस्थित" },
          { name: "कबीर मेहता", status: "अनुपस्थित (पैरेंट को सूचना)" },
        ],
        attentionTitle: "जिन स्टूडेंट्स पर खास ध्यान देना है",
        attentionRows: [
          {
            student: "कबीर मेहता",
            topic: "3 क्लास छूटीं · Thermodynamics",
            action: "एक्स्ट्रा प्रैक्टिस भेजें",
          },
          {
            student: "रिया देशमुख",
            topic: "Rotational Motion में कम नंबर",
            action: "पैरेंट को रिमार्क भेजें",
          },
        ],
        homeworkTitle: "आज दिया गया होमवर्क",
        homeworkText: "32 में से 24 स्टूडेंट्स ने Electrostatics शीट #8 जमा की",
        doubtTitle: "स्टूडेंट्स के डाउट",
        doubtText: "3 पढ़ाई से जुड़े सवाल आपके जवाब के इंतज़ार में हैं",
      },
    },
    spotlights: {
      eyebrow: "हर पोर्टल के भीतर क्या है",
      heading: "भारतीय कोचिंग इंस्टीट्यूट के असली रोज़मर्रा काम के हिसाब से बनाया गया",
      director: {
        badge: "A. डायरेक्टर पोर्टल",
        title: "स्टाफ, रोज़ के काम, अटेंडेंस और हिसाब पर पूरा नियंत्रण",
        subtitle:
          "बिना अलग-अलग रजिस्टर देखे या कर्मचारियों से बार-बार रिपोर्ट मांगे अपने पूरे इंस्टीट्यूट की हालत तुरंत समझें।",
        groups: [
          {
            heading: "कर्मचारी और स्टाफ मैनेजमेंट",
            points: [
              { text: "टीचर, काउंसलर और ऑफिस स्टाफ जोड़ें व अलग काम सौंपें" },
              { text: "किसी खास कर्मचारी को अटेंडेंस या फीस वेरिफिकेशन की ज़िम्मेदारी दें" },
              { text: "हर ब्रांच में किस कर्मचारी को क्या काम मिला है, वह मॉनिटर करें" },
            ],
          },
          {
            heading: "इंस्टीट्यूट के रोज़ के काम",
            points: [
              { text: "नए एडमिशन, इन्क्वायरी फॉलो-अप और बैच एडमिशन संभालें" },
              { text: "बैच, क्लासेस और ज़रूरी सूचनाएं मैनेज करें" },
              { text: "बाकी फीस के लिए पैरेंट्स को रिमाइंडर और नोटिफिकेशन भेजें" },
              { text: "बैच के लिए साफ टाइमटेबल मैनेजमेंट", planned: true },
            ],
          },
          {
            heading: "लोकेशन और कैमरे से कर्मचारी अटेंडेंस",
            planned: true,
            points: [
              { text: "कर्मचारी के इंस्टीट्यूट पहुंचने पर लोकेशन-आधारित अटेंडेंस", planned: true },
              { text: "फोन कैमरे से समय और तारीख वाली लाइव फोटो रिकॉर्ड", planned: true },
              { text: "डायरेक्टर के लिए पूरी स्टाफ अटेंडेंस रिपोर्ट", planned: true },
            ],
          },
          {
            heading: "विज़ुअल डैशबोर्ड और रिपोर्ट",
            points: [
              { text: "कुल स्टूडेंट्स, नए एडमिशन और रोज़ की अटेंडेंस देखें" },
              { text: "आई हुई फीस, बाकी फीस और कुल आमदनी की साफ रिपोर्ट" },
              { text: "हर बैच और हर स्टूडेंट के टेस्ट रिजल्ट की तुलना" },
            ],
          },
        ],
      },
      parent: {
        badge: "B. पैरेंट पोर्टल",
        title: "पैरेंट्स को हर दिन अपने बच्चे की पढ़ाई से जोड़े रखें",
        quote:
          "\"बच्चा इंस्टीट्यूट में क्या कर रहा है, उसकी पढ़ाई कैसी चल रही है — सब जानिए अपने फोन से।\"",
        groups: [
          {
            heading: "अटेंडेंस की पूरी नज़र",
            points: [
              { text: "रोज़ का उपस्थित/अनुपस्थित स्टेटस और पूरा पुराना रिकॉर्ड" },
              { text: "बार-बार होने वाली छुट्टियां तुरंत पता चलती हैं" },
            ],
          },
          {
            heading: "पढ़ाई में सुधार और होमवर्क",
            points: [
              { text: "हर टेस्ट के नंबर, पिछला इतिहास और विषय-वार प्रगति" },
              { text: "टीचर की टिप्पणी और पूरा व बाकी होमवर्क स्टेटस" },
            ],
          },
          {
            heading: "फीस अपडेट्स और संवाद",
            points: [
              { text: "फीस रिमाइंडर, UPI पेमेंट कन्फर्मेशन और रसीद इतिहास" },
              { text: "इंस्टीट्यूट की ज़रूरी सूचनाएं और टीचर्स के अपडेट्स" },
            ],
          },
        ],
      },
      student: {
        badge: "C. स्टूडेंट पोर्टल",
        title: "स्टूडेंट्स को लगातार टेस्ट देने, सुधारने और आगे बढ़ने की प्रेरणा दें",
        quote: "\"पढ़ो, टेस्ट दो, अपनी प्रोग्रेस देखो और कॉम्पिटिशन में आगे बढ़ो।\"",
        groups: [
          {
            heading: "रिजल्ट और कमज़ोर टॉपिक सुधार",
            points: [
              { text: "नए और पुराने टेस्ट नंबरों की तुलना करके सुधार देखें" },
              { text: "कमज़ोर विषय पहचानें और अलग प्रैक्टिस शीट पाएं" },
            ],
          },
          {
            heading: "ऑनलाइन और निगरानी वाले टेस्ट",
            points: [
              { text: "साफ निर्देश, काउंटडाउन टाइमर और समयबद्ध ऑनलाइन परीक्षा" },
              { text: "जहां चालू हो, वहां कैमरा निगरानी के साथ निष्पक्ष टेस्ट" },
            ],
          },
          {
            heading: "डाउट पूछना और कॉम्पिटिशन",
            planned: true,
            points: [
              { text: "होमवर्क और प्रैक्टिस असाइनमेंट एक जगह देखें" },
              { text: "टीचर्स से पढ़ाई के डाउट पूछें और मार्गदर्शन पाएं", planned: true },
              {
                text: "इंस्टीट्यूट की इनाम वाली ऑनलाइन प्रतियोगिताओं व रैंकिंग में भाग लें",
                planned: true,
              },
            ],
          },
        ],
      },
      teacher: {
        badge: "D. टीचर पोर्टल",
        title: "टीचर्स का काम व्यवस्थित और असरदार बनाएं",
        quote:
          "\"रजिस्टर संभालने में कम समय लगाएं और स्टूडेंट्स को सिखाने पर ज़्यादा ध्यान दें।\"",
        points: [
          { text: "स्टूडेंट्स की अटेंडेंस लगाएं और अपने बैच संभालें" },
          { text: "होमवर्क और प्रैक्टिस शीट आसानी से भेजें" },
          { text: "ऑनलाइन टेस्ट बनाएं और परफॉर्मेंस जांचें" },
          { text: "कमज़ोर स्टूडेंट्स को पहचानें और अलग-अलग रिमार्क लिखें" },
          { text: "पैरेंट्स के साथ बच्चे की पढ़ाई के अपडेट शेयर करें" },
          { text: "स्टूडेंट्स के डाउट का जवाब सीधे एक लिस्ट में दें", planned: true },
        ],
      },
    },
    workflow: {
      eyebrow: "इंस्टीट्यूट की असली कहानी",
      heading:
        "सोचिए — बिना रजिस्टर, बिखरे मैसेज और अलग-अलग रिपोर्ट मांगे पूरा इंस्टीट्यूट चलाना कैसा होगा।",
      subheading:
        "देखिए कैसे एक स्टूडेंट का पूरा सफर एडमिशन स्टाफ, टीचर्स, पैरेंट्स और डायरेक्टर डैशबोर्ड पर अपने आप जुड़ जाता है।",
      playLabel: "ऑटो-प्ले चलाएं",
      pauseLabel: "रोकें",
      steps: [
        {
          stepNumber: "01",
          actor: "पब्लिक वेबसाइट",
          title: "नई एडमिशन इन्क्वायरी आती है",
          detail: "पैरेंट आपके इंस्टीट्यूट की वेबसाइट से ऑनलाइन इन्क्वायरी भरते हैं।",
        },
        {
          stepNumber: "02",
          actor: "एडमिशन टीम",
          title: "काउंसलर फॉलो-अप करते हैं",
          detail: "स्टाफ कॉल रिकॉर्ड करता है और एडमिशन टेस्ट की तारीख तय करता है।",
        },
        {
          stepNumber: "03",
          actor: "डायरेक्टर / एडमिन",
          title: "स्टूडेंट बैच में जुड़ता है",
          detail: "एडमिशन के बाद स्टूडेंट सही बैच और फीस प्लान में जुड़ जाता है।",
        },
        {
          stepNumber: "04",
          actor: "टीचर / स्टाफ",
          title: "अटेंडेंस दर्ज होती है",
          detail: "कागज़ के रजिस्टर के बिना कुछ सेकंड में रोज़ की अटेंडेंस लगती है।",
        },
        {
          stepNumber: "05",
          actor: "टीचर",
          title: "होमवर्क दिया जाता है",
          detail: "टीचर प्रैक्टिस शीट भेजते हैं और देखते हैं किसने जमा किया।",
        },
        {
          stepNumber: "06",
          actor: "स्टूडेंट",
          title: "स्टूडेंट ऑनलाइन टेस्ट देता है",
          detail: "सही जवाब सुरक्षित रखते हुए समयबद्ध और निष्पक्ष परीक्षा होती है।",
        },
        {
          stepNumber: "07",
          actor: "सिस्टम + टीचर",
          title: "रिजल्ट और कमज़ोर टॉपिक दिखते हैं",
          detail: "नंबर अपने आप चेक होते हैं और कमज़ोर टॉपिक सामने आ जाते हैं।",
        },
        {
          stepNumber: "08",
          actor: "पैरेंट पोर्टल",
          title: "पैरेंट्स को तुरंत अपडेट मिलता है",
          detail: "पैरेंट्स फोन पर बच्चे की अटेंडेंस, नंबर और टीचर की टिप्पणी देखते हैं।",
        },
        {
          stepNumber: "09",
          actor: "फीस और अकाउंट्स",
          title: "पैरेंट को फीस रिमाइंडर जाता है",
          detail: "पैरेंट सीधे इंस्टीट्यूट UPI/बैंक से भुगतान करते हैं और पक्की रसीद पाते हैं।",
        },
        {
          stepNumber: "10",
          actor: "डायरेक्टर डैशबोर्ड",
          title: "डायरेक्टर सब कुछ एक जगह देखते हैं",
          detail: "एडमिशन, अटेंडेंस, रिजल्ट और फीस के आंकड़े बिना किसी से पूछे तैयार रहते हैं।",
        },
      ],
    },
    websiteAndMobile: {
      websiteBadge: "इंस्टीट्यूट वेबसाइट और ब्रांडिंग",
      websiteHeading:
        "अपने इंस्टीट्यूट के नाम वाली वेबसाइट पाएं — जो सीधे एडमिशन लिस्ट से जुड़ी हो",
      websiteDescription:
        "अपने कोर्स, टीचर्स, सूचनाएं और पैरेंट्स की अनुमति वाले टॉपर रिजल्ट अपनी खुद की वेबसाइट पर दिखाएं। वेबसाइट की हर इन्क्वायरी सीधे आपकी एडमिशन टीम के पास आती है।",
      previewThemeLabel: "रंग बदलकर देखें:",
      liveTag: "जुड़ी हुई वेबसाइट",
      themes: [
        {
          id: "indigo",
          name: "रॉयल इंडिगो",
          institute: "Apex Science Academy",
          slug: "apex-science",
          hex: "#4338ca",
          bgClass: "bg-indigo-600",
          admissionsTag: "एडमिशन शुरू · 2026–27",
          heroTitle: "व्यक्तिगत ध्यान के साथ क्लासरूम और ऑनलाइन कोचिंग",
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
          heroTitle: "साप्ताहिक मॉक टेस्ट के साथ मेडिकल की पक्की तैयारी",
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
          heroTitle: "नियमित पैरेंट्स अपडेट्स के साथ फोकस्ड एग्जाम तैयारी",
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
      mobileBadge: "हर मोबाइल फोन पर आसान",
      mobileHeading: "पैरेंट्स, स्टूडेंट्स, टीचर्स और स्टाफ के लिए फोन पर बेहद सरल",
      mobileDescription:
        "भारी ऐप डाउनलोड की ज़रूरत नहीं। हर कोई अपने मोबाइल के ब्राउज़र में बड़े बटन और साफ स्क्रीन के साथ पूरा पोर्टल आसानी से चला सकता है।",
      phoneHeaderSub: "पैरेंट और स्टूडेंट मोबाइल व्यू",
      phoneHeaderTitle: "आज की जानकारी",
      phoneCards: [
        {
          label: "सुबह की अटेंडेंस",
          title: "उपस्थित दर्ज · फिजिक्स क्लास",
        },
        {
          label: "होमवर्क व प्रैक्टिस",
          title: "Kinematics की प्रैक्टिस शीट आज रात तक जमा करें",
        },
        {
          label: "फीस किस्त",
          title: "UPI रेफरेंस नंबर डालें या रसीद देखें",
        },
      ],
    },
    capabilities: {
      eyebrow: "अन्य ज़रूरी सुविधाएं",
      heading: "एक या अनेक ब्रांच वाले कोचिंग इंस्टीट्यूट्स के लिए पूरा सपोर्ट",
      subheading:
        "मौजूदा उपलब्ध सुविधाओं के साथ-साथ आने वाले नए फीचर्स की साफ जानकारी।",
      items: [
        {
          title: "एक से ज़्यादा ब्रांच और कैंपस",
          tag: "उपलब्ध",
          description:
            "अपनी सभी ब्रांच को एक ही इंस्टीट्यूट अकाउंट में जोड़ें और कम्बाइंड रिपोर्ट देखें।",
        },
        {
          title: "एडमिशन और इन्क्वायरी ट्रैकिंग",
          tag: "उपलब्ध",
          description:
            "वेबसाइट इन्क्वायरी सेव करें, काउंसलर को काम सौंपें और टेस्ट के बाद एडमिशन पूरा करें।",
        },
        {
          title: "स्कॉलरशिप और कमज़ोर टॉपिक मदद",
          tag: "उपलब्ध",
          description:
            "डायरेक्टर की मंज़ूरी से मेरिट स्कॉलरशिप दें और कमज़ोर टॉपिक पर अलग प्रैक्टिस भेजें।",
        },
        {
          title: "ऑनलाइन टेस्ट और क्वेश्चन बैंक",
          tag: "उपलब्ध",
          description:
            "विषय और टॉपिक के हिसाब से सवाल सेव करें, समयबद्ध टेस्ट लें और तुरंत रिजल्ट पाएं।",
        },
        {
          title: "फीस रिकॉर्ड और UPI वेरिफिकेशन",
          tag: "उपलब्ध",
          description:
            "किस्तें बनाएं, सीधे बैंक या UPI में आई फीस का रेफरेंस चेक करें और रसीद जारी करें।",
        },
        {
          title: "सूचनाएं और पैरेंट अलर्ट्स",
          tag: "उपलब्ध",
          description:
            "छुट्टियों, स्कॉलरशिप टेस्ट और बैच से जुड़ी खबरें सीधे पैरेंट्स व स्टूडेंट्स तक पहुंचाएं।",
        },
        {
          title: "स्टाफ की ज़िम्मेदारियां और एक्सेस",
          tag: "उपलब्ध",
          description:
            "टीचर, काउंसलर और ऑफिस स्टाफ को सिर्फ उनके काम से जुड़ा एक्सेस दें।",
        },
        {
          title: "लोकेशन व फोटो से स्टाफ अटेंडेंस",
          tag: "जल्द आ रहा है",
          planned: true,
          description:
            "कर्मचारियों के कैंपस पहुंचने पर लोकेशन और कैमरे से फोटो द्वारा उपस्थिति जांचने की आगामी सुविधा।",
        },
      ],
    },
    security: {
      eyebrow: "डेटा सुरक्षा और भरोसा",
      heading: "आपके इंस्टीट्यूट की हर जानकारी अलग, प्राइवेट और सुरक्षित रहती है",
      subheading:
        "स्टूडेंट्स का डेटा, टेस्ट पेपर और फीस का हिसाब सबसे कीमती होता है। हर इंस्टीट्यूट का रिकॉर्ड दूसरों से पूरी तरह अलग और सुरक्षित रखा जाता है।",
      items: [
        {
          title: "हर इंस्टीट्यूट के लिए अलग स्पेस",
          detail:
            "कोई दूसरा इंस्टीट्यूट आपके स्टूडेंट्स, इन्क्वायरी या फीस की जानकारी कभी नहीं देख सकता।",
        },
        {
          title: "सुरक्षित और निष्पक्ष ऑनलाइन टेस्ट",
          detail:
            "परीक्षा के दौरान सही जवाब स्टूडेंट्स को नहीं दिखते और कॉपी अपने आप चेक होती है।",
        },
        {
          title: "प्राइवेट डॉक्यूमेंट और फोटो",
          detail:
            "एडमिशन फॉर्म, पेमेंट प्रूफ और टेस्ट की फोटो सिर्फ इंस्टीट्यूट के अधिकृत स्टाफ को दिखते हैं।",
        },
        {
          title: "रिजल्ट दिखाने से पहले पैरेंट की अनुमति",
          detail:
            "किसी भी टॉपर का नाम या फोटो वेबसाइट पर तभी दिखता है जब पैरेंट की अनुमति दर्ज हो।",
        },
        {
          title: "हर रोल के लिए साफ सीमा",
          detail:
            "डायरेक्टर, स्टाफ, टीचर, स्टूडेंट और पैरेंट सिर्फ अपने रोल से जुड़ी जानकारी देखते हैं।",
        },
        {
          title: "हर मंज़ूरी का पक्का रिकॉर्ड",
          detail:
            "फीस अप्रूवल, स्कॉलरशिप फैसले और अकाउंट बदलाव तारीख के साथ सेव रहते हैं।",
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
          q: "क्या स्टाफ लोकेशन अटेंडेंस, डाउट सेक्शन और कॉम्पिटिशन लीडरबोर्ड अभी उपलब्ध हैं?",
          a: "ये फीचर्स हमारी आगामी योजना में शामिल हैं और इन्हें पेज पर साफ तौर पर 'जल्द आ रहा है' लिखा गया है। एडमिशन, बैच, स्टूडेंट अटेंडेंस, ऑनलाइन टेस्ट, स्कॉलरशिप, फीस, पैरेंट ट्रैकिंग और वेबसाइट आज ही उपलब्ध हैं।",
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
      heading: "देखें कि InstituteOS आपके पूरे इंस्टीट्यूट को कैसे जोड़ता है",
      subheading:
        "अपने कोचिंग इंस्टीट्यूट के बारे में थोड़ी जानकारी दें। हमारी टीम आपको चारों पोर्टल का लाइव डेमो दिखाएगी और आपका इंस्टीट्यूट व डायरेक्टर अकाउंट शुरू करने में मदद करेगी।",
      bullets: [
        "डायरेक्टर, पैरेंट, स्टूडेंट और टीचर पोर्टल का लाइव डेमो",
        "आपके इंस्टीट्यूट की वेबसाइट और डायरेक्टर लॉगिन का सेटअप",
        "फीस किस्तें, स्कॉलरशिप और पैरेंट ट्रैकिंग पूरी तरह तैयार",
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
        notes: "जैसे: पैरेंट्स अपडेट, फीस रिकॉर्ड, ऑनलाइन टेस्ट, स्टाफ मैनेजमेंट...",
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
        "कोचिंग इंस्टीट्यूट के डायरेक्टर, स्टाफ, टीचर्स, स्टूडेंट्स और पैरेंट्स को जोड़ने वाला एक आसान प्लेटफॉर्म।",
      badge: "हर इंस्टीट्यूट के लिए अलग और सुरक्षित सिस्टम",
      colPlatform: "प्लेटफॉर्म",
      colAccess: "शुरू करें",
      copyright: "InstituteOS. सर्वाधिकार सुरक्षित।",
      localeNote: "English और हिन्दी में उपलब्ध",
      ceoLink: "CEO कंट्रोल सेंटर",
    },
  },
};

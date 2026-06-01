/**
 * ============================================================
 *  PIMAN'S PORTFOLIO — EDITABLE PROFILE DATA
 *  Edit this file to update your portfolio website.
 *  Save the file, then refresh index.html in your browser.
 * ============================================================
 */
window.PROFILE = {

  // ── Personal Info ──────────────────────────────────────────
  name: "Piman Pulsirisombut",
  nameDisplay: "Piman<br>Pulsirisombut",
  title: "Senior Business Analyst",
  roles: [
    "Fintech & Core Banking Specialist",
    "Lead Functional Consultant",
    "Technology Consultant",
    "Digital Transformation Expert"
  ],
  location: "Bangkok, Thailand",
  email: "piman.pulsiri@gmail.com",
  phone: "+66 80 628 5511",
  linkedin: "Piman_Pulsirisombut",
  linkedinUrl: "https://linkedin.com/in/Piman_Pulsirisombut",
  photo: "assets/profile.png",

  // ── Summary ────────────────────────────────────────────────
  summary: "Senior Business Analyst and Fintech Specialist with 4+ years architecting mission-critical lending infrastructure at KASIKORN Business-Technology Group (KBTG) — one of Thailand's largest banks. Designed core modules (Income, Debt & Exposure, Collateral) now embedded as foundational components across all lending platforms at Kasikorn Bank, processing thousands of applications monthly. Currently Lead Functional Consultant on a bank-wide Unified LOS initiative co-delivered with Accenture. Two-time KBTG Best Performer (top ~3% of 1,800) and K-HERO Award recipient.",

  // ── Hero Stats ─────────────────────────────────────────────
  stats: [
    { value: "4+",    label: "Years at KBTG" },
    { value: "30+",   label: "FTEs Eliminated" },
    { value: "200%",  label: "Throughput Increase" },
    { value: "5%",    label: "NPL Reduction" }
  ],

  // ── Work Experience ────────────────────────────────────────
  experience: [
    {
      role: "Advanced Business Analyst",
      company: "KASIKORN Business-Technology Group (KBTG)",
      period: "Apr 2024 – Present",
      location: "Bangkok, Thailand",
      type: "Full-time",
      highlights: [
        "Lead Functional Consultant on Unified LOS — consolidating all loan origination platforms (Unsecured, Home Loan, SME, Corporate) into one scalable architecture, co-delivered with Accenture.",
        "Managed cross-organisational stakeholder alignment across business, technology, and Accenture PMO — navigating multi-vendor governance and complex sign-off chains.",
        "Led end-to-end digitisation of bank litigation operations: replaced Excel workflows with integrated web platform connected to government APIs (Dept. of Legal Execution).",
        "Delivered 200% throughput increase (100–200 → 300+ cases/month) and 30+ FTE elimination post go-live.",
        "Pioneered AI-augmented delivery: requirements, UX/UI (Figma), test case generation — dev team at 60%+ velocity."
      ],
      tags: ["Lead Consultant", "Core Banking", "Accenture Co-delivery", "AI-Augmented", "Stakeholder Mgmt"]
    },
    {
      role: "Business Analyst → Advanced Business Analyst",
      company: "KASIKORN Business-Technology Group (KBTG)",
      period: "Dec 2021 – Mar 2024",
      location: "Bangkok, Thailand",
      type: "Full-time",
      highlights: [
        "Designed and delivered SME Loan Origination System for loans up to THB 50M — 2,000–3,000 applications/month nationwide.",
        "Architected the Income Module — now foundational bank-wide infrastructure across ALL Kasikorn Bank lending systems.",
        "Architected the Debt & Exposure Module (SME-grade): adopted as bank-wide standard across multiple lending products.",
        "Designed the Collateral Calculation Module (multi-variable optimisation) and Offering Module (credit limit engine).",
        "Delivered: 5% NPL reduction · THB 5M/yr cost saving · 2 FTE automation. Promoted to Advanced BA mid-project."
      ],
      tags: ["LOS Design", "Core Modules", "Credit Risk", "Requirements Engineering", "SME Banking"]
    },
    {
      role: "Business Development Associate",
      company: "Dplus Intertrade Co., Ltd.",
      period: "Jun 2021 – Nov 2021",
      location: "Bangkok, Thailand",
      type: "Full-time",
      highlights: [
        "Market research, competitive analysis, and go-to-market strategy for new business opportunity evaluation."
      ],
      tags: ["Market Research", "Strategy", "Business Development"]
    },
    {
      role: "Asset Management Analyst (Internship)",
      company: "Bangkok Expressway and Metro PCL (BEM)",
      period: "May 2020 – Jul 2020",
      location: "Bangkok, Thailand",
      type: "Internship",
      highlights: [
        "Analysed asset performance data and maintenance records to support infrastructure investment and capital allocation decisions."
      ],
      tags: ["Data Analysis", "Asset Management", "Infrastructure"]
    }
  ],

  // ── Key Projects ────────────────────────────────────────────
  projects: [
    {
      name: "Unified Loan Origination System (Unified LOS)",
      role: "Lead Functional Consultant",
      company: "KBTG × Accenture",
      status: "Ongoing",
      description: "Bank-wide strategic initiative to consolidate all loan origination platforms — Unsecured, Home Loan, SME, and Corporate — into a single scalable architecture. Co-delivered with Accenture as primary delivery partner.",
      impact: [
        "Defining future-proof platform architecture for Kasikorn Bank's entire lending ecosystem",
        "Cross-product module reuse strategy reducing duplication across loan types",
        "Aligned 3 organisations: KBTG, Business units, and Accenture PMO"
      ],
      tags: ["Core Banking", "Platform Architecture", "Consulting", "API Design", "Enterprise Scale"],
      icon: "🏛️",
      color: "#1D4E5E"
    },
    {
      name: "Litigation & Bad Loan Management System",
      role: "Lead Business Analyst",
      company: "KBTG",
      status: "Delivered",
      description: "End-to-end digitisation of the bank's litigation operations — replacing entirely manual Excel-based processes with an integrated web platform connected to government APIs for the first time.",
      impact: [
        "200% throughput increase: 100–200 → 300+ cases/month",
        "30+ FTEs of operational redundancy eliminated post go-live",
        "First-ever digital integration with Thailand's Dept. of Legal Execution"
      ],
      tags: ["Digital Transformation", "Government API", "UX/UI (Figma)", "AI-Augmented", "Workflow Automation"],
      icon: "⚖️",
      color: "#2E7D68"
    },
    {
      name: "SME Loan Origination System",
      role: "Business Analyst (Promoted mid-project)",
      company: "KBTG",
      status: "Delivered",
      description: "Full end-to-end LOS for SME commercial loans up to THB 50M — from credit application through income assessment, debt analysis, collateral valuation, loan setup, and disbursement.",
      impact: [
        "2,000–3,000 applications processed per month nationwide",
        "5% NPL ratio reduction across SME loan portfolio",
        "THB 5M/year cost saving from legacy system decommission"
      ],
      tags: ["Loan Origination", "SME Banking", "Credit Risk", "System Design", "Requirements Engineering"],
      icon: "🏢",
      color: "#5BA08A"
    },
    {
      name: "Core Banking Foundational Modules",
      role: "Business Analyst",
      company: "KBTG",
      status: "Delivered",
      description: "Designed the Income Module and Debt & Exposure Module as reusable, centralised bank-wide components. These modules are now embedded as core infrastructure across ALL lending systems at Kasikorn Bank.",
      impact: [
        "Income Module: foundational engine across all Kasikorn Bank loan products",
        "Debt & Exposure Module: adopted bank-wide standard from unsecured to corporate",
        "Collateral Calculation + Offering Module: powering credit decisions at scale"
      ],
      tags: ["Platform Design", "Reusable Architecture", "Income Module", "Credit Assessment", "Core Banking"],
      icon: "⚙️",
      color: "#9B7B5E"
    }
  ],

  // ── Skills ──────────────────────────────────────────────────
  skills: {
    "Domain Expertise": [
      "Loan Origination Systems (LOS)",
      "Core Banking Architecture",
      "Credit Risk & NPL Management",
      "Collateral Optimisation",
      "SME & Corporate Lending",
      "Litigation & Bad Debt Recovery",
      "Digital Banking Transformation",
      "Regulatory Compliance"
    ],
    "Consulting & Delivery": [
      "Requirements Engineering",
      "Stakeholder Management (C-suite to Dev)",
      "Business Process Modelling",
      "Vendor & Partner Management",
      "Cross-org Programme Delivery",
      "Change Management",
      "Agile & Waterfall Delivery",
      "UX/UI Design (Figma)"
    ],
    "Technical Skills": [
      "SQL (Proficient)",
      "Python (Data Analysis & Automation)",
      "Excel / Google Sheets (Advanced)",
      "REST API Integration",
      "System Integration Design",
      "Jira · Confluence",
      "Figma (Production UX/UI)"
    ],
    "AI & Innovation": [
      "AI-Augmented BA Delivery",
      "Prompt Engineering",
      "AI-First Team Leadership",
      "Test Case Generation (AI)",
      "Requirements Analysis (AI)"
    ]
  },

  // ── Awards ──────────────────────────────────────────────────
  awards: [
    {
      title: "Best Performer Award",
      org: "KBTG Star Awards 2025",
      date: "May 2025",
      detail: "Highest KBTG recognition · Fewer than 50 recipients out of ~1,800 employees (~top 3%) · Two consecutive years",
      icon: "⭐"
    },
    {
      title: "K-HERO Award",
      org: "Kasikorn Bank 2025",
      date: "May 2025",
      detail: "Highest bank-wide recognition across the entire Kasikorn Group · Awarded to ~300–400 of thousands of K Group employees",
      icon: "🏆"
    },
    {
      title: "Best Performer Award",
      org: "KBTG Star Awards 2024",
      date: "May 2024",
      detail: "Highest KBTG Star Award · Fewer than 50 recipients · First year achieving Best Performer",
      icon: "⭐"
    },
    {
      title: "Rising Star Award",
      org: "KBTG Star Awards 2023",
      date: "Jun 2023",
      detail: "Recognised as top-performing employee within first 2 years of tenure — outstanding early impact",
      icon: "🌟"
    }
  ],

  // ── Education ───────────────────────────────────────────────
  education: [
    {
      degree: "Bachelor of Engineering — Industrial Engineering",
      school: "Chulalongkorn University",
      location: "Bangkok, Thailand",
      period: "2017 – 2021",
      gpa: "3.21 / 4.00",
      note: "Systems optimisation, process engineering & operations research — directly applicable to core banking architecture, lending platform design, and financial system modelling."
    }
  ]

};

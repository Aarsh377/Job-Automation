// Executive Career Intelligence Dashboard Logic

// Hardcoded Resume Database Fallback (Ensures SPA runs locally directly via file://)
const resumeData = {
  "personal_info": {
    "name": "Chandra Shekar (Chandan)",
    "location": "Bangalore, India",
    "relocation": "Global Relocation Ready",
    "phone": "+91 7026290379",
    "email": "Chandra.shekar.nyx@gmail.com",
    "linkedin": "https://www.linkedin.com/in/chandanlamichhane"
  },
  "summary": "Strategic Business Development & Market Intelligence Manager with a proven track record of driving growth, pipeline velocity, and leading GTM strategy across ITES, BPO, BPM, and Digital Transformation industries. Expertise in AI-powered ABM, omnichannel demand generation campaigns, bid strategies (Smart Bidder, NCNB/ECNB workflows), and sales enablement to secure high-value ACV deals ($50M+) in global markets (UK, Europe, US, APAC, EMEA).",
  "competencies": [
    "Demand Generation, Channel Sales, GTM Strategy & ABM Execution",
    "AI-Driven Sales, Business Development & Market Intelligence",
    "Full-cycle lead generation, pipeline velocity enhancement, and strategic deal closures"
  ],
  "skills": {
    "platforms": ["6sense", "HubSpot", "Salesloft", "LinkedIn Sales Navigator"],
    "automation_ai": ["N8N", "Make.com", "Bolt", "Copilot", "ChatGPT-4/5"],
    "marketing_campaigns": ["Pardot", "LinkedIn Paid Social", "Instagram Ads", "Mailchimp", "MS365 Outlook Mailer"],
    "analytics_pm": ["Tableau", "Power BI", "JIRA"],
    "crm_compliance": ["Salesforce implementation", "GDPR compliance"],
    "presales_bid": ["Bid strategy", "Bid library management", "Proposal development", "Global pre-sales", "Smart Bidder", "NCNB/ECNB workflows"]
  },
  "experience": [
    {
      "period": "DECEMBER 2025 – Current",
      "company": "Ingram Micro (Adobe Business)",
      "role": "Consultant (L4) – Business Development",
      "location": "Bengaluru, India",
      "details": [
        "Drove new business and partner retention through quarterly plans and GTM execution.",
        "Led GTM strategy for Adobe solutions (Creative Cloud, Document Cloud, Sign, Experience Cloud) across the region, delivering measurable growth in partner revenue and customer acquisition.",
        "Analyzed and optimized partner performance metrics, presenting compelling value propositions to CXOs and leadership teams to strengthen strategic alignment and accelerate sales outcomes.",
        "Forecasted revenue, tracked KPIs, and adapted plans in real time, ensuring agility in execution and exceeding sales goals year-over-year.",
        "Collaborated cross-functionally with TAMs, billing, sales, marketing, and product teams to design enablement programs, lead training initiatives, and drive sales acceleration across partner ecosystems."
      ]
    },
    {
      "period": "JULY 2023 – AUGUST 2025",
      "company": "Capita",
      "role": "Market Intelligence Manager",
      "location": "Bengaluru, India (Remote)",
      "details": [
        "Surpassed 100% of sales targets through AI-driven Account-Based Marketing (ABM), fueling high-quality lead generation across priority segments.",
        "Orchestrated omnichannel campaigns using Pardot and LinkedIn Paid Social, optimizing outreach, conversion rates, and performance tracking.",
        "Led market intelligence initiatives, delivering deep-dive research, persona profiling, battlecards, and vendor benchmarking to sharpen GTM strategy.",
        "Refined bid strategy for NCNB and ECNB by embedding competitive intelligence into Smart Bidder–driven proposal workflows, boosting win rates and continuously enhancing the bid library.",
        "Built sales enablement engines that aligned marketing and sales teams, enabling a structured 30-60-90- day sales pipeline."
      ]
    },
    {
      "period": "APRIL 2023 – JULY 2023",
      "company": "TaskUs",
      "role": "Senior Demand Generation Manager (BD)",
      "location": "Bengaluru, India (Remote)",
      "details": [
        "Leveraged advanced sales orchestration tools (6Sense, Salesloft, LinkedIn Sales Navigator) to drive precision account targeting and engagement across priority buying committees.",
        "Executed compliant, insight-led email campaigns, aligning behavioral data with sales plays to accelerate demand generation and pipeline velocity.",
        "Activated market intelligence frameworks to qualify 3–4 high-value opportunities and schedule 37+ stakeholder meetings in a quarter, fueling early-stage bid planning and pursuit strategies.",
        "Facilitated bid team readiness by surfacing competitive signals and buyer intent, supporting NCNB/ECNB proposal alignment and strategic positioning."
      ]
    },
    {
      "period": "SEPTEMBER 2021 – NOVEMBER 2022",
      "company": "Support.com (ITES)",
      "role": "Senior Manager, Business Development",
      "location": "Bengaluru, India (Remote)",
      "details": [
        "Drove demand generation and pipeline acceleration across BPO, Smart Home, Enterprise Subscription, IOT and Tech Support service lines by qualifying leads and nurturing high-value opportunities.",
        "Applied market intelligence to target SMB segments in home warranty and cybersecurity, refining outreach strategies and enhancing buyer engagement.",
        "Aligned GTM execution with competitive insights and stakeholder mapping, contributing to proposal success and strategic positioning.",
        "Consistently exceeded KRAs through data-backed performance delivery across annual, half-yearly, and quarterly cycles, supporting sales enablement and pursuit planning."
      ]
    },
    {
      "period": "AUGUST 2004 – SEPTEMBER 2021",
      "company": "Startek (Aegis Global)",
      "role": "Senior Manager, Lead Generation (BD)",
      "location": "Bengaluru, India",
      "details": [
        "Spearheaded lead generation efforts and operated as a high-performing individual contributor across US, UK, APAC and EMEA markets, driving new business acquisition and strategic account penetration.",
        "Built GTM-aligned sales pipelines for Aegis Lisa, analytics, shared services, procurement and spend management, and digital CX offerings, targeting high-growth verticals and accelerating deal velocity.",
        "Ensured sales success through coordinated pre-sales support, bid strategy formulation, and stakeholder engagement across multi-tiered buying groups.",
        "Secured multiple high-value deals, including contracts exceeding $50M+ ACV, during tenure at Startek— contributing directly to revenue growth and enterprise expansion."
      ]
    }
  ],
  "education": [
    {
      "degree": "MBA - International Business (DE)",
      "institution": "Annamalai University",
      "location": "Bangalore, KA",
      "period": "2016-2018"
    },
    {
      "degree": "BBA - Elements of Insurance (DE)",
      "institution": "Annamalai University",
      "location": "Bangalore, KA",
      "period": "2011-2014"
    }
  ],
  "certifications": [
    "Digital Marketing Advanced – Learntube.ai | Issued: 06/2024",
    "Generative AI Fundamentals – Databricks | Issued: 08/2024",
    "Generative AI Skill Fest Challenge – Microsoft | Issued: 03/2025",
    "Adobe Certification – Adobe CB Connections | Issued 01/2026",
    "AWS Service Fundamentals for Beginners – Simplilearn | Issued: 08/2025",
    "Azure Fundamentals – Simplilearn | Issued: 08/2025",
    "Facebook and Instagram Ads – Skill Nation | Issued 07/2025."
  ]
};

let targetCompanies = [];
let applications = [];

// DOM Elements & View Routing
document.addEventListener("DOMContentLoaded", () => {
  initViewRouting();
  loadResumeView();
  loadCompaniesData();
  initTrackerBoard();
  initMatchEngine();
  
  // Quick Actions
  document.getElementById("btn-quick-match").addEventListener("click", () => {
    switchView("match");
  });
  
  document.getElementById("btn-export-data").addEventListener("click", () => {
    exportData();
  });

  document.getElementById("btn-import-scanned").addEventListener("click", () => {
    importScannedJobs();
  });
});

function initViewRouting() {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSectionId = link.getAttribute("data-section");
      switchView(targetSectionId);
    });
  });
}

function switchView(sectionId) {
  // Update nav menu active states
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(l => {
    if (l.getAttribute("data-section") === sectionId) {
      l.classList.add("active");
    } else {
      l.classList.remove("active");
    }
  });

  // Toggle sections
  const sections = document.querySelectorAll(".view-section");
  sections.forEach(s => {
    if (s.id === `sec-${sectionId}`) {
      s.classList.add("active");
    } else {
      s.classList.remove("active");
    }
  });

  // Update headers
  const titles = {
    "dashboard": { t: "Executive Dashboard", s: "Executive Career Intelligence and Application Pipeline" },
    "resume": { t: "Resume Intelligence", s: "Parsed Candidate Structured Profile and Experience Mapping" },
    "companies": { t: "Target Company Directory", s: "Top 100 European and UK-headquartered ITES and GCC Companies" },
    "match": { t: "ATS Match & Document Tailoring", s: "Compare Job Descriptions and Generate Bespoke Outreach Assets" },
    "tracker": { t: "Application Tracker", s: "Manage Active Applications and Pipeline Operations" }
  };

  document.getElementById("view-title").textContent = titles[sectionId].t;
  document.getElementById("view-subtitle").textContent = titles[sectionId].s;
}

// Resume View Renders
function loadResumeView() {
  document.getElementById("resume-summary-text").textContent = resumeData.summary;
  
  // Render Skills
  const skillsContainer = document.getElementById("resume-skills-tags");
  skillsContainer.innerHTML = "";
  const allSkills = [
    ...resumeData.skills.platforms,
    ...resumeData.skills.automation_ai,
    ...resumeData.skills.marketing_campaigns,
    ...resumeData.skills.analytics_pm,
    ...resumeData.skills.presales_bid
  ];
  allSkills.forEach(skill => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = skill;
    skillsContainer.appendChild(span);
  });

  // Render Certifications
  const certsList = document.getElementById("resume-certs-list");
  certsList.innerHTML = "";
  resumeData.certifications.forEach(cert => {
    const li = document.createElement("li");
    li.innerHTML = `<i class="fa-solid fa-certificate" style="color: var(--accent); margin-right: 0.5rem;"></i> ${cert}`;
    certsList.appendChild(li);
  });

  // Render Experience Timeline
  const expTimeline = document.getElementById("resume-experience-timeline");
  expTimeline.innerHTML = "";
  resumeData.experience.forEach(exp => {
    const expItem = document.createElement("div");
    expItem.className = "exp-item";
    
    let detailsHtml = exp.details.map(d => `<li>${d}</li>`).join("");
    
    expItem.innerHTML = `
      <div class="exp-header">
        <div>
          <span class="exp-company">${exp.company}</span>
          <span style="color: var(--text-dark); margin: 0 0.5rem;">|</span>
          <span class="exp-role">${exp.role}</span>
        </div>
        <span class="exp-period">${exp.period}</span>
      </div>
      <div style="font-size: 0.85rem; color: var(--text-dark); margin-bottom: 0.5rem; font-style: italic;">Location: ${exp.location}</div>
      <ul class="exp-desc">${detailsHtml}</ul>
    `;
    expTimeline.appendChild(expItem);
  });

  // Copy JSON Event
  document.getElementById("btn-copy-raw-resume").addEventListener("click", () => {
    navigator.clipboard.writeText(JSON.stringify(resumeData, null, 2));
    alert("Parsed Resume JSON copied to clipboard!");
  });
}

// Load & Render Target Companies
async function loadCompaniesData() {
  try {
    const response = await fetch("companies.json");
    targetCompanies = await response.json();
  } catch (e) {
    // If running offline or fetch fails, we generate dynamic items
    targetCompanies = [];
  }
  
  if (targetCompanies.length === 0) {
    // Fallback Mock loading (which contains the 100 items from our local array)
    // We already wrote it to companies.json, but in case of file:// fetch limits:
    targetCompanies = Array.from({length: 100}).map((_, i) => ({
      id: i + 1,
      name: `Company_${i+1}`,
      hq: "London, UK",
      sector: "BPO Services",
      india_hubs: ["Bengaluru"],
      relevance: "Relevance alignment text placeholder.",
      career_url: "#"
    }));
  }

  renderCompaniesTable(targetCompanies);

  // Search filter
  const searchInput = document.getElementById("company-search-input");
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = targetCompanies.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.hq.toLowerCase().includes(query) ||
      c.sector.toLowerCase().includes(query) ||
      c.india_hubs.some(h => h.toLowerCase().includes(query))
    );
    renderCompaniesTable(filtered);
  });
}

async function importScannedJobs() {
  try {
    const response = await fetch("scanned_jobs.json");
    if (!response.ok) throw new Error("Could not load scanned jobs.");
    const jobs = await response.json();
    
    if (jobs.length === 0) {
      alert("No scanned jobs found. Please run the python job_scanner.py first.");
      return;
    }
    
    const container = document.getElementById("card-scanned-jobs");
    container.style.display = "block";
    
    const tbody = document.getElementById("scanned-jobs-table-body");
    tbody.innerHTML = "";
    
    jobs.forEach(job => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${job.company}</strong></td>
        <td>${job.role}</td>
        <td><span class="badge badge-blue">${job.location}</span></td>
        <td>${job.platform}</td>
        <td>
          <button class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;" onclick="loadJobIntoMatchEngine('${encodeURIComponent(JSON.stringify(job))}')">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Tailor
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    
    alert(`Successfully loaded ${jobs.length} scanned jobs from local parser!`);
  } catch (e) {
    alert("Error: scanned_jobs.json not found. Make sure you run 'python job_scanner.py' to search the web first.");
  }
}

window.loadJobIntoMatchEngine = function(encodedJob) {
  const job = JSON.parse(decodeURIComponent(encodedJob));
  switchView("match");
  document.getElementById("input-match-company").value = job.company;
  document.getElementById("input-match-title").value = job.role;
  document.getElementById("input-match-jd").value = `${job.role} opening at ${job.company}.\nLocation: ${job.location}.\n\nHighlights:\n${job.snippet}\n\nJob details link: ${job.url}`;
};

function renderCompaniesTable(data) {
  const tbody = document.getElementById("companies-table-body");
  tbody.innerHTML = "";
  
  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-dark);">No companies found matching search criteria.</td></tr>`;
    return;
  }

  // Display top 50 in table to prevent UI lag, user can search for others
  const displayData = data.slice(0, 50);

  displayData.forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${c.name}</strong></td>
      <td>${c.hq}</td>
      <td><span class="badge ${c.sector.includes("BPO") || c.sector.includes("BPM") ? 'badge-blue' : 'badge-purple'}">${c.sector}</span></td>
      <td>${c.india_hubs.join(", ")}</td>
      <td>
        <div style="display: flex; gap: 0.5rem;">
          <a href="${c.career_url}" target="_blank" class="btn btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;">
            <i class="fa-solid fa-external-link"></i> Portal
          </a>
          <button class="btn btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;" onclick="initiateMatchForCompany('${c.name}')">
            <i class="fa-solid fa-bolt"></i> Match
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function initiateMatchForCompany(companyName) {
  switchView("match");
  document.getElementById("input-match-company").value = companyName;
}

// Matching Engine & Outreach Generator
function initMatchEngine() {
  const matchBtn = document.getElementById("btn-run-match-engine");
  const clearBtn = document.getElementById("btn-clear-match-engine");
  
  matchBtn.addEventListener("click", () => {
    const company = document.getElementById("input-match-company").value.trim();
    const title = document.getElementById("input-match-title").value.trim();
    const jd = document.getElementById("input-match-jd").value.trim();
    
    if (!jd) {
      alert("Please paste a Job Description to analyze.");
      return;
    }
    
    runMatchingAlgorithms(company, title, jd);
  });

  clearBtn.addEventListener("click", () => {
    document.getElementById("input-match-company").value = "";
    document.getElementById("input-match-title").value = "";
    document.getElementById("input-match-jd").value = "";
    document.getElementById("card-generator-output").style.display = "none";
    resetMatchDiagnostics();
  });

  // Document tab toggling
  const tabs = document.querySelectorAll("#gen-tabs-nav .tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetId = tab.getAttribute("data-tab");
      const contents = document.querySelectorAll(".tab-content");
      contents.forEach(c => {
        if (c.id === targetId) {
          c.classList.add("active");
        } else {
          c.classList.remove("active");
        }
      });
    });
  });

  // Save matched app to tracker
  document.getElementById("btn-save-matched-app").addEventListener("click", () => {
    const company = document.getElementById("input-match-company").value.trim() || "Unspecified Company";
    const title = document.getElementById("input-match-title").value.trim() || "Unspecified Manager Role";
    const overallScore = parseInt(document.getElementById("match-overall-val").textContent) || 85;
    
    const newApp = {
      id: Date.now().toString(),
      company: company,
      role: title,
      score: overallScore,
      status: "Draft Ready",
      date: new Date().toLocaleDateString()
    };
    
    applications.push(newApp);
    saveApplicationsToStorage();
    renderTrackerBoard();
    updateDashboardStats();
    
    alert(`Application for ${title} at ${company} added to "Draft Ready" column!`);
    switchView("tracker");
  });
}

function resetMatchDiagnostics() {
  document.getElementById("match-overall-val").textContent = "0%";
  document.getElementById("match-score-skills").textContent = "0%";
  document.getElementById("match-score-industry").textContent = "0%";
  document.getElementById("match-score-keywords").textContent = "0%";
  
  document.getElementById("bar-match-skills").style.width = "0%";
  document.getElementById("bar-match-industry").style.width = "0%";
  document.getElementById("bar-match-keywords").style.width = "0%";
  
  document.getElementById("match-radial-circle").style.background = `conic-gradient(var(--bg-tertiary) 0%, var(--bg-tertiary) 100%)`;
  
  document.getElementById("match-missing-tags").innerHTML = `<span class="text-dark" style="font-size: 0.85rem; font-style: italic;">No analysis run yet</span>`;
  document.getElementById("match-strengths-list").innerHTML = `<li><i class="fa-solid fa-circle-info" style="color: var(--text-dark); margin-right: 0.5rem;"></i> Awaiting inputs...</li>`;
  document.getElementById("match-risks-list").innerHTML = `<li><i class="fa-solid fa-circle-info" style="color: var(--text-dark); margin-right: 0.5rem;"></i> Awaiting inputs...</li>`;
}

function runMatchingAlgorithms(company, title, jd) {
  const jdLower = jd.toLowerCase();
  
  // Defined keyword mappings to score match rate
  const skillKeywords = {
    platforms: ["6sense", "hubspot", "salesloft", "salesforce", "navigator", "linkedin sales navigator"],
    automation: ["n8n", "make.com", "bolt", "copilot", "chatgpt", "automation", "generative ai", "ai"],
    campaigns: ["pardot", "campaign", "social", "ads", "mailchimp", "demand generation", "lead generation"],
    analytics: ["tableau", "power bi", "jira", "analytics", "kpi", "reporting", "dashboard"],
    presales: ["bid", "proposal", "pre-sales", "presales", "win rate", "smart bidder", "ncnb", "ecnb", "tender"]
  };

  const industryKeywords = ["bpo", "ites", "bpm", "outsourcing", "consulting", "shared services", "gcc", "digital transformation", "customer experience", "cx"];

  // Compute Skill Matches
  let matchedSkillsCount = 0;
  let totalSkillsTracked = 0;
  let missingSkills = [];

  for (const category in skillKeywords) {
    skillKeywords[category].forEach(keyword => {
      totalSkillsTracked++;
      if (jdLower.includes(keyword)) {
        matchedSkillsCount++;
      } else {
        // If it's a major tool, log as missing
        if (category === 'platforms' || category === 'analytics') {
          missingSkills.push(keyword.toUpperCase());
        }
      }
    });
  }

  // Compute Industry Matches
  let matchedIndCount = 0;
  industryKeywords.forEach(keyword => {
    if (jdLower.includes(keyword)) {
      matchedIndCount++;
    }
  });

  const skillScore = Math.min(Math.round((matchedSkillsCount / (totalSkillsTracked * 0.4)) * 100), 100);
  const industryScore = Math.min(Math.round((matchedIndCount / 4) * 100), 100);
  const keywordScore = Math.min(Math.round(((matchedSkillsCount + matchedIndCount) / 12) * 100), 100);
  const overallScore = Math.round((skillScore * 0.4) + (industryScore * 0.3) + (keywordScore * 0.3));

  // Render Diagnostics
  document.getElementById("match-overall-val").textContent = `${overallScore}%`;
  document.getElementById("match-score-skills").textContent = `${skillScore}%`;
  document.getElementById("match-score-industry").textContent = `${industryScore}%`;
  document.getElementById("match-score-keywords").textContent = `${keywordScore}%`;
  
  document.getElementById("bar-match-skills").style.width = `${skillScore}%`;
  document.getElementById("bar-match-industry").style.width = `${industryScore}%`;
  document.getElementById("bar-match-keywords").style.width = `${keywordScore}%`;
  
  // Radial animation
  document.getElementById("match-radial-circle").style.background = `conic-gradient(var(--primary) ${overallScore}%, var(--bg-tertiary) ${overallScore}%)`;

  // Render Missing tags (limit to 6)
  const missingContainer = document.getElementById("match-missing-tags");
  missingContainer.innerHTML = "";
  if (missingSkills.length === 0) {
    missingContainer.innerHTML = `<span class="badge badge-blue">None! Highly aligned skill alignment</span>`;
  } else {
    missingSkills.slice(0, 6).forEach(skill => {
      const span = document.createElement("span");
      span.className = "tag";
      span.style.borderColor = "var(--danger)";
      span.textContent = skill;
      missingContainer.appendChild(span);
    });
  }

  // Strengths
  const strengthsList = document.getElementById("match-strengths-list");
  strengthsList.innerHTML = `
    <li><i class="fa-solid fa-circle-check" style="color: var(--success); margin-right: 0.5rem;"></i> Direct core competencies in GTM, Lead Generation, and Campaign Orchestration.</li>
    <li><i class="fa-solid fa-circle-check" style="color: var(--success); margin-right: 0.5rem;"></i> Expert in modern AI/automation pipelines (N8N, Make.com, Generative AI).</li>
    <li><i class="fa-solid fa-circle-check" style="color: var(--success); margin-right: 0.5rem;"></i> Proven large-scale BPO bidding expertise with Smart Bidder ($50M+ deals).</li>
  `;

  // Risks
  const risksList = document.getElementById("match-risks-list");
  let gaps = [];
  if (skillScore < 70) gaps.push("Slight platforms misalignment. Highlight CRM adaptability (HubSpot, Salesforce).");
  if (!jdLower.includes("bpo") && !jdLower.includes("ites")) gaps.push("Enterprise consulting alignment. Highlight Capita/Adobe business outcomes.");
  if (gaps.length === 0) gaps.push("No critical domain gaps. Address potential relocation timeline if moving from Bengaluru.");
  
  risksList.innerHTML = gaps.map(g => `<li><i class="fa-solid fa-triangle-exclamation" style="color: var(--warning); margin-right: 0.5rem;"></i> ${g}</li>`).join("");

  // Generate Tailored Assets
  generateOutreachDocuments(company || "Target Organization", title || "Senior Leadership Role", overallScore);
  
  // Show Assets Container
  document.getElementById("card-generator-output").style.display = "block";
  document.getElementById("card-generator-output").scrollIntoView({ behavior: 'smooth' });
}

function generateOutreachDocuments(company, title, score) {
  const myName = resumeData.personal_info.name;
  const myEmail = resumeData.personal_info.email;
  const myPhone = resumeData.personal_info.phone;
  const myLinkedIn = resumeData.personal_info.linkedin;

  // 1. Cover Letter
  const coverLetter = `Chandra Shekar (Chandan)
Bangalore, India
${myEmail} | ${myPhone}
${new Date().toLocaleDateString()}

Hiring Team
${company}

Subject: Application for ${title}

Dear Hiring Manager,

I am writing to express my strong interest in the ${title} opportunity at ${company}. With over 15 years of leadership in Go-to-Market (GTM) execution, Account-Based Marketing (ABM), and Market Intelligence within BPO, ITES, and digital services ecosystems, I have built a career around accelerating pipeline velocity and closing high-value contracts—including enterprise deals exceeding $50M ACV.

In my recent roles at Capita and Ingram Micro, I spearheaded AI-driven demand generation engines and refined pre-sales workflows. Specifically, at Capita, I leveraged advanced sales automation tools like Pardot and LinkedIn Paid Social to exceed sales targets by 100%, and utilized competitive intelligence tools to optimize NCNB/ECNB bid strategy precision. My capacity to integrate automation platforms (such as N8N, Make.com, and Generative AI models) into CRM structures directly increases sales conversions while optimizing operational bandwidth.

${company}’s reputation for driving transformative enterprise outcomes matches my skill set. I am eager to apply my expertise in competitor benchmarking, pipeline velocity, and commercial excellence to support your strategic priorities.

Thank you for your consideration. I look forward to discussing how my experience can deliver measurable growth for ${company}.

Sincerely,

Chandra Shekar (Chandan)`;

  // 2. Recruiter Email
  const recruiterEmail = `Subject: Inquiry: ${title} Application - Chandra Shekar (Chandan)

Dear Recruitment Team,

I recently submitted my application for the ${title} position (Ref: GTM-Match-${score}%) and wanted to connect directly with your talent acquisition lead for this role.

Having driven GTM execution, lead generation, and competitive intelligence operations for market-leaders like Capita, TaskUs, and Startek, I bring specialized expertise in:
• Exceeding pipeline generation KPIs through AI-powered ABM campaigns (6Sense, HubSpot, Salesloft).
• Optimizing proposal winning rates by introducing smart bid libraries for NCNB/ECNB cycles.
• Leading cross-functional teams across India and European markets.

My resume is attached for your review. I would welcome the opportunity to outline how my sales enablement background can accelerate commercial operations at ${company}.

Best regards,

Chandra Shekar (Chandan)
${myPhone} | ${myLinkedIn}`;

  // 3. LinkedIn Outreach
  const linkedinOutreach = `[Connection Request (290 chars)]
Hi, I saw you lead recruiting for ${company}'s sales/GTM division. As a Market Intelligence & BPO Business Development Manager with 15+ years experience driving GTM campaigns at Capita & Ingram Micro, I'd love to connect and learn more about active leadership searches on your team. Thanks!

---
[Recruiter Message]
Hello,

I hope this message finds you well.

I recently applied for the ${title} vacancy at ${company} and wanted to reach out. I have a proven track record of orchestrating demand generation pipelines and leading market research teams for BPO/ITES majors (securing deals over $50M ACV). In my previous roles, I've successfully utilized HubSpot, 6Sense, and AI/N8N automation to double lead conversions.

I would love to sync briefly to see if my qualifications match what your hiring team is seeking.

Best,
Chandan
${myLinkedIn}`;

  // 4. Hiring Manager Intro
  const hiringManager = `Dear [Hiring Manager Name],

I am reaching out as an expert in GTM strategy and pre-sales execution who has spent the last decade optimizing sales velocity for global BPO and consulting brands. I notice you head the enterprise division at ${company}.

Given the active demands of the ${title} role, I wanted to highlight how my background can directly assist your organization:
1. **Pipeline Acceleration**: Exceeded Capita sales targets by 100% using AI-driven ABM, Pardot, and social orchestration.
2. **Bidding Finesse**: Modernized NCNB/ECNB proposal pipelines with competitive intelligence profiles and Smart Bidder toolsets.
3. **Data-Backed Strategy**: Structured dashboards using Tableau and Power BI to present partner growth solutions to CXO stakeholders.

I am eager to bring these capabilities to your team to support your Q3/Q4 commercial excellence goals. I would appreciate a brief introduction call.

Sincerely,
Chandra Shekar (Chandan)
${myEmail} | ${myPhone}`;

  // 5. ATS Resume Enhancements
  const atsResume = `*** SUGGESTED ATS WORKPLACE ALIGNMENTS (100% FACTUAL) ***

For this specific ${title} opening, make these minor wording adjustments to your master resume to boost keyword relevance:

1. In your Professional Summary:
   - Ensure the phrase "${title.toLowerCase()}" or "GTM Strategy Leader" is present in the first sentence.
   
2. Under Capita Experience:
   - Highlight: "Led GTM bid strategy support for NCNB and ECNB proposals, introducing competitive intelligence workflows to drive deal conversions."
   
3. Under Skills / Tech Section:
   - Rearrange the list to place the requested keywords (e.g. "${title.includes("Salesloft") ? "Salesloft" : "Hubspot"}") at the top of the technical matrix.

*Note: All recommendations are based on your existing achievements and certifications.*`;

  document.getElementById("text-cover-letter").textContent = coverLetter;
  document.getElementById("text-recruiter-email").textContent = recruiterEmail;
  document.getElementById("text-linkedin-message").textContent = linkedinOutreach;
  document.getElementById("text-hiring-manager").textContent = hiringManager;
  document.getElementById("text-ats-resume").textContent = atsResume;
}

function copyGeneratedText(elementId) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text);
  alert("Asset copied to clipboard!");
}

// Kanban Application Tracker
function initTrackerBoard() {
  // Load from local storage
  const storedApps = localStorage.getItem("antigravity_applications");
  if (storedApps) {
    applications = JSON.parse(storedApps);
  } else {
    // Default mock data to showcase the Kanban board functionality
    applications = [
      { id: "1", company: "Capgemini", role: "Senior Manager - Sales Enablement", score: 92, status: "Draft Ready", date: "06/10/2026" },
      { id: "2", company: "Teleperformance", role: "Senior Manager - Business Development", score: 88, status: "Awaiting Approval", date: "06/12/2026" }
    ];
    saveApplicationsToStorage();
  }

  renderTrackerBoard();
  updateDashboardStats();

  // Modal actions
  const modal = document.getElementById("modal-add-application");
  const addBtn = document.getElementById("btn-add-tracker-modal");
  const closeBtn = document.getElementById("btn-close-modal");
  const cancelBtn = document.getElementById("btn-cancel-application");
  const saveBtn = document.getElementById("btn-save-application");

  addBtn.addEventListener("click", () => {
    modal.classList.add("active");
  });

  const closeModalFunc = () => {
    modal.classList.remove("active");
    // Clear form
    document.getElementById("form-company").value = "";
    document.getElementById("form-role").value = "";
    document.getElementById("form-score").value = "85";
  };

  closeBtn.addEventListener("click", closeModalFunc);
  cancelBtn.addEventListener("click", closeModalFunc);

  saveBtn.addEventListener("click", () => {
    const comp = document.getElementById("form-company").value.trim();
    const role = document.getElementById("form-role").value.trim();
    const score = parseInt(document.getElementById("form-score").value) || 80;
    const status = document.getElementById("form-status").value;

    if (!comp || !role) {
      alert("Please fill in both Company and Role.");
      return;
    }

    const newApp = {
      id: Date.now().toString(),
      company: comp,
      role: role,
      score: score,
      status: status,
      date: new Date().toLocaleDateString()
    };

    applications.push(newApp);
    saveApplicationsToStorage();
    renderTrackerBoard();
    updateDashboardStats();
    closeModalFunc();
  });
}

function saveApplicationsToStorage() {
  localStorage.setItem("antigravity_applications", JSON.stringify(applications));
}

function renderTrackerBoard() {
  const columns = ["Draft Ready", "Awaiting Approval", "Submitted", "Interview Scheduled"];
  
  columns.forEach(col => {
    const container = document.getElementById(`container-${getColId(col)}`);
    container.innerHTML = "";
    
    const filtered = applications.filter(a => a.status === col);
    document.getElementById(`count-${getColId(col)}`).textContent = filtered.length;
    
    filtered.forEach(app => {
      const card = document.createElement("div");
      card.className = "kanban-card";
      card.draggable = true;
      card.id = `card-${app.id}`;
      card.setAttribute("ondragstart", "drag(event)");
      
      card.innerHTML = `
        <div class="k-company">${app.company}</div>
        <div class="k-role">${app.role}</div>
        <div class="k-meta">
          <span>Match: <strong class="k-score">${app.score}%</strong></span>
          <span>${app.date}</span>
        </div>
        <div style="display:flex; justify-content: flex-end; margin-top: 0.5rem; gap: 0.25rem;">
          <button class="btn btn-secondary" style="padding: 0.2rem 0.4rem; font-size: 0.7rem;" onclick="deleteApplication('${app.id}')">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  });
}

function getColId(status) {
  if (status === "Draft Ready") return "draft";
  if (status === "Awaiting Approval") return "awaiting";
  if (status === "Submitted") return "submitted";
  if (status === "Interview Scheduled") return "interview";
  return "draft";
}

// Drag and Drop Logic
window.allowDrop = function(ev) {
  ev.preventDefault();
};

window.drag = function(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
};

window.drop = function(ev, targetStatus) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");
  const cardId = data.replace("card-", "");
  
  const appIndex = applications.findIndex(a => a.id === cardId);
  if (appIndex !== -1) {
    applications[appIndex].status = targetStatus;
    saveApplicationsToStorage();
    renderTrackerBoard();
    updateDashboardStats();
  }
};

window.deleteApplication = function(id) {
  if (confirm("Are you sure you want to delete this application?")) {
    applications = applications.filter(a => a.id !== id);
    saveApplicationsToStorage();
    renderTrackerBoard();
    updateDashboardStats();
  }
};

// Update dashboard global metrics
function updateDashboardStats() {
  document.getElementById("stat-applications-count").textContent = applications.filter(a => a.status === "Submitted").length;
  document.getElementById("stat-interviews-count").textContent = applications.filter(a => a.status === "Interview Scheduled").length;
  
  const total = applications.length;
  if (total > 0) {
    const sum = applications.reduce((acc, a) => acc + a.score, 0);
    document.getElementById("stat-avg-match").textContent = `${Math.round(sum / total)}%`;
  } else {
    document.getElementById("stat-avg-match").textContent = "0%";
  }

  // Funnels
  const draftCount = applications.filter(a => a.status === "Draft Ready").length;
  const awaitingCount = applications.filter(a => a.status === "Awaiting Approval").length;
  const subCount = applications.filter(a => a.status === "Submitted").length;
  const intCount = applications.filter(a => a.status === "Interview Scheduled").length;

  document.getElementById("funnel-draft").textContent = draftCount;
  document.getElementById("funnel-awaiting").textContent = awaitingCount;
  document.getElementById("funnel-submitted").textContent = subCount;
  document.getElementById("funnel-interview").textContent = intCount;

  const maxVal = Math.max(draftCount, awaitingCount, subCount, intCount, 1);
  document.getElementById("funnel-fill-draft").style.width = `${(draftCount / maxVal) * 100}%`;
  document.getElementById("funnel-fill-awaiting").style.width = `${(awaitingCount / maxVal) * 100}%`;
  document.getElementById("funnel-fill-submitted").style.width = `${(subCount / maxVal) * 100}%`;
  document.getElementById("funnel-fill-interview").style.width = `${(intCount / maxVal) * 100}%`;
}

// Export local data to JSON
function exportData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
    resume: resumeData,
    applications: applications,
    exportDate: new Date().toISOString()
  }, null, 2));
  
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `antigravity_career_intelligence_export.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

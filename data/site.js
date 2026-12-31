/* ==========================================================================
   PORTFOLIO CONTENT  —  the only file you need to edit for most updates.
   Every section on the site is rendered from the objects below.
   Leave a field as "" (or delete it) and it simply won't be shown.
   Dates: add a `period` (year only) wherever you see period: "".
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- Site-wide settings ---------- */
  site: {
    name: "Jaivin",
    role: "Industrial Engineer",
    location: "Ostrava, Czech Republic",
    status: "Open to internships and junior roles in the EU",
    email: "Jaivin1811@gmail.com",                              // TODO: professional email
    linkedin: "https://www.linkedin.com/in/jaivin-muthukumar",         // TODO
    github: "https://github.com/Jaivin1811",                  // TODO
    cv: "assets/cv/Jaivin-CV.pdf",                               // TODO: put your PDF at this path
    formEndpoint: "",   // Optional: Formspree URL, e.g. "https://formspree.io/f/xxxxxxx". Empty = opens the visitor's email app.
    updated: "2026"
  },

  /* ---------- About ---------- */
  about: {
    paragraphs: [
      "I'm an industrial engineer in training, based in Ostrava. I started in mechanical engineering, first with a diploma and then a B.Eng. at Anna University. Working as a quality engineer and inspector taught me what a drawing really asks of a part. An internship in purchasing and data sourcing at BSH Household Appliances taught me what a part costs and who supplies it.",
      "I'm now doing an MSc in Industrial Engineering at VŠB – Technical University of Ostrava. My thesis looks at how accurate workpiece probes are and where that accuracy can be used in manufacturing.",
      "What connects all of it is one habit: measure the process, find where it drifts, fix the cause, and check that the fix holds. I do that with Lean tools, quality methods, and data in Excel, Power BI and Tableau."
    ],
    goal: "I'm looking for internship and junior roles in quality engineering, procurement, supply chain and operations at manufacturers in the Czech Republic and across the EU. I'm open to relocating within the EU.",
    facts: [
      { k: "Based in", v: "Ostrava, Czech Republic" },
      { k: "Studying", v: "MSc Industrial Engineering, VŠB-TUO" },
      { k: "Languages", v: "English (IELTS B2), Czech (beginner)" },
      { k: "Looking for", v: "Internships and junior roles, EU" }
    ],
    focus: [
      { t: "Industrial engineering", d: "Planning work and capacity with numbers: OEE, standard times, CPM/PERT." },
      { t: "Manufacturing", d: "From casting and machining to forming and welding, and how parts get measured." },
      { t: "Quality management", d: "Inspection, nonconformance reports, root cause, SPC and measurement systems." },
      { t: "Lean manufacturing", d: "Kaizen, 5 Why and value stream thinking, aimed at time and waste." },
      { t: "Supply chain", d: "Supplier comparison, new product sourcing, and SAP data." },
      { t: "Process optimization", d: "Pick one process, measure it, change one thing, measure again." }
    ]
  },

  /* ---------- Work experience ---------- */
  experience: [
    {
      role: "Data Sourcing Intern",
      org: "BSH Household Appliances",
      place: "Chennai, India",
      period: "2023 to 2024",
      summary: "Supported purchasing with supplier data, offer comparisons and cost analysis for refrigerator and laundry products.",
      figures: [
        { v: "7", l: "suppliers tracked for a new product development project" }
      ],
      responsibilities: [
        "Compared supplier offers for refrigerator and laundry products.",
        "Tracked seven suppliers through a new product development (NPD) sourcing project.",
        "Used SAP MM to pull and analyse purchasing data.",
        "Cleaned and analysed data in Excel with XLOOKUP, pivot tables and Power Query."
      ],
      contributions: [
        "Worked with the cost value stream engineering team to analyse machining, loading and unloading time for injection-moulded products, and did the same for carton boxes.",
        "Turned raw supplier data into side-by-side comparisons that purchasing could use."
      ],
      exposure: ["SAP MM", "Teamcenter", "Excel", "Power Query", "Supplier management", "Cost analysis", "NPD sourcing"]
    },
    {
      role: "Quality Engineer",
      org: "Aquasub Engineering",
      place: "Coimbatore, India",
      period: "2024 to 2025",
      summary: "About a year inspecting machined parts, castings and child parts of pumps and motors, including onsite inspections at suppliers.",
      figures: [
        { v: "12 min", l: "saved per lot through a Kaizen improvement" },
        { v: "15 lots", l: "per week inspected at peak" },
        { v: "−20% / −30%", l: "defects and nonconformances, team result" }
      ],
      responsibilities: [
        "Inspected machined parts, castings and child parts of pumps and motors against drawings.",
        "Measured with vernier calipers, micrometers, height gauges and thread gauges.",
        "Recorded results on paper and in Excel, and issued rejection and nonconformance reports.",
        "Handled up to 15 lots per week at peak.",
        "Applied GD&T and first article inspection (FAI)."
      ],
      contributions: [
        "Used a fishbone diagram to trace size variation in pump components.",
        "Used 5 Why during supplier onsite inspections to reach the cause, then discussed fixes with the supplier.",
        "Worked with my manager on supplier audits for new supplier release.",
        "Proposed and implemented a Kaizen for checking bolt head socket depth that saved 12 minutes per lot, bringing inspection time down to 15 minutes.",
        "Part of the team whose work reduced defects by 20% and nonconformances by 30%."
      ],
      exposure: ["GD&T", "FAI", "NCR", "Fishbone", "5 Why", "Supplier audits", "Kaizen", "Excel"]
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "MSc, Industrial Engineering",
      org: "VŠB – Technical University of Ostrava",
      place: "Ostrava, Czech Republic",
      period: "2025 to present, expected June 2027",
      note: "Thesis: Analysis of Workpiece Probe Accuracy and Their Potential Applications in Manufacturing.",
      highlights: [
        "Multi-criteria decision making (Order method, Basis and Pattern methods)",
        "CPM/PERT project planning",
        "Metrology: measurement uncertainty, control charts, Pareto and Ishikawa",
        "Progressive forming technologies and progressive welding methods",
        "Economics and enterprise operation management"
      ]
    },
    {
      degree: "B.Eng., Mechanical Engineering",
      org: "KPRIET, Anna University",
      place: "India",
      period: "2020 to 2024",
      note: "First Class (72%). Thesis: Mechanical characterisation of PETG parts processed by FDM.",
      highlights: []
    },
    {
      degree: "Diploma, Mechanical Engineering",
      org: "Kongu Polytechnic College",
      place: "India",
      period: "2017 to 2020",
      note: "Grade: 73%",
      highlights: []
    }
  ],
  researchInterests: [
    "Dimensional metrology and probing",
    "Measurement uncertainty and gauge studies",
    "Process capability and SPC",
    "Lean and standard-time methods",
    "Supplier quality"
  ],

  /* ---------- Projects ----------
     To add a project: copy one object, paste it at the top of the list,
     change the id, and fill in the fields. Empty fields are hidden.
     interactive: optional live figure in the project view: smvPlanner | oeeLosses | qualityLab | recallFmea
     diagram:  one of probe | oee | pareto | network | rail | mcdm | control | forming | capacity | fmea
     image:    optional path like "assets/img/my-project.png" (replaces the diagram)
     featured: true makes the card wide
     links:    [{ label: "GitHub", href: "https://…" }]                          */
  projects: [
    {
      id: "workpiece-probe-accuracy",
      featured: true,
      type: "Research",
      status: "In progress",
      title: "Analysis of Workpiece Probe Accuracy and Their Potential Applications in Manufacturing",
      short: "Master's thesis, VŠB-TUO",
      summary: "How accurately and how fast do workpiece probes measure on real CNC machines, and when can that accuracy be trusted for setup, in-process control or inspection?",
      diagram: "probe",
      problem: "A workpiece probe lets a CNC machine locate and measure a part without unclamping it, which shortens the loop between cutting and correcting. But manufacturers usually publish a single repeatability figure from ideal conditions. On a production machine, the result depends on the whole chain: probe, stylus, signal transmission, controller, machine axes, temperature and measuring strategy. A biased probe result written into a tool offset becomes an error on every later part.",
      objectives: [
        "Give an overview of workpiece probes and their applications on CNC turning and milling machines.",
        "Analyse the factors that affect measurement accuracy and probing efficiency.",
        "Develop a methodology, based on ISO 230-10, to compare selected probes on the same machines.",
        "Measure accuracy, repeatability and time, and evaluate the impact on the manufacturing process.",
        "Recommend how to use each probe with regard to productivity and cost-effectiveness."
      ],
      tools: ["ISO 230-10", "GUM uncertainty budget", "Bias and repeatability", "Cp/Cpk", "OEE", "Renishaw probes", "CNC turning and milling"],
      method: "Literature and standards review, then on-machine tests that compare three probe principles on the same machines with the same artefacts and procedure, reporting accuracy and cycle time together.",
      implementation: "Equipment at the Department of Mechanical Technology, VŠB-TUO: Renishaw RMP600 (strain gauge, radio), RMP60 (kinematic, radio) and OMP40-2 (kinematic, optical) probes with ruby styli, on a Mazak INTEGREX i-350H ST, DMG MORI DMU 50, MAS MCV 1270 and GF Mikron MILL S 200 U. The theoretical part is written. The test methodology and measurements are next.",
      results: [
        "Completed chapter 1: probe principles, transmission, stylus materials, qualification and typical turning and milling applications, illustrated with my own photos of the department's probes and machines.",
        "Completed chapter 2: mapped the measurement chain and its error sources (pre-travel and lobing, stylus deflection, machine and thermal errors, workpiece and strategy), set out an uncertainty budget structure, and modelled probing cycle time.",
        "Key insight for the tests: catalogue repeatability covers only random error, while systematic errors of kinematic probes can be at least twice as large. That is why the probes will be compared on the same machine, with accuracy and time evaluated together.",
        "Linked probe accuracy to productivity: measurement variation inflates observed process variation (lower Cpk), and probing trades setup time (availability) against cycle time (performance) in OEE.",
        "Next: measurements on the department's machines, then recommendations. Results will be added here."
      ],
      galleryTitle: "Equipment used in the thesis",
      gallery: [
        { src: "assets/img/thesis/probe-omp40-2.jpg", caption: "Renishaw OMP40-2: kinematic probe, optical transmission, ruby stylus" },
        { src: "assets/img/thesis/probe-rmp60.jpg", caption: "Renishaw RMP60: kinematic probe, radio transmission" },
        { src: "assets/img/thesis/probe-rmp600.jpg", caption: "Renishaw RMP600: strain-gauge probe, radio transmission" },
        { src: "assets/img/thesis/mazak-integrex-i350h.jpg", caption: "Mazak INTEGREX i-350H ST multi-tasking turning centre" },
        { src: "assets/img/thesis/dmg-mori-dmu50.jpg", caption: "DMG MORI DMU 50 five-axis machining centre" },
        { src: "assets/img/thesis/mas-mcv1270.jpg", caption: "MAS MCV 1270 vertical machining centre" }
      ],
      galleryNote: "Photos taken by me at the Department of Mechanical Technology, VŠB-TUO.",
      links: []
    },
    {
      id: "fuel-system-recall-fmea",
      type: "Quality",
      status: "",
      title: "Recall-driven FMEA and Control Plan for fuel systems",
      short: "Excel workbook and Power BI dashboard",
      summary: "What do 355 real safety recalls say about how fuel systems fail, and which of those failures could a check on the line have caught?",
      diagram: "fmea",
      interactive: "recallFmea",
      problem: "An FMEA is often filled in from experience, so severity and occurrence scores are hard to trace. Safety recalls are failures that did reach customers. Using them as the input ties each line of the FMEA to real cases.",
      objectives: [
        "Find which failure modes and causes led to gasoline fuel system recalls.",
        "Rank them by number of campaigns and by potentially affected units.",
        "Build a process FMEA for the top five failure modes, with actions and re-scored priorities.",
        "Turn the causes that production can catch into a Control Plan."
      ],
      tools: ["Excel", "Power Query", "Power BI", "AIAG-VDA PFMEA", "Control Plan", "8D", "Pareto analysis", "NHTSA recall data"],
      method: "Severity comes from the consequence text of the recalls, occurrence from each cause's share of the 355 campaigns, and detection from whether an end-of-line check could have caught it. Action Priority uses a lookup adapted from the AIAG-VDA table.",
      implementation: "Filtered the public NHTSA recall file to gasoline fuel system campaigns from 2015 to 2026, one row per campaign. Tagged each with a failure mode, a cause category and end-of-line detectability from the defect text (first pass AI-assisted, then reviewed by me). Built the Pareto charts, a 16-line FMEA, a 14-characteristic Control Plan and an 8D case on a fuel pump impeller recall in Excel, plus a one-page Power BI dashboard. Current controls and specifications are assumed example values, because recall records contain none.",
      results: [
        "The most frequent recall is not the largest: loose or improper connections lead with 66 campaigns, but fuel pump failures cover 42% of the 21.6 million potentially affected units.",
        "Only 24% of campaigns were likely detectable by an end-of-line check. Many failures develop in service.",
        "The FMEA covers 55% of campaigns and 67% of affected units. 14 of its 16 lines are high Action Priority today, and an estimated 5 stay high after the recommended actions.",
        "Loose connections at assembly are the largest cause line (49 campaigns). Torque monitoring, connector click checks and lock-ring sensors take it from high to low.",
        "The Control Plan addresses 90 campaigns but only 13% of affected units, so the biggest lever is design validation and field monitoring, not more inspection."
      ],
      links: [
        { label: "LinkedIn post", href: "https://lnkd.in/p/dcXHBz-B" },
        { label: "GitHub", href: "https://github.com/Jaivin1811/fuel-system-recall-fmea" }
      ]
    },
    {
      id: "oee-dashboard",
      type: "Analytics",
      status: "",
      title: "OEE and downtime dashboard",
      short: "Excel workbook and Tableau Public",
      summary: "Overall equipment effectiveness for two machines across three shifts, with a downtime Pareto.",
      diagram: "oee",
      interactive: "oeeLosses",
      problem: "Machines lose output to downtime, slow running and scrap. A single utilisation figure hides which of the three is responsible, so improvement effort goes to the wrong place.",
      objectives: [
        "Calculate OEE per machine and per shift.",
        "Rank downtime causes with a Pareto chart.",
        "Make shift-to-shift and machine-to-machine comparison quick to read."
      ],
      tools: ["Excel", "Tableau Public", "OEE", "Pareto analysis", "Kaggle dataset"],
      method: "OEE = Availability × Performance × Quality, calculated per machine (M1, M2) and shift (A, B, C).",
      implementation: "Built an Excel workbook with source data, OEE calculation and downtime Pareto sheets using live formulas and conditional formatting, then rebuilt it as an interactive Tableau Public dashboard.",
      results: [
        "Average OEE across all machine-shift records was 91.67%.",
        "M1 on Shift B ran at 79.47%, the only machine-shift below the 85% world-class benchmark and the finding the dashboard write-up is built around.",
        "M2 on Shift A was the best at 97.77%.",
        "Electrical faults and starved machines caused about 44% of all downtime minutes, so fixing those two causes would remove almost half the lost time."
      ],
      links: [
        { label: "LinkedIn post", href: "https://lnkd.in/p/dgEensd8" },
        { label: "Tableau Public dashboard", href: "https://public.tableau.com/app/profile/jaivin.muthukumar/viz/OEE_Tableau/Dashboard1" },
        { label: "GitHub", href: "https://github.com/Jaivin1811/oee-downtime-dashboard" }
      ]
    },
    {
      id: "smv-capacity-planning",
      type: "Analytics",
      status: "",
      title: "Capacity and manpower planning from standard minute values",
      short: "Excel and 3-page Power BI report",
      summary: "Can a style's standard minute value (SMV) tell us how many workers an order needs, and does that match what the factory actually staffs?",
      diagram: "capacity",
      interactive: "smvPlanner",
      problem: "The project started as a MODAPTS study, but the data had no motion data at all. So the question changed: garment lines are often staffed by experience rather than calculation, and SMV should be able to show where a plan carries too many operators or too few.",
      objectives: [
        "Calculate the workers each order needs from its standard minute value (SMV).",
        "Compare the target-based plan with what teams actually achieved.",
        "Flag under-staffed, on-plan and over-staffed styles, and flag styles with too few records to judge.",
        "Build a planner that turns a style, order quantity and deadline into a recommended headcount."
      ],
      tools: ["Excel", "Power BI", "DAX", "What-if parameters", "UCI dataset"],
      method: "Workers needed = (SMV × pieces) ÷ (shift minutes × expected efficiency). Planning gap = actual ÷ target − 1, so it measures planning error rather than an independent test of staffing.",
      implementation: "Used the UCI Machine Learning Repository's Productivity Prediction of Garment Employees dataset (1,197 team-days, 70 styles, 12 teams). Built the model in Excel with formulas and an assumptions sheet, then a 3-page Power BI report (Production, Planning vs Reality, Styles and Planner) with DAX measures, what-if parameters and conditional formatting.",
      results: [
        "Sewing: 59% of team-days were within ±5% of the target-based plan, 26% ran above it and 14.5% below it.",
        "Only high-SMV styles ran below plan on average (−2.4%); low and medium SMV styles ran above it.",
        "Days with a style change ran about 7% below plan, a staffing cost that never shows up in a headcount calculation.",
        "Teams 5 and 8 were the weakest, at −5% and −7%.",
        "Of 70 styles, 25 had enough records (10+) to judge: 3 under-staffed, 15 on plan, 7 over. The other 45 are flagged as too thin to call.",
        "Planner example: for 12,000 pieces in 10 days, the target-based plan needs 74 workers while achieved efficiency gives 70."
      ],
      links: [
        { label: "LinkedIn post", href: "https://lnkd.in/p/dh64BYdE" },
        { label: "GitHub", href: "https://github.com/Jaivin1811/garment-smv-capacity-planning" }
      ]
    },
    {
      id: "cpm-pert-trip",
      type: "Planning",
      status: "Coursework",
      title: "Trip planning with CPM and PERT",
      short: "Semester project, VŠB-TUO",
      summary: "A 23-activity project network with a 29-day critical path.",
      diagram: "network",
      problem: "A trip has many dependent steps: bookings, transport, permits, preparation. Late work on the wrong step delays everything, but it isn't obvious which steps those are.",
      objectives: [
        "Break the trip into activities with durations and precedence.",
        "Find the critical path and the slack on every other activity.",
        "Present the plan clearly."
      ],
      tools: ["CPM", "PERT", "Network diagram", "PowerPoint"],
      method: "Critical path method with PERT-style time estimates.",
      implementation: "Modelled 23 activities with their dependencies, calculated earliest and latest times, and wrote up the result with a presentation.",
      results: ["The critical path runs through 29 days. Activities off that path carry slack that can be used to rebalance work."],
      links: []
    },
    {
      id: "mcdm-air-conditioner",
      type: "Planning",
      status: "Coursework",
      title: "Air conditioner selection with multi-criteria decision making",
      short: "Progressive Management Methods, VŠB-TUO",
      summary: "Ranking seven air conditioners on seven criteria with expert-weighted Basis and Pattern methods.",
      diagram: "mcdm",
      problem: "The cheapest option is rarely the best, and the best performer is rarely the cheapest. Choosing between seven real air conditioners on the Czech market needs a method that weighs price, capacity, efficiency, noise and installation factors together.",
      objectives: [
        "Define the criteria and mark each as a benefit (higher is better) or a cost (lower is better).",
        "Derive criteria weights from a panel of experts and check that they agree.",
        "Rank the alternatives with two methods and compare where they agree and disagree."
      ],
      tools: ["Order method", "Kendall's coefficient of concordance", "Basis method", "Pattern method", "Excel"],
      method: "Seven criteria: price, cooling capacity, power consumption, noise, SEER, weight and tonnage. Five experts ranked the criteria (Order method), with expert sub-weights applied. The same weighted decision matrix was then scored with the Basis method (each model compared with an average model) and the Pattern method (each model compared with the worst value on every criterion).",
      implementation: "Collected prices and specifications for seven models from Czech retailers, built the decision matrix, calculated and normalised the weights, ran both methods, and compared the two rankings in a comparison chart.",
      results: [
        "Expert agreement was w = 0.857 (threshold 0.5), so the weights were reliable enough to use.",
        "Price and cooling capacity carried the most weight (0.156 each), followed by SEER (0.153).",
        "Both methods picked the same winner: Daikin Stylish FTXA50CB (Basis S = 1.403, Pattern S = 2.193), driven by the lowest noise (21 dB), low weight (12 kg) and a competitive price (34,300 CZK).",
        "Both methods agreed on ranks 1 to 4 (Daikin Stylish, Daikin Emura, Panasonic Etherea, Toshiba Shorai EDGE) and on the last place (LG Artcool Mirror). They only swapped ranks 5 and 6.",
        "The most expensive model ranked last, showing that a higher price did not buy better overall value."
      ],
      links: []
    },
    {
      id: "minitab-library",
      type: "Quality",
      status: "Growing",
      title: "Minitab quality methods library",
      short: "Self-study, worked examples",
      summary: "A set of worked examples covering the standard quality and statistics toolkit.",
      diagram: "control",
      interactive: "qualityLab",
      problem: "Quality methods are easy to read about and easy to apply wrongly. Worked examples make the choices visible: which chart, which test, which assumption.",
      objectives: [
        "Practise each method on a dataset until the output reads naturally.",
        "Keep every example reproducible."
      ],
      tools: ["Minitab", "SPC", "MSA", "DOE"],
      method: "One worked example per method.",
      implementation: "Covers I-MR, Xbar-R and Xbar-S charts, attribute charts (P, NP, C, U), process capability, Gage R&R (crossed and nested), Pareto, fishbone, fractional factorial DOE, regression and correlation.",
      results: [
        "Gage R&R on shaft diameter (3 operators × 10 parts × 3 trials, crossed ANOVA): total Gage R&R was 13.21% of study variation, acceptable under AIAG (10–30%).",
        "The gauge was not the main problem. Repeatability (equipment) was only 4.57%, while reproducibility (operator to operator) was 12.40%, nearly three times higher.",
        "Part-to-part variation was 99.12% and the number of distinct categories was 10 (threshold ≥ 5), so the system can tell parts apart.",
        "Conclusion: fix operator technique with training and a measurement SOP, not new equipment. That is why MSA comes before capability analysis or SPC."
      ],
      links: [
        { label: "LinkedIn post", href: "https://lnkd.in/p/dmE65_F4" },
        { label: "GitHub", href: "https://github.com/Jaivin1811/minitab-quality-methods" }
      ]
    }
  ],

  /* ---------- Skills ----------
     stage: "applied" (used at work or in a project), "studied" (course or self-study), "learning" (in progress) */
  skills: [
    { cat: "Industrial engineering", blurb: "Measuring and planning how work flows.", items: [
      { n: "OEE and downtime analysis", s: "applied" },
      { n: "CPM / PERT", s: "applied" },
      { n: "Multi-criteria decision making", s: "applied" },
      { n: "Value stream mapping", s: "studied" },
      { n: "MRP, EOQ, S&OP", s: "studied" },
      { n: "Standard time (SMV)", s: "applied" },
      { n: "Discrete-event simulation (AnyLogic)", s: "learning" }
    ]},
    { cat: "Quality management", blurb: "Finding out what is wrong and why.", items: [
      { n: "Inspection and FAI", s: "applied" },
      { n: "GD&T", s: "applied" },
      { n: "Nonconformance reporting", s: "applied" },
      { n: "Fishbone and 5 Why", s: "applied" },
      { n: "SPC", s: "applied" },
      { n: "Process capability (Cp/Cpk)", s: "studied" },
      { n: "Gauge R&R / MSA", s: "applied" },
      { n: "FMEA and Control Plan", s: "applied" },
      { n: "ISO 9001:2015", s: "studied" }
    ]},
    { cat: "Lean manufacturing", blurb: "Taking time and waste out of the process.", items: [
      { n: "Kaizen", s: "applied" },
      { n: "DMAIC", s: "studied" },
      { n: "Takt time", s: "studied" },
      { n: "Lean Six Sigma Green Belt", s: "learning" }
    ]},
    { cat: "Supply chain and procurement", blurb: "Knowing what parts cost and who makes them.", items: [
      { n: "Supplier comparison", s: "applied" },
      { n: "Cost analysis", s: "applied" },
      { n: "NPD sourcing", s: "applied" },
      { n: "Supplier audit support", s: "applied" },
      { n: "SAP MM (data analysis)", s: "applied" },
      { n: "SAP Ariba", s: "studied" },
      { n: "SAP S/4HANA procure-to-pay", s: "learning" }
    ]},
    { cat: "CAD and engineering software", blurb: "Designing and managing product data.", items: [
      { n: "Siemens NX", s: "studied" },
      { n: "Autodesk Fusion", s: "applied" },
      { n: "Teamcenter (PDM)", s: "applied" }
    ]},
    { cat: "Data analytics and visualization", blurb: "Turning records into decisions.", items: [
      { n: "Excel (XLOOKUP, pivots, Power Query)", s: "applied" },
      { n: "Power BI (DAX basics)", s: "applied" },
      { n: "Tableau Public", s: "applied" },
      { n: "Minitab", s: "applied" },
      { n: "Q-DAS", s: "learning" }
    ]},
    { cat: "Programming and digital tools", blurb: "Automating the repeatable parts.", items: [
      { n: "Git and GitHub", s: "applied" },
      { n: "VBA and macros", s: "learning" }
    ]}
  ],

  /* ---------- Certifications and learning ---------- */
  certifications: [
    { n: "Fundamentals of Measurement System Analysis (MSA)", by: "Simplilearn, 2026", s: "Completed" },
    { n: "Overview of SAP S/4HANA", by: "SAP, 2026", s: "Completed" },
    { n: "Business Processes in SAP S/4HANA Sourcing and Procurement", by: "SAP, 2026", s: "Completed" },
    { n: "Power BI Basics", by: "Simplilearn, 2026", s: "Completed" },
    { n: "White Belt in Lean Sigma", by: "Council for Six Sigma Certification, 2025", s: "Completed" },
    { n: "Introduction to Microsoft Excel", by: "Simplilearn, 2025", s: "Completed" },
    { n: "Power Plant Engineering and Industrial Context", by: "L&T, 2023", s: "Completed" },
    { n: "Lean Six Sigma Yellow Belt", by: "", s: "Next" },
    { n: "SAP S/4HANA procure-to-pay (S4500 path)", by: "", s: "In progress" },
    { n: "ISO 14001 internal auditor course", by: "Advisera", s: "Planned" },
    { n: "Lean Six Sigma Green Belt", by: "", s: "Planned" }
  ],
  belts: [
    { n: "White", s: "done" },
    { n: "Yellow", s: "next" },
    { n: "Green", s: "later" }
  ],
  learning: [
    "SAP S/4HANA: vendor master, procure-to-pay, general ledger",
    "Minitab and Q-DAS for automotive-style quality analysis",
    "Power BI: DAX and report design",
    "AnyLogic simulation (Personal Learning Edition)",
    "VBA for Excel automation",
    "ISO 9001:2015 and ISO 14001 auditing"
  ],

  /* ---------- Journey: shown as a drawing revision table ---------- */
  journey: [
    { rev: "A", t: "Diploma in Mechanical Engineering", added: "Machine and manufacturing fundamentals." },
    { rev: "B", t: "B.Eng. in Mechanical Engineering, Anna University", added: "Engineering depth in design, materials and manufacturing. Bachelor's thesis on FDM-printed PETG parts." },
    { rev: "C", t: "Data sourcing internship, BSH", added: "Supplier comparison, cost analysis, SAP MM data, seven suppliers tracked for NPD." },
    { rev: "D", t: "Quality engineer, Aquasub Engineering", added: "Inspection, GD&T, FAI, supplier audits, a Kaizen saving 12 minutes per lot, and a team result of −20% defects and −30% nonconformances." },
    { rev: "E", t: "Moved to Ostrava for the MSc at VŠB-TUO", added: "Industrial engineering methods, metrology, forming, welding, operations management." },
    { rev: "F", t: "Portfolio projects", added: "OEE dashboard (M1 Shift B at 79%), a 29-day critical path, a growing Minitab library." },
    { rev: "G", t: "Lean Six Sigma White Belt and SAP business process course", added: "Common vocabulary with plant, quality and purchasing teams." },
    { rev: "H", t: "Master's thesis on workpiece probe accuracy", added: "Measurement accuracy as a decision tool for manufacturing. Current revision." }
  ]
};

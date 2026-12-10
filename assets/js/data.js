/* ==========================================================================
   Akio Orestes — content
   Add or remove an entry in PROJECTS and the menu counter, the Projects page,
   the About client list and the project page are all updated automatically.
   Each project has a cover colour (color): its images are tiles of that colour, with no text.
   SITE.url is the production domain (used by `node scripts/build.mjs` for canonical URLs and the sitemap).
   JOBS: logo = round company logo shown next to each job (assets/img).
   Job text is a list of paragraphs. HTML emphasis is allowed: <strong><em>bold italic</em></strong> and <em>italic</em>
   (write a literal & as &amp;).
   SITE.seo holds the title/description of each page (tab title, search results, social cards).
   Contact form: SITE.formEndpoint is a FormSubmit.co endpoint that forwards the
   message to SITE.email (the first submission needs a one-time e-mail activation).
   ========================================================================== */

const SITE = {
  "name": "Akio Orestes",
  "role": "UI/UX Designer",
  "email": "akio.orestes@gmail.com",
  "visitUrl": "https://example.com",
  "intro": "A product and interaction designer interested in how people experience and interact with technology. I enjoy bringing ideas to life through logic, art and design, exploring the space between function, creativity and human experience.",
  "formEndpoint": "https://formsubmit.co/ajax/akio.orestes@gmail.com",
  "social": [
    {
      "name": "LinkedIn",
      "url": "https://linkedin.com/in/akio-orestes/",
      "icon": "linkedin"
    },
    {
      "name": "Medium",
      "url": "https://medium.com/@akio.orestes",
      "icon": "medium"
    },
    {
      "name": "GitHub",
      "url": "https://github.com/akio-orestes",
      "icon": "github"
    }
  ],
  "contactLead": "Curious about my work, have an idea to share, or think we could be a good match? I’d love to hear from you. Let’s talk!",
  "software": [
    "Figma",
    "Miro",
    "Maze",
    "Adobe Creative Cloud",
    "Jira | Confluence",
    "Blender",
    "VS Code",
    "GitHub",
    "Axe DevTools"
  ],
  "seo": {
    "home": {
      "title": "Akio Orestes — Product & Interaction Designer",
      "description": "Portfolio of Akio Orestes, product and interaction designer focused on design systems, accessibility and digital products. Case studies and contact."
    },
    "projects": {
      "title": "Projects | Akio Orestes",
      "description": "Selected case studies by Akio Orestes: product design, UX and UI, design systems and accessibility across SaaS, fintech, health and education."
    },
    "about": {
      "title": "About | Akio Orestes",
      "description": "Akio Orestes is a Sr. Product Designer leading the design system at SENAC São Paulo. Experience, tools and background in product and interaction design."
    },
    "contact": {
      "title": "Contact | Akio Orestes",
      "description": "Get in touch with Akio Orestes about product design work, collaborations or opportunities. Send a message or find me on LinkedIn, Medium and GitHub."
    },
    "notfound": {
      "title": "Page not found | Akio Orestes",
      "description": "This page doesn’t exist or has moved. Go back to the portfolio of Akio Orestes."
    }
  },
  "url": "https://www.your-domain.com"
};

const PROJECTS = [
  {
    "slug": "memento",
    "name": "Memento Labs",
    "title": "Memento",
    "category": "Photo Journal",
    "year": 2024,
    "duration": "8 weeks",
    "hue": 28,
    "sections": [
      {
        "heading": "Giving Memories a More Intentional Place",
        "text": "Memento started as a mobile app concept for people who want to keep personal memories somewhere more meaningful than a crowded camera roll. Photos, notes, trips, birthdays, late nights, and small everyday moments often get lost between screenshots, downloads, and temporary images. The goal was to design a private memory space that feels calm, personal, and easy to revisit. Instead of creating another photo storage app, Memento was shaped as a softer digital archive where users can collect moments, organize them into folders, and return to them with more context."
      },
      {
        "heading": "Making Personal Archives Feel Simple",
        "text": "The main challenge was turning emotional content into a clear product structure. Memory apps need to feel expressive, but they can quickly become complicated if users are given too many tools, categories, filters, and editing options at once. The product needed to support a few essential actions without overwhelming the experience: finding memories, browsing collections, adding new moments, and separating private content. Privacy also had to feel visible and trustworthy, but not technical or intimidating."
      },
      {
        "heading": "Designing Around Collections and Privacy",
        "text": "The interface was built around visual memory folders. Each collection works as a small personal container, using soft shapes, preview images, dates, and expressive titles to make the archive easier to recognize at a glance. The main screen includes search, collection filters, private mode, and a floating add button. These elements keep the experience simple while still making the core actions accessible. The visual language uses large editorial typography, generous spacing, soft shadows, and minimal controls to create a warmer, more personal product feeling."
      },
      {
        "heading": "Creating a Calm Space for Everyday Moments",
        "text": "The final concept presents Memento as a quiet, personal, and easy-to-use memory app. Users can browse their collections, protect private memories, and add new moments without feeling like they are managing a complex archive. The result is a mobile experience that gives personal content a stronger sense of place. Memento helps users preserve memories with more intention while keeping the product simple enough for everyday use."
      }
    ],
    "color": "#84054B"
  },
  {
    "slug": "kairo-finance",
    "name": "Kairo Finance",
    "title": "Kairo Finance",
    "category": "Fintech",
    "year": 2026,
    "duration": "10 weeks",
    "hue": 150,
    "sections": [
      {
        "heading": "Bringing Clarity to Everyday Money",
        "text": "Kairo Finance began as a personal finance concept for people who feel anxious every time they open a banking app. Balances, subscriptions, transfers, and spending alerts usually arrive as scattered numbers with very little context. The goal was to design a money app that explains a person’s finances in plain language instead of raw data. Rather than building another dashboard full of charts, Kairo was shaped as a calm financial companion that helps people understand where their money goes and what to do next."
      },
      {
        "heading": "Turning Complex Data into Confidence",
        "text": "The main challenge was making financial information feel approachable without hiding important detail. Money apps need to be precise, but they quickly become stressful when users are shown every metric, category, and warning at once. The product had to support a few essential moments well: checking balances, reviewing spending, planning ahead, and catching unusual activity. Trust also had to feel present at every step, since people are sharing their most sensitive information."
      },
      {
        "heading": "Designing a Calm Financial Dashboard",
        "text": "The interface was built around clear weekly summaries instead of endless transaction lists. Each view uses soft cards, simple labels, and gentle color cues to highlight what changed and what needs attention. The home screen brings together balance, upcoming payments, and a short spending insight written in everyday words. Large readable typography, generous spacing, and restrained accents keep the experience focused and quietly reassuring."
      },
      {
        "heading": "Helping People Feel in Control",
        "text": "The final concept presents Kairo as a steady, honest, and easy-to-read money app. Users can see their full picture, understand their habits, and make small decisions without feeling overwhelmed by their finances. The result is a product that turns financial anxiety into quiet confidence. Kairo helps people stay aware of their money while keeping the experience light enough to check every day."
      }
    ],
    "color": "#426BC2"
  },
  {
    "slug": "elevateos",
    "name": "ElevateOS",
    "title": "ElevateOS",
    "category": "SaaS",
    "year": 2026,
    "duration": "12 weeks",
    "hue": 260,
    "sections": [
      {
        "heading": "Rethinking the Modern Workspace",
        "text": "ElevateOS started as a concept for teams who are tired of jumping between a dozen disconnected tools every day. Notes, tasks, documents, and conversations usually live in separate apps that never quite talk to each other. The goal was to design a single workspace that brings daily work into one calm, organized place. Instead of adding more features, ElevateOS was shaped as a unified system that reduces noise and helps people stay in their flow."
      },
      {
        "heading": "Reducing Friction Across Daily Tools",
        "text": "The main challenge was combining many kinds of work without creating a cluttered interface. Productivity tools need to be powerful, but they often overwhelm people with panels, settings, and switching costs. The product needed to support core actions clearly: capturing tasks, finding documents, moving between projects, and staying aware of what matters today. Speed and consistency had to feel built in, so users could trust the system to keep up with them."
      },
      {
        "heading": "Building a Unified System Layout",
        "text": "The interface was built around a flexible sidebar and a focused main canvas. Each workspace adapts to the task at hand while keeping navigation predictable and quiet in the background. A command palette, quick switching, and contextual panels let people move fast without losing their place. Clean typography, measured spacing, and subtle dividers create a structured environment that feels professional but never heavy."
      },
      {
        "heading": "Creating a Faster, Focused Workflow",
        "text": "The final concept presents ElevateOS as a clear, efficient, and unified place to get work done. Teams can plan, write, and collaborate without constantly switching context or losing momentum. The result is a workspace that gives daily work a stronger sense of structure. ElevateOS helps people focus on the work itself while the system quietly handles the organization around it."
      }
    ],
    "color": "#5936A4"
  },
  {
    "slug": "lumina-health",
    "name": "Lumina Health",
    "title": "Lumina Health",
    "category": "HealthTech",
    "year": 2025,
    "duration": "9 weeks",
    "hue": 185,
    "sections": [
      {
        "heading": "Making Healthcare Feel Human",
        "text": "Lumina Health began as a concept for people who find managing their care stressful and impersonal. Appointments, results, prescriptions, and messages are often spread across portals that feel cold and hard to navigate. The goal was to design a health app that feels supportive and easy to trust during difficult moments. Instead of mimicking clinical software, Lumina was shaped as a warm, guiding space that puts the person before the paperwork."
      },
      {
        "heading": "Simplifying a Stressful Experience",
        "text": "The main challenge was reducing anxiety while still handling sensitive medical detail. Health products need to be accurate, but they can quickly become intimidating when filled with jargon, forms, and unclear next steps. The experience needed to support a few key moments gently: booking care, understanding results, managing medication, and reaching the right person. Clarity and reassurance had to come first, especially when users are already worried."
      },
      {
        "heading": "Designing Around Trust and Calm",
        "text": "The interface was built around clear timelines and plain-language summaries of each visit and result. Soft color, calm spacing, and friendly labels make medical information easier to absorb without feeling clinical. The home screen brings together upcoming appointments, recent updates, and simple actions for the most common needs. Readable typography and gentle guidance help people move through their care with less confusion and more confidence."
      },
      {
        "heading": "Supporting People Through Their Care",
        "text": "The final concept presents Lumina as a calm, caring, and dependable health companion. Users can stay on top of their care, understand what is happening, and take action without feeling lost in a system. The result is an experience that makes healthcare feel a little more human. Lumina helps people focus on getting better while the app quietly handles the complexity behind their care."
      }
    ],
    "color": "#F79009"
  },
  {
    "slug": "skillpath",
    "name": "Skillpath",
    "title": "Skillpath",
    "category": "EdTech",
    "year": 2024,
    "duration": "7 weeks",
    "hue": 45,
    "sections": [
      {
        "heading": "Helping People Learn With Intention",
        "text": "Skillpath began as a concept for people who want to learn new skills but struggle to stay consistent. Online courses often overwhelm learners with long lessons, scattered resources, and no clear sense of progress. The goal was to design a learning app that feels structured and encouraging rather than demanding. Instead of stacking more content, Skillpath was shaped as a guided path that helps people move forward one focused step at a time."
      },
      {
        "heading": "Balancing Structure and Flexibility",
        "text": "The main challenge was giving learners enough direction without making the experience feel rigid. Education products need clear structure, but they can quickly feel like homework when every lesson is locked behind strict rules. The product needed to support a few key moments well: picking a path, learning in short sessions, tracking progress, and returning after a break. Motivation had to feel built into the flow, not added as pressure."
      },
      {
        "heading": "Designing Clear Learning Paths",
        "text": "The interface was built around visual learning paths that show where a person is and what comes next. Each step uses simple cards, short goals, and gentle progress cues to keep momentum visible. The home screen brings together the current lesson, daily streaks, and a calm prompt to continue. Readable typography, generous spacing, and soft accents make studying feel approachable instead of intimidating."
      },
      {
        "heading": "Keeping Learners Motivated",
        "text": "The final concept presents Skillpath as a focused, supportive, and easy-to-follow learning app. Users can build skills steadily, see real progress, and come back without feeling behind. The result is an experience that makes learning feel achievable in everyday life. Skillpath helps people stay committed to growth while keeping each session light enough to fit into a busy day."
      }
    ],
    "color": "#45B277"
  },
  {
    "slug": "stayline",
    "name": "Stayline",
    "title": "Stayline",
    "category": "Travel",
    "year": 2023,
    "duration": "8 weeks",
    "hue": 210,
    "sections": [
      {
        "heading": "Reimagining the Way People Book Stays",
        "text": "Stayline began as a concept for travelers who find booking a place to stay more stressful than exciting. Listings, prices, reviews, and policies are often presented in cluttered ways that make confident decisions difficult. The goal was to design a booking app that feels clear and trustworthy from search to checkout. Instead of competing on volume, Stayline was shaped as a calmer experience that helps people choose a stay with less doubt."
      },
      {
        "heading": "Removing Doubt From the Decision",
        "text": "The main challenge was helping people feel sure about a place they have never seen in person. Travel products need rich detail, but they often bury the things that actually matter under photos and promotions. The experience needed to support core moments clearly: searching with intent, comparing options, understanding the total cost, and booking with confidence. Transparency had to feel present at every step so users never felt misled."
      },
      {
        "heading": "Designing a Trustworthy Booking Flow",
        "text": "The interface was built around honest listing pages and a simple, predictable checkout. Each stay uses clear imagery, plain pricing, and concise highlights so the most important details are easy to scan. The search experience brings together filters, saved stays, and a clean map view without feeling crowded. Readable typography, calm spacing, and steady color choices make the whole flow feel reliable and easy to follow."
      },
      {
        "heading": "Making Travel Planning Feel Effortless",
        "text": "The final concept presents Stayline as a clear, honest, and reassuring way to book a place to stay. Users can search, compare, and book without second-guessing the details or the price. The result is an experience that turns a stressful task into a confident decision. Stayline helps people plan travel with less friction while keeping the booking process simple from start to finish."
      }
    ],
    "color": "#CC322F"
  },
  {
    "slug": "metricly",
    "name": "Metricly",
    "title": "Metricly",
    "category": "Analytics",
    "year": 2022,
    "duration": "11 weeks",
    "hue": 340,
    "sections": [
      {
        "heading": "Making Analytics Actually Readable",
        "text": "Metricly began as a concept for teams who collect plenty of data but struggle to make sense of it. Dashboards are often packed with charts, metrics, and filters that hide the few numbers that truly matter. The goal was to design an analytics tool that highlights insight instead of overwhelming people with raw data. Instead of adding more visualizations, Metricly was shaped as a focused product that helps teams see what changed and why."
      },
      {
        "heading": "Cutting Through Dashboard Overload",
        "text": "The main challenge was turning dense data into something people could read at a glance. Analytics products need depth, but they quickly become noisy when every metric competes for attention at the same time. The product needed to support a few essential moments well: spotting trends, comparing periods, drilling into detail, and sharing findings. Clarity had to win over decoration so the data could actually drive decisions."
      },
      {
        "heading": "Designing for Signal Over Noise",
        "text": "The interface was built around clean summary views that surface key changes before the details. Each chart uses restrained color, clear labels, and sensible defaults so people understand the story without extra effort. The main screen brings together top metrics, recent shifts, and quick filters in a calm, organized layout. Readable typography, generous spacing, and minimal chrome keep the focus on the numbers that matter."
      },
      {
        "heading": "Turning Numbers into Decisions",
        "text": "The final concept presents Metricly as a clear, focused, and trustworthy analytics tool. Teams can understand their performance, find what changed, and act without getting lost in dashboards. The result is a product that turns scattered data into confident decisions. Metricly helps people stay informed while keeping the experience simple enough to check at any moment."
      }
    ],
    "color": "#E8590C"
  },
  {
    "slug": "formora",
    "name": "Formora",
    "title": "Formora",
    "category": "No-Code",
    "year": 2022,
    "duration": "6 weeks",
    "hue": 100,
    "sections": [
      {
        "heading": "Making Forms Feel Less Like Work",
        "text": "Formora began as a concept for teams who need to build forms often but dread the process. Most form tools feel either too basic for real needs or too complex to use without a learning curve. The goal was to design a builder that makes creating forms feel quick, flexible, and even enjoyable. Instead of piling on options, Formora was shaped as a focused canvas that helps people assemble the form they need without friction."
      },
      {
        "heading": "Solving the Complexity of Form Building",
        "text": "The main challenge was offering real flexibility without overwhelming the person building the form. Form tools need many field types and rules, but they often expose all of that complexity at once. The product needed to support core moments clearly: adding fields, arranging layout, setting logic, and previewing the result. Simplicity had to remain the default, with depth available only when it was actually needed."
      },
      {
        "heading": "Designing a Flexible Builder Canvas",
        "text": "The interface was built around a clean drag-and-drop canvas with a simple side panel for options. Each field uses clear controls and instant previews so people can see exactly how the form will feel. The builder brings together layout, logic, and styling in one calm space without crowding the screen. Readable typography, measured spacing, and quiet accents keep the tool focused and easy to navigate."
      },
      {
        "heading": "Helping Teams Collect Better Data",
        "text": "The final concept presents Formora as a fast, flexible, and approachable form builder. Teams can create thoughtful forms, adjust them easily, and collect cleaner responses without technical hurdles. The result is a tool that makes a tedious task feel light and even satisfying. Formora helps people build the forms they need while keeping the whole experience simple from start to finish."
      }
    ],
    "color": "#0E9F9A"
  }
];

const JOBS = [
  {
    "company": "SENAC São Paulo",
    "role": "Sr. Product Designer",
    "period": "MAR 2023 - PRESENT",
    "text": [
      "<strong><em>Leads the evolution of SENAC São Paulo’s institutional design system,</em></strong> shaping digital experiences across e-commerce, SaaS, learning platforms and internal tools used by over 50 schools, two university campuses and a four-star hotel.",
      "<strong><em>Works closely with engineering teams</em></strong> to bring design patterns into practice, while <strong><em>exploring ways to improve usability, accessibility and consistency through research and product insights.</em></strong> Also contributes to the institution’s <strong><em>“Digital Innovation &amp; Emerging Technologies Committee”, exploring AI tools and new approaches to product development.</em></strong>"
    ],
    "logo": "assets/img/company-senac.svg"
  },
  {
    "company": "Foco Solution Provider",
    "role": "Product Designer",
    "period": "JAN 2022 - FEB 2023",
    "text": [
      "<strong><em>Conducted user research and designed interactive experiences</em></strong> for SaaS platforms, mobile apps and digital services across <em>20+ national and international projects.</em> Collaborated with product and development teams throughout <strong><em>research, prototyping and implementation.</em></strong>"
    ],
    "logo": "assets/img/company-foco.webp"
  },
  {
    "company": "CYBERMOON Ltda.",
    "role": "Jr. Product Designer",
    "period": "JAN 2019 - DEC 2021",
    "text": [
      "<strong><em>Worked across interaction design, visual design and front-end development for 30+ digital projects.</em></strong> Designed, prototyped and implemented responsive interfaces, gaining hands-on experience in the relationship between interaction, technology and user experience."
    ],
    "logo": "assets/img/company-cybermoon.webp"
  }
];

/* Home "tags" playground. kind: "pill" | "tall" (vertical) | "circle" (icon: "asterisk" | "arrow").
   Text is shown in capitals by the CSS, write it however you like. */
const TAGS = [
  { kind: "tall", text: "UX | UI", dot: true, flip: true },
  { kind: "pill", text: "Product Design" },
  { kind: "circle", icon: "asterisk" },
  { kind: "pill", text: "Accessibility" },
  { kind: "pill", text: "Design Systems" },
  { kind: "circle", icon: "arrow" },
];

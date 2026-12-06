import type { Post } from "./blog";

// One practical guide per service (30 Nov 2026), aimed at searches the site
// already appears for in Search Console (business chatbots, BPO for small
// businesses, the app development process, social media consultants, HR
// courses in Jaipur). Business services are written for businesses
// worldwide; the HR course and placement guides stay local.
// Same rules as every article: no invented statistics, prices, salaries,
// placement rates or client stories. Placement is "placement assistance",
// never "guaranteed".
// Merged into `posts` in blog.ts; each slug must also be in public/sitemap.xml.

const D = "2026-11-30";

const AI_AUTOMATION = { label: "AI automation services", to: "/services/ai-automation" };
const AI_AGENTS = { label: "AI agents and chatbots", to: "/services/ai-agents-chatbots" };
const SOFTWARE = { label: "Custom software development", to: "/services/software-development" };
const APPS = { label: "Mobile app development", to: "/services/mobile-app-development" };
const N8N = { label: "n8n workflow automation", to: "/services/n8n-automation" };
const WEB = { label: "Website development and SEO", to: "/services/website-development" };
const SOCIAL = { label: "Social media marketing services", to: "/services/social-media-marketing" };
const BPO = { label: "BPO outsourcing services", to: "/services/bpo-operations" };
const BUSINESS = { label: "Business consultancy services", to: "/services/business" };
const TRAINING = { label: "Corporate training", to: "/services/talent-development" };
const CAREER = { label: "Recruitment and placement assistance", to: "/services/career" };
const HR_COURSE = { label: "Step Into HR: 1-Month HR Course", to: "/courses/hr-course" };
const CONTACT = { label: "Book a free consultation", to: "/contact" };

export const serviceGuides: Post[] = [
  // ───────────── AI automation ─────────────
  {
    slug: "what-to-automate-first-with-ai",
    seoTitle: "What to Automate First With AI: 10 Business Tasks",
    title: "What to Automate First With AI: 10 Business Tasks Worth Starting With",
    description:
      "The repetitive business tasks that are easiest and safest to automate with AI first, how to pick your first project, and what to keep in human hands.",
    date: D,
    category: "AI & Automation",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Most businesses don't need a big AI transformation. They need two or three boring tasks to stop eating hours every week. The best first automation is a task that repeats often, follows clear rules, and costs you something when it's done late or wrong. This guide lists the tasks that usually fit, and how to choose where to start.",
      },
      { type: "h2", text: "10 tasks that are usually worth automating first" },
      {
        type: "ul",
        items: [
          "Replying to new enquiries: an instant first reply on your website, WhatsApp or email, with the answers to common questions and a way to book a call.",
          "Lead capture and follow-up: every form, ad lead and message saved to one sheet or CRM, with a reminder or follow-up message if nobody has replied.",
          "Data entry between apps: copying details from emails, forms or invoices into spreadsheets, CRMs or accounting tools.",
          "Reading documents: pulling names, amounts, dates and line items out of invoices, purchase orders or forms.",
          "Appointment booking and reminders: confirmations and reminders sent automatically, which reduces no-shows.",
          "Daily and weekly reports: sales, leads or stock figures collected from several tools and sent as one summary.",
          "Customer support triage: sorting incoming tickets or emails by topic and urgency, and drafting replies for a person to check.",
          "Invoice and payment reminders: polite reminders on a schedule, stopped automatically when payment arrives.",
          "Content repurposing: turning one article, video or webinar into drafts for social posts and newsletters.",
          "Internal notifications: alerting the right person when something needs action, such as a large order, an unhappy review or a failed payment.",
        ],
      },
      { type: "h2", text: "How to choose your first project" },
      {
        type: "p",
        text: "Write down every repetitive task your team does in a normal week, how often it happens and roughly how long it takes. Then score each one on three questions: does it follow clear rules, does a delay or mistake cost money or customers, and is the information already digital? The task with the best combined score is usually your first project.",
      },
      {
        type: "p",
        text: "Start with one workflow, run it alongside the manual process for a week or two, and compare the results. Once the team trusts it, move to the next task. Small, proven automations build confidence much faster than one large project.",
      },
      { type: "h2", text: "What to keep in human hands" },
      {
        type: "ul",
        items: [
          "Decisions about money, refunds, hiring or anything with legal consequences: AI can prepare the information, a person should decide.",
          "Sensitive or angry customer conversations: automation can route them quickly, but a person should reply.",
          "Anything where you can't check the output: if nobody can tell whether the result is right, don't automate it yet.",
        ],
      },
      { type: "h2", text: "AI or simple automation?" },
      {
        type: "p",
        text: "Many tasks don't need AI at all. Moving data from a form to a sheet is plain automation, and it's cheaper and more reliable. AI helps when the input is messy or written in natural language: reading emails, understanding documents or answering questions. Good projects use AI only for the steps that need it and exact rules everywhere else.",
      },
      {
        type: "links",
        title: "Related",
        links: [AI_AUTOMATION, N8N, AI_AGENTS, CONTACT],
      },
    ],
    faqs: [
      {
        q: "What is the easiest business task to automate with AI?",
        a: "Replying to common enquiries and capturing leads into one place are usually the easiest starting points, because they repeat often and follow clear rules.",
      },
      {
        q: "Do I need technical staff to use AI automation?",
        a: "No. A good automation partner builds and maintains the workflows. Your team only needs to know what each automation does and how to check its results.",
      },
      {
        q: "Does ZOUM build AI automations for businesses outside India?",
        a: "Yes. We build AI automations and workflows for businesses in India and worldwide, working remotely, starting with a free consultation.",
      },
    ],
  },

  // ───────────── AI agents and chatbots ─────────────
  {
    slug: "whatsapp-chatbot-for-business",
    seoTitle: "WhatsApp Chatbot for Business: How a WhatsApp Bot Works",
    title: "WhatsApp Chatbot for Business: How It Works and When You Need One",
    description:
      "What a WhatsApp bot can do for a business, how the WhatsApp Business Platform works, rule-based vs AI chatbots, and how to plan one that customers like.",
    date: D,
    updated: "2026-12-05",
    category: "AI & Business",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "If your customers already message you on WhatsApp, a chatbot can answer them instantly, at any hour, and pass the conversation to your team when a person is needed. This guide explains how business chatbots on WhatsApp work, what they're good at, and how to plan one that helps customers instead of frustrating them.",
      },
      { type: "h2", text: "What a business chatbot can do" },
      {
        type: "ul",
        items: [
          "Answer common questions about prices, timings, locations, delivery and policies.",
          "Collect details from new leads, such as name, requirement and budget, and save them to your sheet or CRM.",
          "Book appointments, demos or site visits, and send reminders.",
          "Share order or booking status by looking it up in your system.",
          "Send updates customers have agreed to receive, such as confirmations and reminders.",
          "Hand the chat to a person, with the conversation so far, when the question is complex or the customer asks for a human.",
        ],
      },
      { type: "h2", text: "How WhatsApp chatbots work" },
      {
        type: "p",
        text: "Automated chatbots run on the WhatsApp Business Platform (often called the WhatsApp Business API), not on the regular WhatsApp Business app on a phone. The platform connects your number to software that reads incoming messages and sends replies. Meta reviews message templates that businesses send first, outside a customer-started conversation, and charges for some message types, so plan your use of templates with that in mind.",
      },
      { type: "h2", text: "Rule-based or AI chatbot?" },
      {
        type: "ul",
        items: [
          "Rule-based chatbots use menus and buttons. They're predictable and cheap to run, and work well when customers ask a small set of questions.",
          "AI chatbots understand free-text questions and answer from your own information, such as your website, price list or FAQs. They suit businesses with many products or varied questions.",
          "Most good chatbots combine both: buttons for the common paths, AI for open questions, and a clear way to reach a person.",
        ],
      },
      { type: "h2", text: "How to plan a chatbot customers like" },
      {
        type: "ul",
        items: [
          "List the 20 questions customers ask most, from your real chats and calls.",
          "Write the correct answer for each, so the bot answers from facts you approved.",
          "Decide when the bot must hand over to a person, and who receives the chat.",
          "Tell customers they're talking to an assistant, and make it easy to reach a human.",
          "Review conversations every week for the first month and fix the answers that missed.",
        ],
      },
      {
        type: "p",
        text: "The same chatbot can also run on your website, Instagram or Facebook Messenger, so customers get the same answers wherever they message you.",
      },
      {
        type: "links",
        title: "Related",
        links: [AI_AGENTS, AI_AUTOMATION, CONTACT],
      },
    ],
    faqs: [
      {
        q: "Can I build a WhatsApp chatbot on the normal WhatsApp Business app?",
        a: "The WhatsApp Business app supports quick replies and greeting messages, but a full automated chatbot needs the WhatsApp Business Platform, which connects your number to chatbot software.",
      },
      {
        q: "Will an AI chatbot give wrong answers?",
        a: "It can if it guesses. A well-built chatbot answers only from information you approved, says when it doesn't know, and hands the chat to a person.",
      },
      {
        q: "Can ZOUM build a chatbot for my business?",
        a: "Yes. ZOUM builds AI agents and chatbots for websites, WhatsApp and social media, for businesses in India and worldwide.",
      },
      {
        q: "What is a WhatsApp bot for business?",
        a: "A WhatsApp bot is software connected to your business's WhatsApp number through the WhatsApp Business Platform. It replies to customers automatically, answers common questions, collects details such as orders or bookings, and passes the chat to a person when needed.",
      },
      {
        q: "Is a WhatsApp chatbot the same as a WhatsApp bot?",
        a: "Yes. People use both names for the same thing: automated replies on a business WhatsApp number. Some are simple menus with set answers; others use AI to understand free-text questions.",
      },
    ],
  },

  // ───────────── Custom software ─────────────
  {
    slug: "how-to-plan-a-custom-software-project",
    seoTitle: "How to Plan a Custom Software Project",
    title: "How to Plan a Custom Software Project: A Step-by-Step Guide for Business Owners",
    description:
      "How to plan custom software before you hire a developer: define the problem, write user stories, choose the first version, and avoid the mistakes that sink projects.",
    date: D,
    category: "AI & Business",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Most software projects that go wrong were unclear before the first line of code. Good planning doesn't need technical knowledge. It needs you to be clear about the problem, the people who will use the software, and what the first version must do. Here's a simple process you can follow before you speak to any developer.",
      },
      { type: "h2", text: "Step 1: describe the problem, not the solution" },
      {
        type: "p",
        text: "Write a short paragraph about what goes wrong today and what it costs: hours spent, mistakes made, customers lost or decisions made too late. 'Our three branches track stock in separate spreadsheets, so we reorder items another branch already has' is far more useful to a developer than 'we need an inventory app'.",
      },
      { type: "h2", text: "Step 2: list the users and what each one needs" },
      {
        type: "p",
        text: "Name every type of user: owner, manager, staff, customer, supplier. For each, write simple sentences in the form 'As a store manager, I want to see which items are running low, so I can reorder in time.' These user stories become the backbone of the project scope.",
      },
      { type: "h2", text: "Step 3: decide what the first version must do" },
      {
        type: "p",
        text: "Sort every feature into must-have, nice-to-have and later. The first version should contain only the must-haves: the smallest product that solves the main problem for real users. Launching smaller and improving with real feedback is faster and cheaper than trying to build everything at once.",
      },
      { type: "h2", text: "Step 4: collect what the developer will need" },
      {
        type: "ul",
        items: [
          "Examples of your current spreadsheets, forms, reports and documents.",
          "The tools the software must connect to, such as accounting software, payment gateways, WhatsApp or email.",
          "Who needs access and from where: office computers, phones, or both.",
          "Rules that matter: approvals, permissions, taxes or data that must stay private.",
        ],
      },
      { type: "h2", text: "Step 5: agree how the project will run" },
      {
        type: "ul",
        items: [
          "A written scope with milestones, and what is delivered at each one.",
          "A working demo at every milestone, so you see progress instead of status reports.",
          "Who owns the code, the hosting accounts and the data (it should be you).",
          "What support and maintenance look like after launch.",
        ],
      },
      { type: "h2", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Copying every feature of a big product instead of solving your own problem.",
          "Skipping the people who will use the software every day when deciding features.",
          "Choosing a developer only on the lowest quote, without a clear scope to compare against.",
          "No budget or plan for changes after launch: every useful product keeps improving.",
        ],
      },
      {
        type: "links",
        title: "Related",
        links: [
          SOFTWARE,
          { label: "Case study: how we built NaviaLabs", to: "/blog/navialabs-case-study" },
          { label: "Custom software vs off-the-shelf", to: "/blog/custom-software-vs-off-the-shelf" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a technical document before talking to a developer?",
        a: "No. A clear description of the problem, the users and the must-have features is enough. A good development partner turns that into a technical scope with you.",
      },
      {
        q: "What is an MVP in software development?",
        a: "An MVP (minimum viable product) is the smallest version of the software that solves the main problem for real users, so you can launch sooner and improve it with feedback.",
      },
      {
        q: "Does ZOUM build custom software for clients outside India?",
        a: "Yes. ZOUM builds custom software, SaaS products and internal tools for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── Mobile apps ─────────────
  {
    slug: "native-vs-cross-platform-app-development",
    seoTitle: "Native vs Cross-Platform Apps: Which to Choose",
    title: "Native vs Cross-Platform App Development: Which Should Your Business Choose?",
    description:
      "The difference between native and cross-platform apps (Flutter, React Native), the pros and cons of each, and how to choose the right approach for your app.",
    date: D,
    category: "AI & Business",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "One of the first decisions in any app project is how to build it: a separate native app for iPhone and Android, or one cross-platform app that runs on both. Both approaches produce real apps in the App Store and Google Play. The right choice depends on what your app needs to do, your budget and your timeline.",
      },
      { type: "h2", text: "Native apps" },
      {
        type: "p",
        text: "Native apps are built separately for each platform: Swift for iPhone and Kotlin for Android. They have the most direct access to the phone's hardware and newest features, and they can deliver the smoothest performance for demanding apps.",
      },
      {
        type: "ul",
        items: [
          "Best for: apps with heavy graphics, complex animations, advanced camera or sensor use, or features that must use the very latest phone capabilities.",
          "Trade-off: two codebases to build and maintain, which usually means more time and cost.",
        ],
      },
      { type: "h2", text: "Cross-platform apps" },
      {
        type: "p",
        text: "Cross-platform apps share one codebase for iPhone and Android. The most popular frameworks are Flutter (from Google) and React Native (from Meta). For most business apps, such as booking, ordering, customer accounts, dashboards and internal tools, users can't tell the difference from a native app.",
      },
      {
        type: "ul",
        items: [
          "Best for: business and customer apps that need to launch on both platforms quickly and stay in sync.",
          "Trade-off: some very new or very specialised phone features may need extra native code.",
        ],
      },
      { type: "h2", text: "How to choose" },
      {
        type: "ul",
        items: [
          "Need both iPhone and Android on a sensible budget? Cross-platform is usually the better fit.",
          "Building a game, an AR experience or a hardware-heavy app? Consider native.",
          "Already have a web app? Ask whether a progressive web app (PWA) could be enough for the first version.",
          "Think about the next three years: who will maintain the app, and how often will it change?",
        ],
      },
      {
        type: "p",
        text: "Whatever you choose, the bigger risks are usually unclear features and no plan for updates after launch, not the framework. Start with a clear first version, launch it, and improve it with real user feedback.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          APPS,
          { label: "The mobile app development process", to: "/blog/mobile-app-development-process" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Is Flutter or React Native better?",
        a: "Both are mature and used for many production apps. The better choice depends on your app's needs and your team's skills; a good developer will explain the trade-offs for your specific project.",
      },
      {
        q: "Are cross-platform apps slower than native apps?",
        a: "For most business apps, users won't notice a difference. Native has an advantage for graphics-heavy apps, games and features that need deep hardware access.",
      },
      {
        q: "Does ZOUM build apps for iPhone and Android?",
        a: "Yes. ZOUM builds mobile apps for iPhone and Android for businesses in India and worldwide, from planning to App Store and Google Play launch.",
      },
    ],
  },

  // ───────────── n8n ─────────────
  {
    slug: "n8n-vs-zapier-vs-make",
    seoTitle: "n8n vs Zapier vs Make: Which Tool to Choose",
    title: "n8n vs Zapier vs Make: Which Automation Tool Should Your Business Use?",
    description:
      "An honest comparison of n8n, Zapier and Make: how each works, who each suits, hosting and data control, and how to choose the right automation tool.",
    date: D,
    category: "AI & Automation",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "n8n, Zapier and Make all connect your apps and automate work between them: when something happens in one tool, actions run in others. They overlap a lot, but they suit different businesses. Here's how they compare, without the marketing. Check each tool's current pricing page before deciding, because plans change often.",
      },
      { type: "h2", text: "Zapier" },
      {
        type: "ul",
        items: [
          "How it works: a fully hosted service with a very large library of app connections, built around simple trigger-and-action steps.",
          "Suits: teams that want the quickest setup for straightforward automations, with no hosting to manage.",
          "Watch out for: costs can grow as the number of tasks increases, and complex logic can become hard to manage.",
        ],
      },
      { type: "h2", text: "Make" },
      {
        type: "ul",
        items: [
          "How it works: a hosted, visual scenario builder where you can see data flow between steps, with branching and data transformation.",
          "Suits: teams that want more complex logic than simple trigger-and-action, while staying fully hosted.",
          "Watch out for: large scenarios need careful design to stay easy to maintain.",
        ],
      },
      { type: "h2", text: "n8n" },
      {
        type: "ul",
        items: [
          "How it works: a visual workflow builder that you can use as a cloud service or self-host on your own server, with the option to add custom code and AI steps.",
          "Suits: businesses that want control over their data, complex or high-volume workflows, AI agents inside workflows, or connections to their own systems.",
          "Watch out for: self-hosting means someone must manage the server, updates and backups. Check n8n's licence terms if you plan to offer it to others as part of your own product.",
        ],
      },
      { type: "h2", text: "How to choose" },
      {
        type: "ul",
        items: [
          "A few simple automations and no technical help: Zapier is usually the fastest start.",
          "More complex logic, still fully hosted: Make is a strong option.",
          "Data control, high volume, AI agents or custom integrations: n8n is often the best fit, especially with a partner who manages it.",
        ],
      },
      {
        type: "p",
        text: "The tool matters less than the design of the workflow. Map the process first: what starts it, what decisions happen, where data goes and who needs to know when something fails. A well-designed workflow can move between tools; a messy one breaks in any of them.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          N8N,
          { label: "n8n automation for beginners", to: "/blog/n8n-automation-for-beginners" },
          { label: "How to hire an n8n developer", to: "/blog/how-to-hire-an-n8n-developer" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Is n8n free?",
        a: "n8n offers a self-hosted option you can run on your own server, plus paid cloud plans. Self-hosting still has server and maintenance costs, and its licence has terms worth reading for commercial use.",
      },
      {
        q: "Can I move my automations from Zapier to n8n?",
        a: "There is no one-click import, but most workflows can be rebuilt in n8n. It's a good moment to review and simplify them.",
      },
      {
        q: "Does ZOUM build and manage n8n workflows?",
        a: "Yes. ZOUM builds, hosts and maintains n8n workflows and AI agents for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── Website development ─────────────
  {
    slug: "how-to-choose-a-website-development-company",
    seoTitle: "How to Choose a Website Development Company",
    title: "How to Choose a Website Development Company: 12 Questions to Ask",
    description:
      "The questions to ask a website development company before you hire them, the red flags to watch for, and what a good website proposal should include.",
    date: D,
    category: "Websites",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Two website quotes can look similar and deliver very different results. One gives you a fast site that brings enquiries and that you fully own; the other gives you a pretty page that is slow, invisible on Google and locked to the agency. These questions help you tell them apart before you sign.",
      },
      { type: "h2", text: "12 questions to ask" },
      {
        type: "ul",
        items: [
          "Can I see websites you built that are live today, and talk to one of those clients?",
          "Who will actually work on my project, and who is my single point of contact?",
          "What exactly is included: number of pages, content writing, images, forms, integrations?",
          "Will the site be built for mobile first, and how will you test speed?",
          "What basic SEO is included: titles, descriptions, headings, sitemap, Search Console setup?",
          "Will I own the domain, hosting account, design files and code?",
          "Can I update text and images myself, and will you show me how?",
          "How will enquiries reach me: email, WhatsApp, CRM?",
          "Will you set up Google Analytics and conversion tracking?",
          "What is the timeline, and what do you need from me at each stage?",
          "What happens after launch: support, fixes, updates and their cost?",
          "How are changes to the scope handled and priced?",
        ],
      },
      { type: "h2", text: "Red flags" },
      {
        type: "ul",
        items: [
          "The domain or hosting will be registered in the agency's name, not yours.",
          "No written scope, just a price and a deadline.",
          "Promises of guaranteed first-page Google rankings.",
          "No live examples, or examples that are slow or broken on a phone.",
          "No mention of what happens after launch.",
        ],
      },
      { type: "h2", text: "What a good proposal includes" },
      {
        type: "p",
        text: "A clear goal for the site, such as more enquiries, online orders or bookings; a list of pages and features; who writes the content; the technical setup (hosting, speed, security, SEO basics, tracking); milestones with what you'll see at each; ownership of every account; and the support plan after launch. If a proposal answers all of that, you can compare quotes fairly.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          WEB,
          { label: "Signs your website needs a redesign", to: "/blog/signs-your-website-needs-a-redesign" },
          { label: "Why your website isn't showing on Google", to: "/blog/why-website-not-showing-on-google" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Should I own my website's domain and hosting?",
        a: "Yes. The domain, hosting, code and content should be registered to your business, so you can move to another provider at any time.",
      },
      {
        q: "Can a web agency guarantee first-page Google rankings?",
        a: "No honest agency can guarantee rankings, because Google decides them. A good agency builds a fast, well-structured site and explains what it will do to improve visibility.",
      },
      {
        q: "Does ZOUM build websites for businesses outside India?",
        a: "Yes. ZOUM designs and builds websites, online stores and landing pages for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── SEO ─────────────
  {
    slug: "on-page-seo-checklist",
    seoTitle: "On-Page SEO Checklist for Every New Page",
    title: "On-Page SEO Checklist: How to Optimise a Page for Google",
    description:
      "A practical on-page SEO checklist for business owners: search intent, titles, descriptions, headings, content, internal links, images and page speed.",
    date: D,
    category: "SEO",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "On-page SEO is everything you control on the page itself that helps Google understand it and helps searchers choose it. You don't need to be technical to get the basics right. Run every new page and blog post through this checklist before you publish.",
      },
      { type: "h2", text: "1. Match one search intent" },
      {
        type: "p",
        text: "Decide what one person searching on Google should find on this page. Search your main phrase and look at the results: if they're all guides, a sales page will struggle; if they're all service pages, a long article may not rank. Give the searcher the type of page they expect.",
      },
      { type: "h2", text: "2. Title and description" },
      {
        type: "ul",
        items: [
          "Title: put the main phrase near the start, keep it under about 60 characters, and make it a reason to click.",
          "Meta description: about 150 characters that say what the page offers and who it's for. Google may rewrite it, but a good one often gets shown.",
          "Every page needs its own title and description: duplicates confuse Google.",
        ],
      },
      { type: "h2", text: "3. Headings and structure" },
      {
        type: "ul",
        items: [
          "One H1 that says what the page is about.",
          "H2s for the main sections, written the way people ask questions.",
          "Short paragraphs, lists and tables where they make the answer easier to scan.",
        ],
      },
      { type: "h2", text: "4. Content that answers the question fully" },
      {
        type: "p",
        text: "Answer the main question early, then cover the follow-up questions a real customer would ask: cost factors, timelines, steps, mistakes, alternatives. Add an FAQ section for the specific questions you hear from customers. Write from your own experience; generic text that could appear on any site rarely ranks for long.",
      },
      { type: "h2", text: "5. Internal links" },
      {
        type: "p",
        text: "Link to the page from related pages and blog posts using descriptive words, such as 'website development services' rather than 'click here'. Internal links show Google which pages matter most and help visitors find the next step.",
      },
      { type: "h2", text: "6. Images, speed and mobile" },
      {
        type: "ul",
        items: [
          "Compress images, use modern formats, and write alt text that describes each image.",
          "Check the page on a phone: text readable, buttons easy to tap, no sideways scrolling.",
          "Test speed with Google PageSpeed Insights and fix the biggest issues first.",
        ],
      },
      { type: "h2", text: "7. After publishing" },
      {
        type: "p",
        text: "Submit the URL in Google Search Console with URL inspection, then check the Performance report after a few weeks. Look for searches where the page appears at positions 8 to 20: improving the page for those exact searches is often the fastest way to reach page one.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          WEB,
          { label: "SEO for small businesses", to: "/blog/seo-for-small-businesses" },
          { label: "Get your business into AI answers", to: "/blog/get-your-business-in-ai-answers" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between on-page and off-page SEO?",
        a: "On-page SEO covers everything on your own pages: content, titles, headings, links and speed. Off-page SEO covers signals from elsewhere, such as links from other websites, reviews and business listings.",
      },
      {
        q: "How long does on-page SEO take to show results?",
        a: "Changes are often picked up within days to weeks after Google recrawls the page, but ranking improvements depend on competition and can take longer.",
      },
      {
        q: "Does ZOUM offer SEO services?",
        a: "Yes. ZOUM offers SEO as part of its website and marketing services, for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── Social media marketing ─────────────
  {
    slug: "social-media-marketing-consultant-vs-agency",
    seoTitle: "Social Media Consultant vs Agency: Which to Hire",
    title: "Social Media Marketing Consultant vs Agency: Which Should You Hire?",
    description:
      "What a social media marketing consultant does, how it differs from an agency or an in-house hire, and how to choose the right option for your business.",
    date: D,
    category: "Marketing",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "When a business decides to take social media seriously, there are three usual options: a consultant who advises and plans, an agency that plans and does the work, or someone hired in-house. Each can work well. The right choice depends on what you need most: direction, execution or both.",
      },
      { type: "h2", text: "What a social media marketing consultant does" },
      {
        type: "ul",
        items: [
          "Reviews your current accounts, content and results.",
          "Defines your audience, goals and the platforms worth your time.",
          "Builds a content strategy, posting plan and guidelines your team can follow.",
          "Advises on paid campaigns and how to measure them.",
          "Trains your team, then reviews progress at agreed intervals.",
        ],
      },
      {
        type: "p",
        text: "A consultant suits businesses that have someone to create and post content but need a clear plan and expert direction.",
      },
      { type: "h2", text: "What a social media agency does" },
      {
        type: "p",
        text: "An agency does the strategy and the work: content creation, design and video, posting, community management, paid campaigns and monthly reporting. It suits businesses without the time or team to run social media themselves, and gives access to several skills, such as design, copywriting and ads, without hiring each one.",
      },
      { type: "h2", text: "In-house hire" },
      {
        type: "p",
        text: "An in-house social media person knows your business deeply and is available every day, which suits businesses that post a lot or need fast reactions. One person rarely covers strategy, design, video and ads equally well, so many in-house teams still use a consultant or agency for parts of the work.",
      },
      { type: "h2", text: "How to choose" },
      {
        type: "ul",
        items: [
          "You have a team but no clear plan: start with a consultant.",
          "You have no time or team for content: an agency is usually the best fit.",
          "Social media is central to your sales and you post daily: consider an in-house hire, supported by an agency or consultant.",
          "Whatever you choose, agree what success means up front: enquiries, sales or bookings, not only likes and followers.",
        ],
      },
      {
        type: "links",
        title: "Related",
        links: [
          { label: "Hire ZOUM as your social media marketing consultant or agency", to: "/services/social-media-marketing" },
          { label: "What does a social media marketing agency do?", to: "/blog/what-does-a-social-media-marketing-agency-do" },
          { label: "Social media marketing for small businesses", to: "/blog/social-media-marketing-for-small-business" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Is a social media consultant cheaper than an agency?",
        a: "Often, because a consultant mainly provides strategy and direction while your team does the work. Compare the total cost, including your own team's time.",
      },
      {
        q: "What should I measure in social media marketing?",
        a: "Measure what affects revenue: enquiries, bookings, sales and cost per lead from paid campaigns. Reach and likes are useful signals but not the goal.",
      },
      {
        q: "Does ZOUM offer social media marketing outside India?",
        a: "Yes. ZOUM manages social media and paid campaigns for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── BPO services ─────────────
  {
    slug: "how-to-choose-a-bpo-partner",
    seoTitle: "How to Choose a BPO Partner: A Checklist",
    title: "How to Choose a BPO Outsourcing Partner: A Checklist for Small Businesses",
    description:
      "How small businesses can choose a BPO partner for customer support, telecalling or back-office work: what to check, what to ask, and how to start with a pilot.",
    date: D,
    category: "Business",
    readMinutes: 6,
    body: [
      {
        type: "p",
        text: "Outsourcing customer support, telecalling or back-office work can give a small business more capacity without hiring and training a full team. The partner you choose decides whether customers notice an improvement or a drop in quality. Use this checklist to compare BPO providers before you commit.",
      },
      { type: "h2", text: "1. Be clear about what you're outsourcing" },
      {
        type: "ul",
        items: [
          "Voice: inbound support calls, outbound telecalling, lead qualification or appointment setting.",
          "Chat and email: written support on your website, WhatsApp, social media or email.",
          "Back office: data entry, order processing, document checks, research and reporting.",
          "Hours and volume: which time zones, how many calls or tickets a day, and the busiest periods.",
        ],
      },
      { type: "h2", text: "2. What to check in a BPO partner" },
      {
        type: "ul",
        items: [
          "Experience with work like yours, and examples of similar processes they run.",
          "How they hire and train agents, including language and communication standards.",
          "Quality checks: call monitoring, scorecards and how mistakes are corrected.",
          "Reporting: which metrics you'll see (such as response time, resolution and quality scores) and how often.",
          "Data security: who can access your customer data, and how access is controlled and removed.",
          "Flexibility: how quickly they can add or reduce agents.",
          "A single point of contact who knows your account.",
        ],
      },
      { type: "h2", text: "3. Questions to ask before signing" },
      {
        type: "ul",
        items: [
          "Can we start with a small pilot before scaling up?",
          "What does onboarding look like, and what do you need from us?",
          "How do you handle escalations and unhappy customers?",
          "What happens if quality drops, and how quickly is it fixed?",
          "What are the notice terms if we want to change or stop?",
        ],
      },
      { type: "h2", text: "4. Start with a pilot" },
      {
        type: "p",
        text: "Begin with one process and a small team for a few weeks. Give the partner your scripts, FAQs and examples of good answers, and agree on the measures that define success. Review real calls and tickets together every week. If the pilot meets your standard, scale up step by step.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          BPO,
          { label: "BPO outsourcing for small businesses", to: "/blog/bpo-outsourcing-for-small-business" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "Is BPO outsourcing worth it for a small business?",
        a: "It often is when the work is repetitive, the volume varies, or you need extended hours without hiring a full team. A short pilot is the best way to find out for your business.",
      },
      {
        q: "What services can a BPO handle?",
        a: "Common services include inbound customer support, outbound telecalling, chat and email support, lead qualification, data entry and other back-office work.",
      },
      {
        q: "Does ZOUM offer BPO services to businesses outside India?",
        a: "Yes. ZOUM provides outsourced telecalling, chat and email support and back-office work for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── Recruitment for companies ─────────────
  {
    slug: "recruitment-agency-vs-in-house-hiring",
    seoTitle: "Recruitment Agency vs In-House Hiring",
    title: "Recruitment Agency vs In-House Hiring: Which Is Better for Your Business?",
    description:
      "When to hire through a recruitment agency and when to recruit in-house: costs, speed, quality, and how to get the best results from a recruitment partner.",
    date: D,
    category: "Hiring",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "Every growing business has to decide how to find new staff: do it in-house, use a recruitment agency, or mix both. There's no single right answer. It depends on how many people you need, how quickly, and whether you have the time and network to find them yourself.",
      },
      { type: "h2", text: "When in-house hiring works best" },
      {
        type: "ul",
        items: [
          "You hire occasionally and have time to screen applications yourself.",
          "You have an HR person or team with access to job portals and a candidate network.",
          "The role needs deep knowledge of your business that is easier to judge internally.",
        ],
      },
      { type: "h2", text: "When a recruitment agency helps" },
      {
        type: "ul",
        items: [
          "You need several people quickly, for example for a new branch, a BPO process or a seasonal peak.",
          "Your team doesn't have time to screen hundreds of applications and run first-round interviews.",
          "You're hiring in a city or field where you don't have a network.",
          "Earlier hires didn't work out, and you want candidates screened more carefully.",
        ],
      },
      { type: "h2", text: "How to get the best results from an agency" },
      {
        type: "ul",
        items: [
          "Share a clear job description: duties, skills, shift, location, salary range and growth path.",
          "Explain what made past hires succeed or fail in the role.",
          "Agree how many candidates you'll see, how they're screened and how quickly you'll give feedback.",
          "Give honest feedback on every candidate, so the shortlist improves quickly.",
          "Agree the fee, payment terms and replacement terms in writing before hiring starts.",
        ],
      },
      { type: "h2", text: "A mix often works best" },
      {
        type: "p",
        text: "Many businesses keep senior and sensitive roles in-house and use an agency for volume roles, new locations or hard-to-fill positions. Whichever route you choose, a clear job description and fast feedback make the biggest difference to how quickly you hire.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          CAREER,
          { label: "How to hire staff fast", to: "/blog/how-to-hire-staff-fast-in-jaipur-and-ahmedabad" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "How does a recruitment agency charge?",
        a: "Agencies usually charge a fee per successful hire, agreed in advance. Ask for the fee, payment terms and replacement terms in writing before hiring starts.",
      },
      {
        q: "Can a recruitment agency hire for several roles at once?",
        a: "Yes. Volume hiring for teams such as BPO processes, sales or operations is one of the most common reasons businesses use an agency.",
      },
      {
        q: "Where does ZOUM recruit candidates?",
        a: "ZOUM recruits candidates for companies from its offices in Jaipur and Ahmedabad.",
      },
    ],
  },

  // ───────────── Corporate training ─────────────
  {
    slug: "corporate-training-needs-analysis",
    seoTitle: "Training Needs Analysis: Plan Corporate Training",
    title: "Training Needs Analysis: How to Find What Your Team Really Needs to Learn",
    description:
      "A simple training needs analysis for businesses: how to find skill gaps, choose the right corporate training, and measure whether it worked.",
    date: D,
    category: "Leadership",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "Corporate training works when it fixes a real problem: missed targets, unhappy customers, slow onboarding or new managers who struggle. It wastes time when teams are sent to generic sessions because 'training is good'. A training needs analysis is a short process to find out what your team actually needs before you spend on it.",
      },
      { type: "h2", text: "Step 1: start from business problems" },
      {
        type: "p",
        text: "List the problems you want to fix, in business terms: customer complaints about call quality, sales follow-ups that don't happen, new hires taking too long to become productive, team leads who can't handle difficult conversations. Training should be aimed at these, not at topics.",
      },
      { type: "h2", text: "Step 2: find the skill gaps behind them" },
      {
        type: "ul",
        items: [
          "Talk to managers: what do the best performers do that others don't?",
          "Ask employees: where do they feel unsure or unsupported?",
          "Look at evidence: call recordings, customer feedback, quality scores and missed targets.",
          "Separate skill gaps from other causes: unclear processes, missing tools or unrealistic targets won't be fixed by training.",
        ],
      },
      { type: "h2", text: "Step 3: choose the right kind of training" },
      {
        type: "ul",
        items: [
          "Communication and soft skills: for customer-facing teams and anyone who presents, negotiates or handles complaints.",
          "Leadership readiness: for new team leads and first-time managers.",
          "Digital and workplace skills: for teams adopting new tools or working with data.",
          "Process training: for onboarding, quality standards and compliance.",
        ],
      },
      { type: "h2", text: "Step 4: measure whether it worked" },
      {
        type: "p",
        text: "Decide before training what should change afterwards, such as fewer escalations, better quality scores, faster onboarding or more follow-ups completed. Check those measures a few weeks after the training, and use short refreshers or coaching where the change hasn't stuck.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          TRAINING,
          { label: "First-time manager tips", to: "/blog/first-time-manager-tips" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "What is a training needs analysis?",
        a: "It is a short review of business problems, skill gaps and evidence to decide which training a team actually needs, before money and time are spent on it.",
      },
      {
        q: "Which corporate training topics are most common?",
        a: "Communication, customer handling, leadership for new managers, workplace digital skills and onboarding are among the most common needs.",
      },
      {
        q: "Does ZOUM provide corporate training?",
        a: "Yes. ZOUM runs corporate training in communication, soft skills, leadership readiness and workplace digital skills for business teams.",
      },
    ],
  },

  // ───────────── Business consultancy ─────────────
  {
    slug: "when-to-hire-a-business-consultant",
    seoTitle: "When to Hire a Business Consultant or Advisor: 8 Signs",
    title: "When Should a Small Business Hire a Business Consultant? 8 Signs",
    description:
      "Eight signs it's time to hire a business consultant or business advisor, what they actually do, and how to get real value from the engagement.",
    date: D,
    updated: "2026-12-05",
    category: "Business",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "Business owners are usually too busy running the business to step back and look at it. A business consultant gives you an outside view, structure and a plan. It's not the answer to every problem, but at certain moments it saves months of trial and error.",
      },
      { type: "h2", text: "8 signs it's time" },
      {
        type: "ul",
        items: [
          "Sales have stopped growing and you're not sure why.",
          "You're working more hours but profit isn't improving.",
          "You're planning to expand: a new branch, product, market or country.",
          "The same problems keep coming back despite quick fixes.",
          "Decisions depend entirely on you, and the business stalls when you're away.",
          "You're about to invest in technology, marketing or hiring and want a clear plan first.",
          "Processes that worked for a small team are breaking as you grow.",
          "You need a business plan or financial projections for investors or a bank.",
        ],
      },
      { type: "h2", text: "What a business consultant actually does" },
      {
        type: "ul",
        items: [
          "Reviews how the business runs today: sales, operations, costs, team and customers.",
          "Finds the few issues that matter most, backed by data rather than opinion.",
          "Builds a practical plan with priorities, owners and timelines.",
          "Helps put the plan into action: new processes, tools, reports or hiring.",
          "Reviews progress and adjusts the plan as results come in.",
        ],
      },
      { type: "h2", text: "How to get real value from a consultant" },
      {
        type: "ul",
        items: [
          "Agree the problem and the expected outcome before work starts.",
          "Share honest numbers: a consultant can only fix what they can see.",
          "Ask for a plan your team can carry out, not just a report.",
          "Choose someone who will help with implementation, not only advice.",
        ],
      },
      {
        type: "links",
        title: "Related",
        links: [
          BUSINESS,
          AI_AUTOMATION,
          { label: "How to become a business consultant", to: "/blog/how-to-become-a-business-consultant" },
          CONTACT,
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a business consultant and a business coach?",
        a: "A consultant analyses the business and builds a plan, often helping implement it. A coach mainly works with the owner on decisions, habits and accountability.",
      },
      {
        q: "When should I hire a business advisor?",
        a: "Hire a business advisor when growth stalls and you can't see why, when you face a big decision such as a new market or a large hire, when costs rise faster than sales, or when you're too busy running the business to plan it.",
      },
      {
        q: "Is a business advisor the same as a business consultant?",
        a: "The terms overlap. An advisor often gives ongoing guidance to the owner over months, while a consultant usually takes on a defined project with a set scope, plan and deliverables.",
      },
      {
        q: "Can a small business afford a business consultant?",
        a: "Many consultants offer focused, short engagements on one problem, which keeps the cost proportional to the business. Agree the scope and fee in writing first.",
      },
      {
        q: "Does ZOUM offer business consultancy outside India?",
        a: "Yes. ZOUM offers business consultancy, alongside technology, marketing and BPO services, for businesses in India and worldwide.",
      },
    ],
  },

  // ───────────── Courses (local) ─────────────
  {
    slug: "hr-course-in-jaipur",
    seoTitle: "HR Course Guide: What You Learn and HR Jobs for Freshers",
    title: "HR Course in Jaipur: What You'll Learn, Who It's For and the Jobs It Leads To",
    description:
      "What an HR course covers, who it suits, the entry-level HR jobs it leads to, and how to choose one. Plus where to join a practical HR course in Jaipur or online.",
    date: D,
    updated: "2026-12-05",
    category: "Courses",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "Human resources is a good starting career for graduates who like working with people, are organised and communicate clearly. Every growing company needs HR support for hiring, onboarding, records and employee questions. A short practical HR course helps you understand the work and prepare for your first HR interview.",
      },
      { type: "h2", text: "What an HR course should cover" },
      {
        type: "ul",
        items: [
          "Recruitment: writing job descriptions, sourcing and screening candidates, scheduling interviews.",
          "Onboarding: joining formalities, documentation and induction.",
          "Employee records and HR policies: attendance, leave and the basics of how policies are applied.",
          "Payroll and compliance basics: what HR teams handle and what they need to know.",
          "Employee relations: handling questions, concerns and communication professionally.",
          "Practical tools: spreadsheets, HR software basics and professional email writing.",
        ],
      },
      { type: "h2", text: "Who an HR course is for" },
      {
        type: "ul",
        items: [
          "Graduates and final-year students who want to start a career in HR.",
          "Freshers who enjoy working with people and want an office-based career.",
          "People already working in admin or operations who want to move into HR.",
        ],
      },
      { type: "h2", text: "Entry-level HR roles" },
      {
        type: "p",
        text: "Common starting roles include HR executive, HR recruiter, talent acquisition executive, HR coordinator and HR trainee. Recruitment roles are often the most common entry point for freshers, because companies hire continuously and the skills can be learned quickly.",
      },
      { type: "h2", text: "How to choose an HR course" },
      {
        type: "ul",
        items: [
          "Look for practical classes, not only theory.",
          "Check whether sessions are recorded, so you can catch up on any you miss.",
          "Check the timings fit around college or work, such as weekend classes.",
          "Ask what job assistance and certificates are included, and be wary of anyone who promises a guaranteed job.",
        ],
      },
      {
        type: "p",
        text: "ZOUM's Step Into HR course runs for one month, with live weekend classes, practical weekday sessions, recordings of every class, study material, job assistance after the course, and a course completion certificate plus a 6-month internship certificate. Fees, dates and enrolment are on the course page.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          { label: "Join the HR course in Jaipur or online", to: "/courses/hr-course" },
          { label: "HR interview questions for freshers", to: "/blog/hr-interview-questions-for-freshers" },
          CAREER,
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get an HR job as a fresher?",
        a: "Yes. Many companies hire freshers as HR recruiters, HR executives or HR trainees, especially for recruitment work. A practical course and good communication skills help in interviews.",
      },
      {
        q: "What if I miss a class in the ZOUM HR course?",
        a: "Every live session is recorded, so you can catch up on any class you miss.",
      },
      {
        q: "Does the HR course guarantee a job?",
        a: "No course can honestly guarantee a job. ZOUM provides job assistance after the course, including interview preparation and opportunities to apply.",
      },
    ],
  },

  // ───────────── Placement (local) ─────────────
  {
    slug: "how-placement-assistance-works",
    seoTitle: "How Placement Assistance Works (and Red Flags)",
    title: "How Placement Assistance Works, and How to Spot a Fake Job Agency",
    description:
      "What genuine placement assistance includes, how the process works for freshers and experienced candidates, and the warning signs of fake job agencies.",
    date: D,
    category: "Careers",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "A good placement consultancy can save you weeks of applying and waiting. A fake one can cost you money and time. Knowing what genuine placement assistance looks like helps you choose the right agency in Jaipur, Ahmedabad or anywhere else.",
      },
      { type: "h2", text: "What genuine placement assistance includes" },
      {
        type: "ul",
        items: [
          "Understanding your profile: education, experience, skills, preferred role, shift and location.",
          "Resume help, so your CV is clear and matches the roles you apply for.",
          "Matching you to real openings with companies that are hiring.",
          "Interview preparation: common questions, communication and what each company looks for.",
          "Scheduling interviews and sharing feedback afterwards.",
          "Support until you join, and help with the next opportunity if one doesn't work out.",
        ],
      },
      { type: "h2", text: "How the process usually works" },
      {
        type: "ul",
        items: [
          "Register and share your resume.",
          "A short call or meeting to understand what you're looking for.",
          "Shortlisting for roles that fit your profile.",
          "Interview preparation, then interviews with the company.",
          "Offer, documentation and joining.",
        ],
      },
      { type: "h2", text: "Red flags of a fake job agency" },
      {
        type: "ul",
        items: [
          "A 'guaranteed job' promise in exchange for a large upfront fee.",
          "An offer letter without any interview with the company.",
          "Pressure to pay immediately, or payment requested to a personal account.",
          "No office address, no company details, or a company name you can't verify online.",
          "Job offers that arrive only by WhatsApp from unknown numbers, with salaries far above normal for the role.",
        ],
      },
      { type: "h2", text: "How to check an agency" },
      {
        type: "p",
        text: "Visit the office if you can, look up the agency's website and Google reviews, ask which companies they recruit for, and get any fee and its terms in writing. A genuine agency is happy to answer these questions.",
      },
      {
        type: "p",
        text: "ZOUM provides placement assistance for freshers and experienced candidates from its offices in Jaipur and Ahmedabad, with resume help, interview preparation and interviews with hiring companies.",
      },
      {
        type: "links",
        title: "Related",
        links: [
          CAREER,
          { label: "Placement consultancy in Jaipur", to: "/blog/placement-consultancy-in-jaipur" },
          { label: "Placement consultancy in Ahmedabad", to: "/blog/placement-consultancy-in-ahmedabad" },
          { label: "How to clear a call centre interview", to: "/blog/how-to-clear-a-call-centre-interview" },
        ],
      },
    ],
    faqs: [
      {
        q: "Is placement assistance the same as a guaranteed job?",
        a: "No. Placement assistance means help with your resume, interview preparation and interviews with hiring companies. The company makes the final hiring decision.",
      },
      {
        q: "Should I pay a fee for a job?",
        a: "Be careful with any agency that demands a large upfront fee for a guaranteed job. If a fee applies, get it and its terms in writing, and verify the agency first.",
      },
      {
        q: "Where does ZOUM offer placement assistance?",
        a: "ZOUM offers placement assistance from its offices in Jaipur and Ahmedabad, for freshers and experienced candidates.",
      },
    ],
  },
];

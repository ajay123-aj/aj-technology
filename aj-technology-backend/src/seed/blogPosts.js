/**
 * Starter blog posts for the AJ Web blog: 10 product posts (2 per product) + 4 service posts.
 * Facts mirror aj-technology-web/src/lib/products.ts and SERVICES in src/lib/site.ts —
 * update both together if a product's features or prices change.
 * Seeded by src/seed/seedBlogs.js (npm run seed:blogs).
 */

const AUTHOR = "Aj Technology Team";

/** Publish dates are spread backwards from this day so the blog has a natural timeline. */
const daysAgo = (n) => {
  const d = new Date();
  d.setUTCHours(5, 30, 0, 0);
  d.setUTCDate(d.getUTCDate() - n);
  return d;
};

const BLOG_POSTS = [
  // ---------------------------------------------------------------- Aj Pilot
  {
    title: "Deploy from GitHub to Your Own Ubuntu Server — Without Manual SSH Sessions",
    slug: "deploy-from-github-to-ubuntu-server",
    category: "DevOps",
    tags: ["Aj Pilot", "Deployment", "GitHub", "Ubuntu"],
    excerpt:
      "Every push should ship itself. Here is how Aj Pilot turns a plain Ubuntu server into a push-to-deploy platform for Next.js, NestJS, React, Vue and more.",
    seoTitle: "Deploy from GitHub to an Ubuntu Server Automatically | Aj Pilot",
    seoDescription:
      "Set up push-to-deploy on your own Ubuntu server. Aj Pilot auto-detects your framework, deploys on every push and adds a domain with free SSL.",
    publishedAt: daysAgo(2),
    content: `If you run apps on your own server, you probably know the routine: SSH in, pull the latest code, install packages, build, restart the process and hope nothing breaks. It works — until you do it ten times a day across several projects.

**Aj Pilot** replaces that routine with a push-to-deploy workflow on infrastructure you already own.

## How it works

1. **Connect your server.** Aj Pilot talks to your Ubuntu machine over SSH. There is no agent to install, so nothing extra runs on your server.
2. **Connect your repository.** Link GitHub or GitLab and choose the branch you want to deploy.
3. **Let it detect your framework.** Next.js, NestJS, Nuxt, Angular, React, Vue, Vite, Node.js and static sites are recognised and built automatically.
4. **Push your code.** Every push or merge to that branch triggers a fresh deployment.

## Put it on a domain

Point your domain at the server and Aj Pilot configures **Nginx with free Let's Encrypt SSL**. If you would rather keep an app private, publish it through a **Cloudflare Zero Trust tunnel** instead.

## Keep secrets secret

Environment variables live in named environments and every secret is encrypted with **AES-256**. You can also manage server users and SSH keys from the same panel.

## Who it is for

Agencies juggling client projects, startups that want a Vercel-style workflow without leaving their own servers, freelancers and in-house IT teams all use the same flow: connect, push, ship.

## Try it free

The Free plan covers one server, one app and one domain for 30 days — enough to run the whole deploy flow end to end. When your team grows, Starter (₹499/month) and Unlimited (₹999/month) add more servers, apps, team members and CI runners.

[Learn more about Aj Pilot →](/products/aj-pilot)`,
  },
  {
    title: "Agentless Server Management: Why Aj Pilot Connects Over SSH",
    slug: "agentless-server-management-aj-pilot",
    category: "DevOps",
    tags: ["Aj Pilot", "Security", "Docker", "Databases"],
    excerpt:
      "Most server panels ask you to install their software on every machine. Aj Pilot doesn't. Here is why an agentless design matters — and what you still get.",
    seoTitle: "Agentless Server Control Panel for Ubuntu | Aj Pilot",
    seoDescription:
      "Aj Pilot manages Ubuntu servers over SSH with zero agents: one-click Docker databases, encrypted environments, live monitoring and audit logs.",
    publishedAt: daysAgo(9),
    content: `Many server control panels work by installing a background agent on each machine. That agent needs updates, consumes resources and becomes one more thing that can fail or be attacked.

**Aj Pilot takes a different approach: zero agents.** It connects to your Ubuntu servers over standard SSH and does its work from there.

## Why agentless is better for most teams

- **Nothing extra to maintain.** No daemon to upgrade, monitor or restart.
- **A smaller attack surface.** Your server only runs what your apps need.
- **Easy to start — and easy to leave.** Add a server in minutes. Your apps keep running as normal Ubuntu services if you ever stop using the panel.

## What you still get from one panel

### One-click Docker services and databases
Spin up **MySQL, PostgreSQL, MongoDB, Redis or Elasticsearch** in a click, and manage every connection in one place.

### Encrypted environments
Keep production, staging and preview configuration in named environments. Every secret is protected with **AES-256 encryption**.

### Live monitoring and CI runners
Watch server health live and run CI runners for your builds.

### Roles and a full audit trail
Invite your team as **admin, editor or viewer**, and keep a complete activity log of who changed what and when.

## The result

You keep full ownership of your servers and your costs, and your team gets a clean, modern workflow on top: auto-deploys from GitHub or GitLab, domains with free SSL, and databases on demand.

[See Aj Pilot plans and features →](/products/aj-pilot)`,
  },

  // ----------------------------------------------------------- Aj Smart Biz
  {
    title: "How to Get Your Business Online in One Working Day",
    slug: "get-your-business-online-in-one-day",
    category: "Websites",
    tags: ["Aj Smart Biz", "Small Business", "Website"],
    excerpt:
      "No agency back-and-forth, no weeks of waiting. With Aj Smart Biz, you share your details today and your website is live on your own domain tomorrow.",
    seoTitle: "Business Website Live in One Day | Aj Smart Biz",
    seoDescription:
      "Get a professional website for your shop, salon, clinic or restaurant on your own domain in one working day with Aj Smart Biz.",
    publishedAt: daysAgo(4),
    content: `Customers search before they visit. If your shop, salon, clinic or coaching class does not show up with a proper website, you are invisible to many of them.

The usual way to fix that — hiring a developer, waiting weeks, then paying separately for hosting and changes — puts many small businesses off. **Aj Smart Biz** is built to remove every one of those steps.

## Day 1: share your details

Tell the team about your business: your services, timings, address, photos and contact numbers.

## Day 2: your website is live

Your site goes live **on your own domain** within one working day. It comes with the pages customers actually look for:

- **Services** — what you offer, clearly listed
- **About** — your story and why people should choose you
- **Contact** — with a map and an enquiry form
- **"Your numbers"** — a stats section that builds trust
- **A shareable link** — perfect for WhatsApp status and social media

## WhatsApp, built in

Customers can tap a **WhatsApp chat button** to message you directly, and you get team support on WhatsApp too.

## You never touch the technical side

Domain and DNS, hosting and uptime, SSL and security, and daily backups are all handled for you. Want to change a price, a photo or this week's offer? Just ask — **edits are unlimited** on every plan.

## Built for real businesses

Aj Smart Biz works for retail shops, salons, clinics, restaurants, gyms, coaching classes, real estate and 14+ other kinds of business.

Plans start at **₹499/month** with no setup fee, no contract and no notice period.

[Get your website with Aj Smart Biz →](/products/aj-smart-biz)`,
  },
  {
    title: "What's Really Included in a ₹499/Month Business Website?",
    slug: "whats-included-499-business-website",
    category: "Websites",
    tags: ["Aj Smart Biz", "Pricing", "Small Business"],
    excerpt:
      "Cheap websites often hide costs in hosting, renewals and every small change. Here is exactly what an Aj Smart Biz plan covers — and how it grows with you.",
    seoTitle: "₹499/Month Business Website: What's Included | Aj Smart Biz",
    seoDescription:
      "Hosting, SSL, daily backups, unlimited edits and WhatsApp support in one monthly recharge. Compare Aj Smart Biz plans from ₹499 to ₹3,999.",
    publishedAt: daysAgo(16),
    content: `A website's sticker price is rarely its real cost. Hosting renewals, SSL certificates, broken backups and paying a developer for every tiny change add up quickly.

**Aj Smart Biz** bundles all of it into one monthly recharge. Here is what that covers.

## Included in every plan

- **Domain and DNS handling** — set up and managed for you
- **Hosting and uptime** — your site stays online
- **SSL and security** — the padlock in the browser, handled
- **Daily backups** — nothing gets lost
- **Unlimited edits on request** — new prices, photos or offers, done for you
- **Team support on WhatsApp** — Monday to Saturday, 10am–8pm IST

And there is **no setup fee, no contract and no notice period**.

## Choosing a plan

| Plan | Price | Best for |
| --- | --- | --- |
| Starter | ₹499/month | A single shop or practice — 1 branch, 1 admin login, 1 GB storage |
| Growth | ₹999/month | Growing teams — 2 branches, 3 admin logins, 4 GB storage |
| Business | ₹1,999/month | Selling online — 5 branches, online bookings and orders, product catalogue, customer accounts |
| Enterprise | ₹3,999/month | Multi-location operations — 25 branches, warehouse and stock, staff roles, a named account manager |

## Grow without rebuilding

As your business grows you can switch on **bookings, a product catalogue, online orders, customer accounts, multi-branch and stock management** — 17 features in total — without starting a new website from scratch.

## The bottom line

For one predictable monthly amount, you get a professional website and a team that looks after it. You run your business; the website keeps up.

[Compare Aj Smart Biz plans →](/products/aj-smart-biz)`,
  },

  // ---------------------------------------------------------- Aj Farm Pilot
  {
    title: "Control Your Borewell Pump From Your Phone: A Guide to Aj Farm Pilot",
    slug: "control-borewell-pump-from-phone",
    category: "IoT & AgriTech",
    tags: ["Aj Farm Pilot", "IoT", "Irrigation", "Agriculture"],
    excerpt:
      "Stop driving to the farm just to switch a motor on or off. Aj Farm Pilot lets you run pumps manually, on a schedule or by tank level — from your phone.",
    seoTitle: "Mobile Pump Controller for Borewell Motors | Aj Farm Pilot",
    seoDescription:
      "Switch borewell motors and water pumps from your phone, run irrigation on schedules or by tank level, and watch live water levels with Aj Farm Pilot.",
    publishedAt: daysAgo(6),
    content: `For many farmers, irrigation still means a trip to the field: switch the motor on, wait, come back, switch it off. Miss the timing and you either waste water and electricity or leave crops thirsty.

**Aj Farm Pilot** puts that control in your pocket.

## What you get

Aj Farm Pilot pairs a **smart controller board** installed at your farm with a **mobile and web app**. The board has 8 relay outputs — **4 for water pumps and 4 for lights**.

## Three ways to run your pumps

1. **Manual** — tap to switch a pump on or off from anywhere.
2. **Scheduled** — set timetables, with up to 6 rules per output.
3. **Automatic by tank level** — the pump fills the tank and stops on its own.

Borewell motors are supported too, connected **through a starter**.

## See what is happening

- **Live tank level** — in percentage and litres, at any moment
- **Soil moisture** — water only when the field actually needs it
- **Mains power and battery** — know your power status at a glance

## Built for Indian farms

Aj Farm Pilot is designed for drip irrigation, orchards, borewells and tanks, greenhouses and areas with frequent power cuts. One account can manage **any number of farms**.

## Getting a kit

Every farm is different. Tell the team how many lights and pumps you have and your tank size, and you will receive a quote for the **M1 kit**. If you prefer to build it yourself, there is also a DIY route with low-cost parts and a wiring guide.

[Explore Aj Farm Pilot →](/products/aj-farm-pilot)`,
  },
  {
    title: "Farm Automation That Keeps Working Without Internet — or Power",
    slug: "farm-automation-without-internet",
    category: "IoT & AgriTech",
    tags: ["Aj Farm Pilot", "IoT", "Power Cuts", "Offline"],
    excerpt:
      "Rural networks drop and power cuts are routine. Aj Farm Pilot runs schedules and pump guards on the board itself, so your farm keeps working anyway.",
    seoTitle: "Offline Farm Automation & Power-Cut Alerts | Aj Farm Pilot",
    seoDescription:
      "Aj Farm Pilot keeps irrigation schedules and pump protection running without internet, and alerts you the moment mains power drops.",
    publishedAt: daysAgo(20),
    content: `Many "smart" farm gadgets have a hidden weakness: they stop being smart the moment the internet goes down. In rural areas, that can happen every day.

**Aj Farm Pilot was designed around that reality.**

## The brain lives on the farm

Schedules and **pump guards** are stored and executed on the **controller board at the farm** — not in the cloud. If the mobile network drops, your irrigation timetable carries on exactly as planned, and your pumps stay protected.

When the connection returns, the app catches up and you see the latest status again.

## Know the moment power drops

Power cuts are a fact of life on many farms. Aj Farm Pilot monitors **mains power** and sends a **power-cut alert** as soon as supply drops, so you are never guessing whether your pumps actually ran.

It also tracks **battery health** and saves power automatically to keep the controller alive longer.

## Water smarter, not more

With **soil-moisture irrigation**, pumps run only when the soil needs water. Combined with **live tank levels**, that means less wasted water, less wasted electricity and healthier crops.

## Lights on a timetable

The 4 light outputs follow their own schedules — up to 6 rules per output — useful for security lighting, sheds and greenhouses.

## Reliable by design

Offline schedules, on-board pump protection and instant power alerts make Aj Farm Pilot dependable where farms really are — not just where the signal is strong.

[See how Aj Farm Pilot works →](/products/aj-farm-pilot)`,
  },

  // --------------------------------------------------------- AJ Email Editor
  {
    title: "Design Responsive Email Templates Without Writing HTML",
    slug: "design-responsive-email-templates-without-html",
    category: "Marketing",
    tags: ["AJ Email Editor", "Email Marketing", "No-code"],
    excerpt:
      "Email HTML is notoriously painful. AJ Email Editor lets you build polished, mobile-friendly templates by dragging blocks into place — in minutes.",
    seoTitle: "Drag-and-Drop Responsive Email Template Builder | AJ Email Editor",
    seoDescription:
      "Build professional, responsive email templates with drag-and-drop blocks, brand styling and live preview. No HTML required.",
    publishedAt: daysAgo(11),
    content: `Anyone who has hand-coded an email knows the pain: nested tables, inline styles and layouts that look perfect on a laptop and broken on a phone.

**AJ Email Editor** removes that work entirely.

## Build visually with blocks

Start from a blank canvas and **drag ready-made blocks** into place — text, images, buttons and columns. Rearrange them until the layout feels right. No code, no tables, no guesswork.

## Responsive by design

Templates adapt automatically to **phones and desktops**, so every reader gets a clean layout — whichever screen they open your email on.

## Make it unmistakably yours

Apply your **brand colours, fonts and logo** once, and every email you design looks consistent with your website and your business.

## See it before you send it

The **live preview** shows exactly what your audience will see while you design, so there are no surprises after you hit send.

## Save once, reuse forever

Store finished designs as **reusable templates** for newsletters, promotional offers and transactional emails. Next time, you only change the content.

## Who uses it

Marketers launching campaigns, founders sending updates, agencies producing client emails and support teams writing customer notifications — anyone who wants professional email without waiting on a developer.

From idea to finished template in **minutes**.

[Open AJ Email Editor →](/products/aj-email-editor)`,
  },
  {
    title: "5 Reusable Email Templates Every Small Business Should Have",
    slug: "reusable-email-templates-for-small-business",
    category: "Marketing",
    tags: ["AJ Email Editor", "Email Marketing", "Templates", "Small Business"],
    excerpt:
      "Stop designing every email from scratch. Build these five templates once in AJ Email Editor and reuse them for months.",
    seoTitle: "5 Email Templates Every Small Business Needs | AJ Email Editor",
    seoDescription:
      "Welcome, newsletter, offer, order confirmation and reminder — the five reusable email templates every small business should build once and reuse.",
    publishedAt: daysAgo(27),
    content: `Most businesses send the same few kinds of email again and again. Designing each one from scratch wastes time and leads to an inconsistent brand. The fix is simple: **build a small template library once** and reuse it.

Here are the five templates worth creating first in **AJ Email Editor**.

## 1. Welcome email

Sent when someone signs up or becomes a customer.
**Include:** a warm headline, who you are in two lines, what they can expect from you, and one clear button — for example, "Explore our products".

## 2. Newsletter

Your regular update.
**Include:** a header with your logo, two or three short stories in columns or stacked blocks, images, and a "Read more" button for each.

## 3. Promotional offer

For sales, festive campaigns and launches.
**Include:** one bold image, the offer in large text, the deadline, and a single high-contrast call-to-action button. Keep everything else minimal.

## 4. Order or booking confirmation

A transactional email customers actually read.
**Include:** what was ordered or booked, the date and time, the total, and how to contact you. Clarity matters more than decoration here.

## 5. Reminder

For appointments, renewals or abandoned carts.
**Include:** a short friendly line, the key detail (date, item or expiry), and one button to act now.

## Tips for all five

- Apply your **brand colours, fonts and logo** so every email looks like it came from the same business.
- Use the **live preview** to check both mobile and desktop layouts.
- Keep one primary button per email.

Build these once, save them as **reusable templates**, and future emails take minutes instead of hours.

[Start building in AJ Email Editor →](/products/aj-email-editor)`,
  },

  // ------------------------------------------------------ Customer Nurturing
  {
    title: "Coming Soon: Customer Nurturing — SMS, WhatsApp and Notifications in One Place",
    slug: "customer-nurturing-coming-soon",
    category: "Customer Engagement",
    tags: ["Customer Nurturing", "WhatsApp", "SMS", "AI", "Product Update"],
    excerpt:
      "Our next product brings SMS, WhatsApp, push and in-app notifications together with AI-powered customer journeys. Here is what to expect.",
    seoTitle: "Customer Nurturing: AI SMS & WhatsApp Automation — Coming Soon",
    seoDescription:
      "Customer Nurturing by Aj Technology unifies SMS, WhatsApp, push and in-app notifications with AI-powered automated journeys. Request an early demo.",
    publishedAt: daysAgo(1),
    content: `Today most businesses talk to customers through a patchwork of tools: one for SMS, another for WhatsApp, something else for app notifications — and spreadsheets to tie it all together.

We are building **Customer Nurturing** to replace that patchwork with a single platform.

## Every channel in one place

- **SMS** — timely updates, reminders and offers
- **WhatsApp** — reach customers on the app they open most
- **Push and in-app notifications** — re-engage users right inside your product
- **Bulk messaging** — reach your entire audience at once, reliably

## Journeys that run themselves

The heart of Customer Nurturing is **automated customer journey flows**. Design a journey once — from first touch to repeat purchase — and let it run. Every customer gets the right message on the right channel at the right time.

## AI built in

AI is integrated into every flow to help you nurture customers more effectively, without adding manual work for your team.

## Fits your existing stack

Customer Nurturing is designed for **easy integration** with the tools you already use, with minimal effort from your developers.

## Who it is for

D2C and e-commerce brands, service businesses, SaaS teams, and sales and support teams who want to stay close to their customers without juggling multiple tools.

## Get early access

Customer Nurturing is **launching soon**. Contact us for a demo and early-access timing.

[Visit the Customer Nurturing page →](/products/customer-nurturing)`,
  },
  {
    title: "What Is an Automated Customer Journey? A Practical Guide",
    slug: "what-is-an-automated-customer-journey",
    category: "Customer Engagement",
    tags: ["Customer Nurturing", "Marketing Automation", "Customer Journey"],
    excerpt:
      "Automated journeys send the right message at the right moment without manual follow-ups. Here is how they work, with simple examples you can use.",
    seoTitle: "Automated Customer Journeys Explained | Customer Nurturing",
    seoDescription:
      "Learn what an automated customer journey is, how triggers, waits and channels work together, and practical examples for SMS and WhatsApp.",
    publishedAt: daysAgo(23),
    content: `Every customer goes through stages: they discover you, try you, buy, and — ideally — come back. An **automated customer journey** is a set of messages that follows each person through those stages on its own, without your team sending every follow-up by hand.

## The building blocks

Every journey is made of three simple parts:

1. **Trigger** — the event that starts the journey, such as a sign-up, a first order or an abandoned cart.
2. **Wait** — a pause before the next step, like "two days later".
3. **Message** — what you send and on which channel: SMS, WhatsApp, push or in-app.

Add **conditions** ("did they buy?") and the journey can branch, so customers who already acted are not chased unnecessarily.

## Three journeys every business can use

### Welcome journey
Sign-up → instant WhatsApp welcome → day 3: in-app tips → day 7: SMS with a first-order offer.

### Abandoned-cart journey
Cart left behind → 1 hour later: push notification → next day: WhatsApp reminder → stop as soon as they complete the order.

### Win-back journey
No purchase in 60 days → "We miss you" message → a week later: a personalised offer.

## Why automate

- **Consistency** — no customer slips through the cracks.
- **Timing** — messages arrive when they are most relevant.
- **Scale** — the same journey works for ten customers or ten thousand.
- **Focus** — your team spends time on conversations, not copy-pasting reminders.

## Where Customer Nurturing fits

Our upcoming **Customer Nurturing** platform is built for exactly this: SMS, WhatsApp, push and in-app notifications in one place, **automated journey flows**, bulk messaging and AI integration. It is launching soon.

[Request an early demo →](/products/customer-nurturing)`,
  },

  // ---------------------------------------------------------------- Services
  {
    title: "When Should Your Business Build Custom Software?",
    slug: "when-to-build-custom-saas-software",
    category: "Services",
    tags: ["Custom SaaS", "Web Apps", "Dashboards", "Services"],
    excerpt:
      "Off-the-shelf tools are a great start — until your team is working around them. Here are the signs it is time for custom web apps, portals or dashboards.",
    seoTitle: "When to Build Custom SaaS Software | Aj Technology",
    seoDescription:
      "Signs your business has outgrown off-the-shelf tools, and how Aj Technology builds custom web apps, portals and dashboards that fit your workflows.",
    publishedAt: daysAgo(13),
    content: `Ready-made software is the right choice for most businesses at the start: it is fast to adopt and cheap to try. But as you grow, the tools that once helped can start to slow you down.

## Signs you have outgrown off-the-shelf tools

- **Spreadsheets are holding everything together.** Data is copied between apps by hand every day.
- **Your team works around the software**, not with it, because it does not match how you actually operate.
- **You pay for five tools** that each solve a fifth of the problem.
- **Customers or partners need their own view** — order status, documents, reports — and you are emailing it to them manually.
- **Reporting takes days** because the numbers live in different systems.

If several of these sound familiar, custom software is worth considering.

## What custom SaaS development looks like

At Aj Technology we build **web apps, portals and dashboards** tailored to your workflows and built to scale:

- **Web apps** that automate your core processes end to end
- **Portals** that give customers, vendors or staff secure self-service access
- **Dashboards** that bring your numbers together in real time

## How we approach it

1. **Understand the workflow** — we start with how your team works today and where time is lost.
2. **Ship a focused first version** — solve the most painful problem first, then grow.
3. **Build to scale** — the same foundations power our own products, from server deployment to farm automation.

## Not sure yet?

Tell us what you are trying to fix. We will tell you honestly whether an existing product, one of ours, or a custom build is the right fit.

[Talk to us about your project →](/contact?subject=Custom%20SaaS%20development)`,
  },
  {
    title: "5 Repetitive Business Tasks You Can Automate With AI Today",
    slug: "automate-repetitive-tasks-with-ai",
    category: "Services",
    tags: ["AI", "Workflow Automation", "Integrations", "Services"],
    excerpt:
      "AI is most valuable on the boring work. Here are five everyday tasks that AI assistants and workflow automation can take off your team's plate.",
    seoTitle: "Automate Repetitive Business Tasks With AI | Aj Technology",
    seoDescription:
      "Five everyday business tasks you can automate with AI assistants, smart integrations and workflows — and how Aj Technology helps you set them up.",
    publishedAt: daysAgo(18),
    content: `The biggest wins from AI rarely come from flashy demos. They come from quietly removing the repetitive work that eats your team's day.

Here are five tasks most businesses can automate right now.

## 1. Answering common customer questions

Opening hours, pricing, order status, "do you deliver to…?" An **AI assistant** trained on your own information can answer these instantly, at any hour, and hand complex cases to a person.

## 2. Capturing and routing leads

Website forms, WhatsApp messages and emails can flow automatically into one place, be tagged by intent, and land with the right salesperson — with no copy-pasting.

## 3. Summarising documents and conversations

Long email threads, meeting notes and support tickets can be summarised into a few clear lines, so decisions happen faster.

## 4. Data entry between systems

When the same information is typed into your CRM, accounting software and spreadsheets, **smart integrations** can move it automatically and accurately.

## 5. Follow-ups and reminders

Payment reminders, appointment confirmations and "how was your experience?" messages can be triggered automatically by **workflows** at the right moment.

## Where to start

Pick the task your team complains about most — the one that is frequent, rule-based and boring. That is usually the best first automation: quick to build and immediately noticeable.

## How we help

Our **AI and workflow automation** service designs AI assistants, smart integrations and workflows around the tools you already use. We start small, measure the time saved, then expand.

[Tell us which task to automate first →](/contact?subject=AI%20%26%20workflow%20automation)`,
  },
  {
    title: "A Practical DevOps Checklist for Growing Teams: CI/CD, Docker and Monitoring",
    slug: "devops-checklist-ci-cd-docker-monitoring",
    category: "Services",
    tags: ["Cloud", "DevOps", "CI/CD", "Docker", "Services"],
    excerpt:
      "Manual deployments and surprise outages don't scale. Use this checklist to bring CI/CD, containers and monitoring into a growing engineering team.",
    seoTitle: "DevOps Checklist: CI/CD, Docker & Monitoring | Aj Technology",
    seoDescription:
      "A practical DevOps checklist for growing teams covering CI/CD, Docker, secrets, monitoring and backups — plus how Aj Technology's Cloud & DevOps service helps.",
    publishedAt: daysAgo(25),
    content: `In the early days, one developer deploying by hand is fine. As the team and the number of apps grow, manual steps turn into late-night incidents. A little DevOps discipline prevents most of them.

Use this checklist to see where you stand.

## 1. Automated deployments (CI/CD)

- [ ] Every merge to the main branch builds and deploys automatically
- [ ] Builds run tests before anything reaches production
- [ ] You can roll back to the previous version quickly

## 2. Consistent environments with Docker

- [ ] Apps run in containers so "works on my machine" means "works in production"
- [ ] Databases and supporting services (Redis, search) are defined, not hand-installed

## 3. Secrets handled properly

- [ ] No passwords or API keys committed to Git
- [ ] Secrets are encrypted and separated per environment (production, staging)

## 4. Domains and security

- [ ] Every public app is served over HTTPS
- [ ] Server access uses SSH keys and named users, not shared passwords

## 5. Monitoring and visibility

- [ ] You see server health (CPU, memory, disk) live
- [ ] You get alerted before customers notice a problem
- [ ] There is an audit trail of who deployed or changed what

## 6. Backups you have actually tested

- [ ] Databases are backed up automatically
- [ ] You have restored from a backup at least once

## How did you score?

If you ticked fewer than half, you are not alone — and you do not need a large platform team to fix it.

Our **Cloud and DevOps** service sets up secure, scalable infrastructure with **automated deployments, Docker and monitoring**. For teams that want to run it themselves, our product **[Aj Pilot](/products/aj-pilot)** covers much of this checklist out of the box: auto-deploys from GitHub or GitLab, one-click Docker databases, AES-256 encrypted environments, free SSL and live monitoring.

[Get help with your infrastructure →](/contact?subject=Cloud%20%26%20DevOps)`,
  },
  {
    title: "From Sensor to Dashboard: How We Build IoT Solutions",
    slug: "how-we-build-iot-solutions",
    category: "Services",
    tags: ["IoT", "ESP32", "Sensors", "Mobile Apps", "Services"],
    excerpt:
      "A working IoT product is more than a circuit board. Here is how we take an idea from sensors and controllers to a reliable mobile app and live dashboard.",
    seoTitle: "Custom IoT Solutions: Sensors, ESP32 & Mobile Apps | Aj Technology",
    seoDescription:
      "How Aj Technology builds connected IoT products end to end — ESP32 controllers, sensors, mobile apps and live dashboards, designed for real-world conditions.",
    publishedAt: daysAgo(30),
    content: `Connecting a sensor to the internet is easy in a demo. Making it work reliably in a dusty field, through power cuts and patchy networks, for years — that is the real job.

Here is how we approach **IoT solutions** at Aj Technology.

## 1. Start with the problem, not the hardware

What needs to be measured or controlled, how often, and what should happen when something goes wrong? A water pump, a cold-storage room and a factory machine each need very different answers.

## 2. Choose the right hardware

We commonly build on **ESP32** microcontrollers for their Wi-Fi connectivity, low cost and flexibility, paired with the right **sensors** — level, moisture, temperature, current — and relays to control equipment safely.

## 3. Put the critical logic on the device

If a schedule or a safety rule only lives in the cloud, it fails when the network does. We keep **essential automation running on the controller itself**, and use the cloud for monitoring, history and remote control.

## 4. Build the app people will actually use

A clear **mobile app** and web **dashboard** turn raw readings into decisions: live status, simple on/off controls, schedules and alerts that arrive the moment something needs attention.

## 5. Design for real-world conditions

Power cuts, battery backup, weak signals and harsh environments are planned for from day one — not discovered after installation.

## Proof in our own product

These principles power **[Aj Farm Pilot](/products/aj-farm-pilot)**, our smart farm controller: 8 relay outputs for pumps and lights, live tank level and soil-moisture readings, power-cut alerts, and schedules that keep running without internet.

## Have an idea?

Whether it is monitoring equipment, automating a process or building a connected product of your own, we can take it from **sensors and controllers to apps and live dashboards**.

[Discuss your IoT project →](/contact?subject=IoT%20solutions)`,
  },
];

/**
 * Starter banners: src/seed/banners/<slug>.png, 1600×900 (generated by src/seed/generateBanners.js).
 * seedBlogs.js copies each into uploads/blog-banners/ — the same folder admin uploads use — so the
 * stored URL is a normal uploaded-banner path, relative to the API base.
 */
for (const post of BLOG_POSTS) {
  post.coverImageUrl = `/uploads/blog-banners/${post.slug}.png`;
}

module.exports = { BLOG_POSTS, AUTHOR };

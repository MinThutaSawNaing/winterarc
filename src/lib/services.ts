import type { Locale } from '@/lib/i18n'

export type Service = {
  slug: string
  href: string
  title: string
  description: string
  introduction: string
  bestFor: string
  scope: { title: string; description: string }[]
  deliverables: string[]
  preparation: string[]
  process: { title: string; description: string }[]
  scopeNote: string
  faqs: { question: string; answer: string }[]
}

// English source data shared by the service routes, homepage cards, and sitemap.
export const services: Service[] = [
  {
    slug: 'web-development',
    href: '/services/web-development',
    title: 'Web Development',
    description:
      'Responsive websites, customer portals, and web applications for Myanmar businesses, with clear content, practical integrations, and maintainable code.',
    introduction:
      'Turn a business idea or an outdated website into a useful digital experience. We plan the content, user journeys, and technical foundations together, so the site supports the people visiting it and the team maintaining it.',
    bestFor:
      'Businesses introducing their services online, refreshing an existing website, or building a customer portal or browser-based product.',
    scope: [
      {
        title: 'Business and service websites',
        description:
          'Page structure, responsive layouts, clear service information, and enquiry journeys shaped around your audience and content.',
      },
      {
        title: 'Portals and web applications',
        description:
          'Account-based experiences, dashboards, forms, and administrative tools with roles and workflows defined during discovery.',
      },
      {
        title: 'Content and integrations',
        description:
          'Content editing options and connections to existing APIs or business tools, after reviewing access, data formats, and provider limitations.',
      },
      {
        title: 'Launch foundations',
        description:
          'Semantic page structure, page metadata, keyboard interaction checks, responsive testing, and deployment configuration for the agreed hosting setup.',
      },
    ],
    deliverables: [
      'An agreed sitemap, priority user journeys, and page or feature requirements.',
      'Responsive interface designs and implementation for the approved scope.',
      'Source code and configuration guidance for the agreed deployment environment.',
      'A handover covering content updates, known limitations, and follow-up priorities.',
    ],
    preparation: [
      'Your audience, main business goals, and the actions visitors should take.',
      'A page list, draft copy, brand assets, and any language requirements.',
      'Links to the current site and examples of useful layouts or features.',
      'Details of your domain, hosting, content tools, and required integrations. Share access securely after scope is agreed.',
    ],
    process: [
      {
        title: 'Map the experience',
        description:
          'Review your goals and content, then agree the sitemap, important user journeys, and acceptance criteria.',
      },
      {
        title: 'Design and review',
        description:
          'Develop the page hierarchy and responsive layouts, with review points before implementation expands.',
      },
      {
        title: 'Build and validate',
        description:
          'Implement pages and integrations, then check agreed journeys across relevant devices and browsers.',
      },
      {
        title: 'Launch and hand over',
        description:
          'Prepare deployment, review launch checks, and explain how to manage the delivered website.',
      },
    ],
    scopeNote:
      'Content writing, translation, hosting subscriptions, paid integrations, and ongoing maintenance are discussed separately. Search metadata and technical foundations do not guarantee search rankings.',
    faqs: [
      {
        question: 'Can you improve an existing website instead of rebuilding it?',
        answer:
          'Yes. We first review the current code, content, hosting, and main problems. That review helps determine whether focused improvements or a rebuild is the more practical approach.',
      },
      {
        question: 'Will our team be able to update the content?',
        answer:
          'Content editing can be part of the scope. We discuss who will make updates and how often, then choose an editing approach that fits those needs rather than adding a system unnecessarily.',
      },
      {
        question: 'Can the website support more than one language?',
        answer:
          'Multilingual pages can be planned from the start. We need to agree the languages, who supplies and approves translations, and how translated content will be maintained.',
      },
      {
        question: 'What determines the project schedule?',
        answer:
          'The number of page types, application features, integrations, content readiness, and review availability all affect the schedule. We discuss milestones after reviewing those dependencies.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    href: '/services/mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Mobile app planning, interface design, and cross-platform development for customer experiences and field workflows, with a practical release and handover plan.',
    introduction:
      'Build a mobile product around the tasks people actually need to complete. We help define a focused first release, plan the connection between app and backend, and account for devices, connectivity, and release requirements early.',
    bestFor:
      'Teams creating a customer-facing app, giving field staff access to business tools, or testing a focused mobile product concept.',
    scope: [
      {
        title: 'Product and platform planning',
        description:
          'Define the first release, target devices, account roles, and platform needs before choosing a cross-platform or platform-specific approach.',
      },
      {
        title: 'Mobile interface design',
        description:
          'Task-focused screens, navigation, forms, and loading or error states designed for smaller screens and touch interaction.',
      },
      {
        title: 'Application and API integration',
        description:
          'Implement agreed app flows and connect them to your backend. Notifications, device features, and offline behavior are assessed individually.',
      },
      {
        title: 'Testing and release preparation',
        description:
          'Check key journeys on an agreed device set and prepare builds and submission materials for your chosen distribution route.',
      },
    ],
    deliverables: [
      'A defined release scope, user flows, and platform requirements.',
      'Screen designs and an implemented app for the agreed platforms.',
      'Source code, build instructions, and integration configuration notes.',
      'Release preparation notes, test findings, and a handover for future updates.',
    ],
    preparation: [
      'The core problem, intended users, and the tasks the first release must support.',
      'Your target platforms, typical devices, and expected connectivity conditions.',
      'Brand assets, sample content, and any existing app or screen designs.',
      'Backend/API documentation and details of developer accounts or distribution requirements, without sending passwords in an initial enquiry.',
    ],
    process: [
      {
        title: 'Define the first release',
        description:
          'Prioritize essential tasks and agree platform coverage, backend dependencies, and release criteria.',
      },
      {
        title: 'Prototype the journeys',
        description:
          'Review screen flows and interaction states before building the complete experience.',
      },
      {
        title: 'Develop and test',
        description:
          'Build in reviewable increments and test important flows, API behavior, and relevant device conditions.',
      },
      {
        title: 'Prepare distribution',
        description:
          'Create release builds, review submission requirements, and document the update and handover process.',
      },
    ],
    scopeNote:
      'Store accounts, third-party service charges, backend development, and post-launch updates need an agreed scope. App store review decisions and approval timing remain with the platform providers.',
    faqs: [
      {
        question: 'Can one app support both Android and iOS?',
        answer:
          'A cross-platform approach can share much of the implementation. We review device features, performance needs, and platform differences before recommending it; some features still need platform-specific work.',
      },
      {
        question: 'Can the app work with our existing backend?',
        answer:
          'We can assess an existing API for authentication, data access, documentation, and reliability. Any backend changes or new endpoints are identified and scoped before integration.',
      },
      {
        question: 'Will the app work without an internet connection?',
        answer:
          'Offline use must be designed explicitly. We agree which tasks and data should be available offline, how information is stored on the device, and how sync conflicts should be handled.',
      },
      {
        question: 'Do you handle app store submission?',
        answer:
          'Submission preparation and assistance can be included. Your business needs the appropriate developer accounts and required policy information. Store approval is controlled by Apple or Google, not by the development team.',
      },
    ],
  },
  {
    slug: 'cloud-solutions',
    href: '/services/cloud-solutions',
    title: 'Cloud Solutions',
    description:
      'Cloud infrastructure planning, application deployment, and delivery automation for teams that need clearer environments, operational visibility, and maintainable hosting.',
    introduction:
      'Make hosting and deployment a deliberate part of your software, not an afterthought. We review the application and its operating needs, then plan infrastructure and release workflows your team can understand and maintain.',
    bestFor:
      'Teams preparing a first production deployment, moving an existing application, or replacing fragile manual release steps with a more repeatable workflow.',
    scope: [
      {
        title: 'Infrastructure assessment',
        description:
          'Review application dependencies, usage patterns, data needs, existing hosting, and team responsibilities to outline a suitable environment.',
      },
      {
        title: 'Environments and deployment',
        description:
          'Configure agreed hosting resources and separate development, staging, or production concerns where the project requires them.',
      },
      {
        title: 'Delivery automation',
        description:
          'Build repeatable build and deployment steps, environment configuration, and a documented approach to rollback and release review.',
      },
      {
        title: 'Operational foundations',
        description:
          'Plan access controls, application logs, monitoring, and backup or restore procedures appropriate to the agreed workload and responsibilities.',
      },
    ],
    deliverables: [
      'An environment plan showing services, dependencies, and ownership responsibilities.',
      'Infrastructure configuration and deployment workflows for the agreed scope.',
      'Documented configuration, access requirements, and operational checks.',
      'A runbook covering releases, rollback considerations, and agreed backup or monitoring arrangements.',
    ],
    preparation: [
      'An overview of the application stack, repositories, and current deployment process.',
      'Expected usage, data volumes, operating constraints, and known pain points.',
      'Your current cloud provider, account ownership, and preferred spending limits.',
      'Data sensitivity, recovery needs, and any requirements your team must meet. Arrange limited access securely during discovery.',
    ],
    process: [
      {
        title: 'Assess the workload',
        description:
          'Understand current behavior, operating constraints, and the risks or dependencies that affect deployment.',
      },
      {
        title: 'Plan the environment',
        description:
          'Agree the infrastructure approach, account ownership, access model, and boundaries of operational responsibility.',
      },
      {
        title: 'Configure and rehearse',
        description:
          'Set up resources and delivery workflows, then validate deployment and relevant recovery steps in the agreed environment.',
      },
      {
        title: 'Transition and document',
        description:
          'Coordinate the release or migration and hand over configuration notes, checks, and operating procedures.',
      },
    ],
    scopeNote:
      'Cloud accounts and usage charges belong to the agreed account owner. Continuous monitoring, incident response, managed operations, and service-level commitments are not assumed and require a separate agreement.',
    faqs: [
      {
        question: 'Do we need to move to a different cloud provider?',
        answer:
          'Not necessarily. We first examine your existing setup, workload, team familiarity, and constraints. Improving the current environment may be more appropriate than migrating.',
      },
      {
        question: 'Can you migrate an existing application?',
        answer:
          'Migration can be scoped after reviewing dependencies, data transfer requirements, DNS, and acceptable interruption. The plan should include validation and rollback considerations; zero downtime is not assumed.',
      },
      {
        question: 'How are cloud running costs handled?',
        answer:
          'Provider usage and subscriptions are separate from implementation work. We can review the main cost drivers and configuration options, but actual bills depend on provider rates, traffic, storage, and usage.',
      },
      {
        question: 'Is ongoing infrastructure support included?',
        answer:
          'The handover defines what has been configured and who operates it. Any ongoing support, monitoring coverage, or incident response needs to be discussed and agreed separately.',
      },
    ],
  },
  {
    slug: 'custom-software',
    href: '/services/custom-software',
    title: 'Custom Software',
    description:
      'Business software, internal tools, and integrations shaped around your workflows, reporting needs, and existing systems rather than a generic feature checklist.',
    introduction:
      'Replace fragmented spreadsheets or disconnected tools with software built around a clearly defined business process. We start with how work happens today, identify the most useful changes, and plan a manageable first release.',
    bestFor:
      'Businesses coordinating manual approvals, tracking operational records, bringing reports together, or connecting tools that do not currently share information.',
    scope: [
      {
        title: 'Workflow discovery',
        description:
          'Map tasks, handoffs, exceptions, and user roles to separate essential requirements from features that can wait.',
      },
      {
        title: 'Internal business tools',
        description:
          'Build operational interfaces for agreed needs such as record management, approvals, scheduling, or inventory workflows.',
      },
      {
        title: 'Data and integrations',
        description:
          'Plan data structures, import or export flows, and API connections with explicit rules for validation and ownership.',
      },
      {
        title: 'Reporting and administration',
        description:
          'Create useful views, filters, role-based access, and reports based on the decisions your team needs to make.',
      },
    ],
    deliverables: [
      'A workflow map, prioritized requirements, and agreed acceptance criteria.',
      'An implemented system with the agreed roles, data flows, and integrations.',
      'Source code, deployment guidance, and agreed data import or export tools.',
      'User and administrator handover notes, with known limitations and next-stage recommendations.',
    ],
    preparation: [
      'A description of the current workflow and where it creates repeated work or errors.',
      'The people who use, approve, or report on the process and their access needs.',
      'Anonymized examples of forms, spreadsheets, reports, and representative edge cases.',
      'Existing system documentation, data volumes, and a clear owner for requirements and user feedback.',
    ],
    process: [
      {
        title: 'Understand the operation',
        description:
          'Review real tasks and sample records with the people doing the work, including exceptions and approval rules.',
      },
      {
        title: 'Define a useful first version',
        description:
          'Agree a focused scope, data model, access roles, and acceptance criteria before implementation.',
      },
      {
        title: 'Build with feedback',
        description:
          'Deliver reviewable workflows and test them against representative data and agreed business scenarios.',
      },
      {
        title: 'Introduce and hand over',
        description:
          'Plan data setup and rollout, explain key workflows, and document administration and follow-up work.',
      },
    ],
    scopeNote:
      'Data cleanup, historical migration, third-party licenses, specialized regulatory requirements, and ongoing support must be evaluated explicitly. They are not assumed to be included in a first release.',
    faqs: [
      {
        question: 'Should we use an existing product instead?',
        answer:
          'Sometimes an existing tool is the better fit. Discovery compares your essential workflow needs with available options, so custom development is reserved for meaningful gaps rather than recreating standard features without a reason.',
      },
      {
        question: 'Can the system use our existing spreadsheet data?',
        answer:
          'We can assess sample files and define an import approach. Field mapping, duplicate records, missing values, and validation need review before migration work can be scoped.',
      },
      {
        question: 'Can different staff have different permissions?',
        answer:
          'Yes, role-based access can be part of the requirements. We define who can view, create, change, approve, or export information and test those rules against the agreed workflows.',
      },
      {
        question: 'Can we add features after the first release?',
        answer:
          'A phased approach is practical for many internal systems. We keep later ideas in a prioritized backlog and assess each addition against user feedback, data changes, and maintenance needs.',
      },
    ],
  },
]

// Keep every nested field translated; route identifiers remain language-neutral.
const burmeseServices: Service[] = [
  {
    slug: 'web-development',
    href: '/services/web-development',
    title: 'Web Development ဝန်ဆောင်မှု',
    description: 'မြန်မာနိုင်ငံရှိ လုပ်ငန်းများအတွက် Responsive Website, Customer Portal နဲ့ Web App များကို တည်ဆောက်ပေးပါတယ်။ ရှင်းလင်းတဲ့ Content, လက်တွေ့အသုံးဝင်တဲ့ Integration များနဲ့ Maintain လုပ်ရလွယ်ကူတဲ့ Code ကို အလေးထားပါတယ်။',
    introduction: 'Business Idea အသစ်တစ်ခုကို အကောင်အထည်ဖော်ဖို့ဖြစ်စေ၊ ရှိပြီးသား Website ဟောင်းကို Refresh လုပ်ဖို့ဖြစ်စေ အသုံးဝင်တဲ့ Digital Experience တစ်ခု ဖန်တီးပေးပါတယ်။ Content, User Journey နဲ့ Technical Foundation တို့ကို အတူတကွ Plan ချပြီး Visitor များနဲ့ Maintain လုပ်မယ့် Team နှစ်ဖက်လုံးအတွက် အဆင်ပြေအောင် တည်ဆောက်ပေးပါတယ်။',
    bestFor: 'Service များကို Online မှာ မိတ်ဆက်လိုတဲ့၊ ရှိပြီးသား Website ကို Refresh လုပ်လိုတဲ့၊ Customer Portal ဒါမှမဟုတ် Browser-based Product တည်ဆောက်လိုတဲ့ လုပ်ငန်းများ။',
    scope: [
      { title: 'Business & Service Website များ', description: 'သင့် Target Audience နဲ့ Content ကို အခြေခံပြီး Page Structure, Responsive Layout, ရှင်းလင်းတဲ့ Service Info နဲ့ Inquiry Flow များကို စီစဉ်တည်ဆောက်ပေးပါတယ်။' },
      { title: 'Portal နှင့် Web App များ', description: 'Discovery အဆင့်မှာ သဘောတူထားတဲ့ User Role နဲ့ Workflow များအတိုင်း Account System, Dashboard, Form များနဲ့ Admin Tool များကို တည်ဆောက်ပေးပါတယ်။' },
      { title: 'Content နှင့် Integration များ', description: 'Access, Data Format နဲ့ Provider Limitation များကို Review လုပ်ပြီးနောက် Content Editing Option များနဲ့ လက်ရှိ API ဒါမှမဟုတ် Business Tool များ ချိတ်ဆက်မှုကို စီစဉ်ပေးပါတယ်။' },
      { title: 'Launch Foundation များ', description: 'Semantic HTML Structure, Page Metadata, Keyboard Accessibility Check, Responsive Testing နဲ့ သဘောတူထားတဲ့ Hosting Setup အတွက် Deployment Configuration တို့ ပါဝင်ပါတယ်။' },
    ],
    deliverables: [
      'သဘောတူထားတဲ့ Sitemap, Priority User Journey များနဲ့ Page / Feature Requirement များ။',
      'Approve လုပ်ထားတဲ့ Scope အတွက် Responsive UI Design နဲ့ တည်ဆောက်ပြီးသား Website။',
      'Source Code နဲ့ သဘောတူထားတဲ့ Deployment Environment အတွက် Configuration Guide။',
      'Content Update လုပ်နည်း၊ သိထားသင့်တဲ့ Limitation များနဲ့ နောက်ဆက်တွဲ Priority များပါဝင်တဲ့ Handover။',
    ],
    preparation: [
      'သင့် Target Audience, အဓိက Business Goal များနဲ့ Visitor များကို လုပ်ဆောင်စေလိုတဲ့ Action များ။',
      'Page List, Draft Copy, Brand Asset များနဲ့ လိုအပ်တဲ့ Language များ။',
      'လက်ရှိ Website Link နဲ့ သဘောကျတဲ့ Layout ဒါမှမဟုတ် Feature Reference များ။',
      'Domain, Hosting, Content Tool နဲ့ ချိတ်ဆက်ဖို့လိုတဲ့ Integration အချက်အလက်များ။ Scope သဘောတူပြီးမှ Access ကို လုံခြုံစွာ Share ပေးပါ။',
    ],
    process: [
      { title: 'Experience ကို Map ဆွဲခြင်း', description: 'သင့် Goal နဲ့ Content ကို Review လုပ်ပြီး Sitemap, အဓိက User Journey များနဲ့ Acceptance Criteria ကို သဘောတူပါတယ်။' },
      { title: 'Design နှင့် Review', description: 'Page Hierarchy နဲ့ Responsive Layout များကို Design ဆွဲပြီး Development မတိုးချဲ့မီ Review Point များဖြင့် အတည်ပြုပါတယ်။' },
      { title: 'Build နှင့် Validation', description: 'Page များနဲ့ Integration များကို Build လုပ်ပြီး သက်ဆိုင်ရာ Device နဲ့ Browser များမှာ သဘောတူထားတဲ့ Flow များကို Test လုပ်ပါတယ်။' },
      { title: 'Launch နှင့် Handover', description: 'Deployment ပြင်ဆင်ပြီး Launch Checklist များကို စစ်ဆေးကာ Website ကို ဘယ်လို Manage လုပ်ရမလဲ ရှင်းလင်း Handover ပေးပါတယ်။' },
    ],
    scopeNote: 'Content Writing, Translation, Hosting Subscription, Paid Integration များနဲ့ Ongoing Maintenance တို့ကို သီးခြားဆွေးနွေးပါတယ်။ SEO Metadata နဲ့ Technical Foundation ပြင်ဆင်ပေးခြင်းက Search Ranking ကို အာမမခံပါ။',
    faqs: [
      { question: 'Rebuild မလုပ်ဘဲ လက်ရှိ Website ကို Improve လုပ်လို့ရပါသလား?', answer: 'ရပါတယ်။ လက်ရှိ Code, Content, Hosting နဲ့ အဓိကပြဿနာများကို ဦးစွာ Review လုပ်ပါတယ်။ အဲ့ဒီ Review အပေါ်မူတည်ပြီး လိုအပ်တဲ့နေရာကိုပဲ Improve လုပ်မလား၊ Rebuild လုပ်မလား ဘယ်ဟာက ပိုလက်တွေ့ကျမလဲ ဆုံးဖြတ်ပါတယ်။' },
      { question: 'ကျွန်တော်တို့ Team က Content ကို ကိုယ်တိုင် Update လုပ်နိုင်မလား?', answer: 'Content Editing ကို Scope ထဲမှာ ထည့်သွင်းနိုင်ပါတယ်။ ဘယ်သူက ဘယ်နှစ်ကြိမ်လောက် Update လုပ်မလဲ ဆွေးနွေးပြီး မလိုအပ်တဲ့ System ထပ်မထည့်ဘဲ လိုအပ်ချက်နဲ့ အကိုက်ညီဆုံး Editing Approach ကို ရွေးချယ်ပေးပါတယ်။' },
      { question: 'Website မှာ Language တစ်ခုထက်ပိုပြီး Support လုပ်နိုင်ပါသလား?', answer: 'Multilingual Page များကို အစကတည်းက Plan ချနိုင်ပါတယ်။ ဘယ် Language များပါမလဲ၊ Translation ကို ဘယ်သူပေးပြီး Approve လုပ်မလဲ၊ နောက်ပိုင်း ဘယ်လို Maintain လုပ်မလဲဆိုတာ သဘောတူဖို့ လိုပါတယ်။' },
      { question: 'Project Timeline ကို ဘယ်အချက်များက ဆုံးဖြတ်ပါသလဲ?', answer: 'Page Type အရေအတွက်၊ App Feature များ၊ Integration များ၊ Content အဆင်သင့်ဖြစ်မှုနဲ့ Review ပေးနိုင်မယ့်အချိန်တို့ပေါ် မူတည်ပါတယ်။ ဒီ Dependency များကို Review လုပ်ပြီးမှ Milestone များကို ဆွေးနွေးသတ်မှတ်ပါတယ်။' },
    ],
  },
]

burmeseServices.push(
  {
    slug: 'mobile-app-development',
    href: '/services/mobile-app-development',
    title: 'Mobile App Development ဝန်ဆောင်မှု',
    description: 'Customer Experience များနဲ့ Field Workflow များအတွက် Mobile App Planning, UI Design နဲ့ Cross-platform Development ကို ဆောင်ရွက်ပေးပါတယ်။ လက်တွေ့ကျတဲ့ Release Plan နဲ့ Handover Plan ပါဝင်ပါတယ်။',
    introduction: 'User များ တကယ်လုပ်ဆောင်ဖို့လိုတဲ့ Task များကို အခြေခံပြီး Mobile Product ကို တည်ဆောက်ပါတယ်။ Focused ဖြစ်တဲ့ First Release ကို သတ်မှတ်ပြီး App နဲ့ Backend ချိတ်ဆက်ပုံကို Plan ချကာ Target Device များ၊ Network အခြေအနေနဲ့ Release Requirement များကို အစောပိုင်းကတည်းက ထည့်သွင်းစဉ်းစားပါတယ်။',
    bestFor: 'Customer-facing App တည်ဆောက်လိုတဲ့၊ Field Staff များကို Business Tool များ အသုံးပြုစေလိုတဲ့၊ ဒါမှမဟုတ် Focused ဖြစ်တဲ့ Mobile Product Idea ကို စမ်းသပ်လိုတဲ့ Team များ။',
    scope: [
      { title: 'Product & Platform Planning စီမံခြင်း', description: 'Cross-platform ဒါမှမဟုတ် Native Approach မရွေးချယ်မီ First Release, Target Device များ၊ Account Role နဲ့ Platform Requirement များကို သတ်မှတ်ပါတယ်။' },
      { title: 'Mobile UI/UX Design ရေးဆွဲခြင်း', description: 'Screen အသေးနဲ့ Touch Interaction အတွက် Task-focused Screen များ၊ Navigation, Form များနဲ့ Loading / Error State များကို Design ဆွဲပေးပါတယ်။' },
      { title: 'App နှင့် API Integration', description: 'သဘောတူထားတဲ့ App Flow များကို တည်ဆောက်ပြီး သင့် Backend နဲ့ ချိတ်ဆက်ပေးပါတယ်။ Push Notification, Device Feature များနဲ့ Offline Mode ကို တစ်ခုချင်းစီ Assess လုပ်ပါတယ်။' },
      { title: 'Testing နှင့် Release Preparation', description: 'သဘောတူထားတဲ့ Device Set များမှာ အဓိက Flow များကို Test လုပ်ပြီး ရွေးချယ်ထားတဲ့ Distribution Route အတွက် Build နဲ့ Submission Material များကို ပြင်ဆင်ပေးပါတယ်။' },
    ],
    deliverables: [
      'သတ်မှတ်ထားတဲ့ Release Scope, User Flow များနဲ့ Platform Requirement များ။',
      'Screen Design များနဲ့ သဘောတူထားတဲ့ Platform များအတွက် တည်ဆောက်ပြီးသား App။',
      'Source Code, Build Instruction များနဲ့ Integration Configuration Note များ။',
      'Release Preparation Note, Test Findings နဲ့ နောင် Update များအတွက် Handover။',
    ],
    preparation: [
      'အဓိကဖြေရှင်းလိုတဲ့ ပြဿနာ၊ Target User များနဲ့ First Release မှာ ပါဝင်ရမယ့် Task များ။',
      'Target Platform များ (iOS / Android)၊ ပုံမှန်အသုံးပြုမယ့် Device များနဲ့ မျှော်မှန်းထားတဲ့ Internet Connectivity အခြေအနေ။',
      'Brand Asset များ၊ Sample Content နဲ့ ရှိပြီးသား App ဒါမှမဟုတ် Screen Design များ။',
      'Backend / API Documentation နဲ့ Developer Account / Distribution Requirement အချက်အလက်များ။ ပထမဆုံး Inquiry မှာ Password များ မပို့ပါနှင့်။',
    ],
    process: [
      { title: 'First Release သတ်မှတ်ခြင်း', description: 'မရှိမဖြစ် Task များကို Prioritize လုပ်ပြီး Platform Coverage, Backend Dependency နဲ့ Release Criteria ကို သဘောတူပါတယ်။' },
      { title: 'User Journey Prototype ဆွဲခြင်း', description: 'App အပြည့်အစုံ မတည်ဆောက်မီ Screen Flow များနဲ့ Interaction State များကို Review လုပ်ပါတယ်။' },
      { title: 'Develop နှင့် Test လုပ်ခြင်း', description: 'Review လုပ်နိုင်တဲ့ Increment များအလိုက် Build လုပ်ပြီး အရေးကြီးတဲ့ Flow များ၊ API Behavior နဲ့ Device Condition များကို Test လုပ်ပါတယ်။' },
      { title: 'Distribution ပြင်ဆင်ခြင်း', description: 'Release Build များ တည်ဆောက်ပြီး Submission Requirement များကို Review လုပ်ကာ Update နဲ့ Handover Process ကို Document လုပ်ပေးပါတယ်။' },
    ],
    scopeNote: 'Store Account များ၊ Third-party Service Charge များ၊ Backend Development နဲ့ Post-launch Update များအတွက် သဘောတူထားတဲ့ Scope လိုအပ်ပါတယ်။ App Store / Play Store Review ဆုံးဖြတ်ချက်နဲ့ Approval အချိန်က Platform Provider များပေါ်သာ မူတည်ပါတယ်။',
    faqs: [
      { question: 'App တစ်ခုတည်းနဲ့ Android နဲ့ iOS နှစ်မျိုးလုံး Support လုပ်နိုင်ပါသလား?', answer: 'Cross-platform Approach ဖြင့် Code အများစုကို Share လုပ်နိုင်ပါတယ်။ ဒါပေမယ့် Recommend မလုပ်မီ Device Feature, Performance လိုအပ်ချက်နဲ့ Platform ကွာခြားချက်များကို Review လုပ်ပါတယ်။ အချို့ Feature များက Platform-specific Work လိုအပ်နိုင်ပါတယ်။' },
      { question: 'လက်ရှိ Backend နဲ့ App ကို ချိတ်ဆက်နိုင်ပါသလား?', answer: 'ရှိပြီးသား API ရဲ့ Authentication, Data Access, Documentation နဲ့ Reliability ကို Assess လုပ်နိုင်ပါတယ်။ Backend ပြင်ဆင်မှု ဒါမှမဟုတ် Endpoint အသစ်လိုအပ်ပါက Integration မစမီ ဖော်ထုတ်ပြီး Scope သတ်မှတ်ပါတယ်။' },
      { question: 'Internet မရှိဘဲ Offline အသုံးပြုနိုင်ပါသလား?', answer: 'Offline Mode ကို သီးသန့် Design ဆွဲဖို့ လိုအပ်ပါတယ်။ ဘယ် Task နဲ့ Data များကို Offline ရနိုင်မလဲ၊ Device ပေါ်မှာ ဘယ်လို Store လုပ်မလဲ၊ Sync Conflict များကို ဘယ်လို Handle လုပ်မလဲဆိုတာ သဘောတူရပါတယ်။' },
      { question: 'App Store / Play Store Submission ကိုပါ လုပ်ပေးပါသလား?', answer: 'Submission Preparation နဲ့ Assistance ကို Scope ထဲမှာ ထည့်သွင်းနိုင်ပါတယ်။ သင့်လုပ်ငန်းမှာ သင့်လျော်တဲ့ Developer Account နဲ့ လိုအပ်တဲ့ Policy Info ရှိဖို့ လိုပါတယ်။ Store Approval ကို Development Team မဟုတ်ဘဲ Apple ဒါမှမဟုတ် Google ကသာ ဆုံးဖြတ်ပါတယ်။' },
    ],
  },
)

burmeseServices.push(
  {
    slug: 'cloud-solutions',
    href: '/services/cloud-solutions',
    title: 'Cloud Solutions ဝန်ဆောင်မှု',
    description: 'ပိုမိုရှင်းလင်းတဲ့ Environment များ၊ Operational Visibility နဲ့ Maintain လုပ်ရလွယ်ကူတဲ့ Hosting လိုအပ်တဲ့ Team များအတွက် Cloud Infrastructure Planning, App Deployment နဲ့ Delivery Automation များ ဆောင်ရွက်ပေးပါတယ်။',
    introduction: 'Hosting နဲ့ Deployment ကို နောက်မှစဉ်းစားရမယ့်အရာ မဟုတ်ဘဲ Software ရဲ့ အရေးပါတဲ့အစိတ်အပိုင်းအဖြစ် စီစဉ်ပါတယ်။ Application နဲ့ Operating လိုအပ်ချက်များကို Review လုပ်ပြီး သင့် Team နားလည် Maintain လုပ်နိုင်မယ့် Infrastructure နဲ့ Release Workflow များကို Plan ချပေးပါတယ်။',
    bestFor: 'ပထမဆုံး Production Deployment အတွက် ပြင်ဆင်နေတဲ့၊ ရှိပြီးသား App ကို Migrate လုပ်လိုတဲ့၊ ဒါမှမဟုတ် အမှားဖြစ်လွယ်တဲ့ Manual Release Step များကို Repeatable Workflow နဲ့ အစားထိုးလိုတဲ့ Team များ။',
    scope: [
      { title: 'Infrastructure Assessment သုံးသပ်ခြင်း', description: 'သင့်လျော်တဲ့ Environment ကို သတ်မှတ်ဖို့ App Dependency များ၊ Usage Pattern, Data လိုအပ်ချက်၊ လက်ရှိ Hosting နဲ့ Team Responsibility များကို Review လုပ်ပါတယ်။' },
      { title: 'Environments နှင့် Deployment', description: 'သဘောတူထားတဲ့ Hosting Resource များကို Configure လုပ်ပြီး Project လိုအပ်ချက်အလိုက် Development, Staging နဲ့ Production Environment များကို ခွဲခြားသတ်မှတ်ပါတယ်။' },
      { title: 'Delivery Automation (CI/CD) စနစ်', description: 'Repeatable Build နဲ့ Deployment Step များ၊ Environment Configuration နဲ့ Rollback / Release Review Approach များကို တည်ဆောက် Document လုပ်ပေးပါတယ်။' },
      { title: 'Operational Foundation များ', description: 'သဘောတူထားတဲ့ Workload နဲ့ Responsibility အတွက် သင့်လျော်တဲ့ Access Control, Application Log, Monitoring နဲ့ Backup / Restore Procedure များကို Plan ချပေးပါတယ်။' },
    ],
    deliverables: [
      'Service များ၊ Dependency များနဲ့ Ownership Responsibility များကို ဖော်ပြတဲ့ Environment Plan။',
      'သဘောတူထားတဲ့ Scope အတွက် Infrastructure Configuration နဲ့ Deployment Workflow များ။',
      'Document လုပ်ထားတဲ့ Configuration, Access Requirement နဲ့ Operational Check များ။',
      'Release, Rollback Consideration နဲ့ သဘောတူထားတဲ့ Backup / Monitoring Arrangement များပါဝင်တဲ့ Runbook။',
    ],
    preparation: [
      'Application Tech Stack, Repository များနဲ့ လက်ရှိ Deployment Process ရဲ့ Overview။',
      'မျှော်မှန်း Usage, Data Volume, Operating Constraint များနဲ့ လက်ရှိ Pain Point များ။',
      'လက်ရှိ Cloud Provider, Account Ownership နဲ့ သတ်မှတ်လိုတဲ့ Spending Limit။',
      'Data Sensitivity, Recovery လိုအပ်ချက်နဲ့ သင့် Team လိုက်နာရမယ့် Requirement များ။ Discovery အတွင်း Limited Access ကို လုံခြုံစွာ စီစဉ်ပေးပါ။',
    ],
    process: [
      { title: 'Workload ကို Assess လုပ်ခြင်း', description: 'လက်ရှိ Behavior, Operating Constraint များနဲ့ Deployment အပေါ် သက်ရောက်နိုင်တဲ့ Risk / Dependency များကို နားလည်အောင် လေ့လာပါတယ်။' },
      { title: 'Environment ကို Plan ချခြင်း', description: 'Infrastructure Approach, Account Ownership, Access Model နဲ့ Operational Responsibility နယ်နိမိတ်များကို သဘောတူပါတယ်။' },
      { title: 'Configure နှင့် Rehearse လုပ်ခြင်း', description: 'Resource များနဲ့ Delivery Workflow များကို Setup လုပ်ပြီး သဘောတူထားတဲ့ Environment မှာ Deployment နဲ့ Recovery Step များကို Validate လုပ်ပါတယ်။' },
      { title: 'Transition နှင့် Documentation', description: 'Release ဒါမှမဟုတ် Migration ကို ညှိနှိုင်းဆောင်ရွက်ပြီး Configuration Note, Check များနဲ့ Operating Procedure များကို Handover ပေးပါတယ်။' },
    ],
    scopeNote: 'Cloud Account နဲ့ Usage Charge များက သဘောတူထားတဲ့ Account Owner တာဝန်ဖြစ်ပါတယ်။ Continuous Monitoring, Incident Response, Managed Operations နဲ့ SLA Commitment များက အလိုအလျောက်မပါဝင်ဘဲ သီးခြား Agreement လိုအပ်ပါတယ်။',
    faqs: [
      { question: 'တခြား Cloud Provider ဆီ ပြောင်းဖို့ လိုပါသလား?', answer: 'မဖြစ်မနေ ပြောင်းဖို့မလိုပါဘူး။ လက်ရှိ Setup, Workload, Team ရဲ့ ကျွမ်းဝင်မှုနဲ့ Constraint များကို ဦးစွာစစ်ဆေးပါတယ်။ Migrate လုပ်တာထက် လက်ရှိ Environment ကို Improve လုပ်တာက ပိုသင့်တော်နိုင်ပါတယ်။' },
      { question: 'ရှိပြီးသား Application ကို Migrate လုပ်ပေးနိုင်ပါသလား?', answer: 'Dependency များ၊ Data Transfer လိုအပ်ချက်၊ DNS နဲ့ လက်ခံနိုင်တဲ့ Downtime ကို Review လုပ်ပြီး Migration Scope သတ်မှတ်နိုင်ပါတယ်။ Plan ထဲမှာ Validation နဲ့ Rollback ပါဝင်သင့်ပြီး Zero Downtime ကို အလိုအလျောက် အာမမခံပါ။' },
      { question: 'Cloud Running Cost များကို ဘယ်လို Handle လုပ်ပါသလဲ?', answer: 'Provider Usage နဲ့ Subscription များက Implementation Work နဲ့ သီးခြားဖြစ်ပါတယ်။ အဓိက Cost Driver များနဲ့ Configuration Option များကို Review လုပ်ပေးနိုင်ပေမယ့် အမှန်တကယ် Bill က Provider Rate, Traffic, Storage နဲ့ Usage ပေါ် မူတည်ပါတယ်။' },
      { question: 'Ongoing Infrastructure Support ပါဝင်ပါသလား?', answer: 'Handover မှာ ဘာတွေ Configure လုပ်ထားပြီး ဘယ်သူက Operate လုပ်မလဲဆိုတာ သတ်မှတ်ပါတယ်။ Ongoing Support, Monitoring Coverage ဒါမှမဟုတ် Incident Response လိုအပ်ပါက သီးခြားဆွေးနွေးသဘောတူရပါတယ်။' },
    ],
  },
  {
    slug: 'custom-software',
    href: '/services/custom-software',
    title: 'Custom Software ဖန်တီးခြင်း',
    description: 'Generic Feature Checklist တစ်ခုအတိုင်း မဟုတ်ဘဲ သင့် Workflow, Reporting လိုအပ်ချက်နဲ့ လက်ရှိ System များကို အခြေခံပြီး Business Software, Internal Tool နဲ့ Integration များကို တည်ဆောက်ပေးပါတယ်။',
    introduction: 'ပြန့်ကျဲနေတဲ့ Spreadsheet များနဲ့ မချိတ်ဆက်ထားတဲ့ Tool များအစား သင့် Business Process နဲ့ အတိအကျကိုက်ညီတဲ့ Software ကို အသုံးပြုနိုင်ပါတယ်။ လက်ရှိအလုပ်လုပ်ပုံကနေ စတင်လေ့လာပြီး အကျိုးအရှိဆုံး ပြောင်းလဲမှုများကို ရွေးချယ်ကာ စီမံရလွယ်ကူတဲ့ First Release ကို Plan ချပေးပါတယ်။',
    bestFor: 'Manual Approval များကို ညှိနှိုင်းနေရတဲ့၊ Operational Record များကို Track လုပ်နေရတဲ့၊ Report များကို စုစည်းလိုတဲ့၊ ဒါမှမဟုတ် အချင်းချင်း Data မမျှဝေနိုင်သေးတဲ့ Tool များကို ချိတ်ဆက်လိုတဲ့ လုပ်ငန်းများ။',
    scope: [
      { title: 'Workflow Discovery လေ့လာခြင်း', description: 'Essential Requirement နဲ့ နောက်မှထည့်နိုင်တဲ့ Feature များကို ခွဲခြားဖို့ Task များ၊ Handoff, Exception နဲ့ User Role များကို Map ဆွဲသတ်မှတ်ပါတယ်။' },
      { title: 'Internal Business Tool များ', description: 'Record Management, Approval, Scheduling ဒါမှမဟုတ် Inventory Workflow များလို သဘောတူထားတဲ့ လိုအပ်ချက်များအတွက် Operational UI များ တည်ဆောက်ပေးပါတယ်။' },
      { title: 'Data နှင့် Integration များ', description: 'Validation နဲ့ Ownership Rule များကို ရှင်းလင်းစွာသတ်မှတ်ပြီး Data Structure, Import / Export Flow များနဲ့ API Integration များကို Plan ချပေးပါတယ်။' },
      { title: 'Reporting နှင့် Admin Panel', description: 'သင့် Team ဆုံးဖြတ်ချက်ချဖို့ လိုအပ်တဲ့အချက်များအပေါ် အခြေခံပြီး Dashboard View, Filter, Role-based Access နဲ့ Report များကို ဖန်တီးပေးပါတယ်။' },
    ],
    deliverables: [
      'Workflow Map, Prioritized Requirement များနဲ့ သဘောတူထားတဲ့ Acceptance Criteria။',
      'သဘောတူထားတဲ့ Role, Data Flow နဲ့ Integration များပါဝင်တဲ့ တည်ဆောက်ပြီးသား System။',
      'Source Code, Deployment Guide နဲ့ သဘောတူထားတဲ့ Data Import / Export Tool များ။',
      'သိထားသင့်တဲ့ Limitation နဲ့ Next-stage Recommendation များပါဝင်တဲ့ User / Admin Handover Note များ။',
    ],
    preparation: [
      'လက်ရှိ Workflow ဖော်ပြချက်နဲ့ ထပ်တလဲလဲအလုပ်များနေတဲ့ ဒါမှမဟုတ် Error ဖြစ်လွယ်တဲ့ နေရာများ။',
      'Process ကို အသုံးပြုသူ၊ Approve လုပ်သူ ဒါမှမဟုတ် Report ကြည့်သူများနဲ့ ၎င်းတို့ရဲ့ Access လိုအပ်ချက်များ။',
      'Private Data ဖယ်ရှားထားတဲ့ Sample Form, Spreadsheet, Report နဲ့ Edge Case နမူနာများ။',
      'လက်ရှိ System Documentation, Data Volume နဲ့ Requirement / User Feedback အတွက် တာဝန်ခံ Owner။',
    ],
    process: [
      { title: 'Operation ကို နားလည်အောင် လေ့လာခြင်း', description: 'လက်တွေ့အလုပ်လုပ်နေသူများနဲ့အတူ Real Task များ၊ Sample Record များ၊ Exception နဲ့ Approval Rule များကို Review လုပ်ပါတယ်။' },
      { title: 'အသုံးဝင်တဲ့ First Version သတ်မှတ်ခြင်း', description: 'Implementation မစမီ Focused Scope, Data Model, Access Role နဲ့ Acceptance Criteria ကို သဘောတူပါတယ်။' },
      { title: 'Feedback နှင့်အတူ Build လုပ်ခြင်း', description: 'Review လုပ်နိုင်တဲ့ Workflow များကို Deliver လုပ်ပြီး Sample Data နဲ့ Business Scenario များဖြင့် Test လုပ်ပါတယ်။' },
      { title: 'Rollout နှင့် Handover', description: 'Data Setup နဲ့ Rollout ကို Plan ချပြီး အဓိက Workflow များကို ရှင်းလင်းကာ Administration နဲ့ Follow-up Work များကို Document လုပ်ပေးပါတယ်။' },
    ],
    scopeNote: 'Data Cleanup, Historical Migration, Third-party License များ၊ Specialized Regulatory Requirement များနဲ့ Ongoing Support တို့ကို သီးသန့် Evaluate လုပ်ရပါတယ်။ First Release မှာ အလိုအလျောက် ပါဝင်တယ်လို့ မယူဆရပါ။',
    faqs: [
      { question: 'ရှိပြီးသား SaaS / Software တစ်ခုကိုပဲ သုံးသင့်ပါသလား?', answer: 'တစ်ခါတစ်ရံ ရှိပြီးသား Tool က ပိုသင့်တော်နိုင်ပါတယ်။ Discovery အဆင့်မှာ သင့် Essential Workflow လိုအပ်ချက်နဲ့ ရနိုင်တဲ့ Option များကို နှိုင်းယှဉ်ပါတယ်။ Standard Feature များကို အကြောင်းမဲ့ ပြန်ရေးတာထက် တကယ်လိုအပ်တဲ့ Gap များအတွက်သာ Custom Development ကို ရွေးချယ်ပါတယ်။' },
      { question: 'လက်ရှိ Excel / Spreadsheet Data များကို System ထဲ သုံးနိုင်ပါသလား?', answer: 'Sample File များကို Assess လုပ်ပြီး Import Approach သတ်မှတ်နိုင်ပါတယ်။ Migration Scope မသတ်မှတ်မီ Field Mapping, Duplicate Record, Missing Value နဲ့ Validation တို့ကို Review လုပ်ဖို့ လိုပါတယ်။' },
      { question: 'Staff တစ်ဦးချင်းစီအတွက် Permission မတူအောင် ပေးနိုင်ပါသလား?', answer: 'ရပါတယ်။ Role-based Access ကို Requirement ထဲမှာ ထည့်သွင်းနိုင်ပါတယ်။ ဘယ်သူက View, Create, Edit, Approve ဒါမှမဟုတ် Export လုပ်နိုင်မလဲ သတ်မှတ်ပြီး သဘောတူထားတဲ့ Workflow များအတိုင်း Test လုပ်ပေးပါတယ်။' },
      { question: 'First Release ပြီးနောက် Feature များ ထပ်ထည့်နိုင်ပါသလား?', answer: 'Internal System အများစုအတွက် Phased Approach က လက်တွေ့ကျပါတယ်။ နောက်ပိုင်း Idea များကို Prioritized Backlog မှာ ထားရှိပြီး User Feedback, Data Change နဲ့ Maintenance လိုအပ်ချက်အပေါ် မူတည်ပြီး တစ်ခုချင်းစီ Assess လုပ်ပါတယ်။' },
    ],
  },
)

/** Localized copy has exactly the same public shape and stable routes as English. */
export function getServices(locale: Locale): Service[] {
  return locale === 'my' ? burmeseServices : services
}
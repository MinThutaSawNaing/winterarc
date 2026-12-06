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
    description: 'မြန်မာနိုင်ငံက လုပ်ငန်းတွေအတွက် Responsive Website၊ Customer Portal နဲ့ Web App တွေကို တည်ဆောက်ပေးနေပါတယ်။ Content ရှင်းလင်းဖို့၊ လက်တွေ့အသုံးဝင်တဲ့ Integration တွေချိတ်ဆက်နိုင်ဖို့နဲ့ ရေရှည်ထိန်းသိမ်းရလွယ်တဲ့ Code ဖြစ်ဖို့ အလေးထားပါတယ်။',
    introduction: 'လုပ်ငန်း Idea အသစ်တစ်ခုကို စတင်ချင်တာပဲဖြစ်ဖြစ်၊ ဟောင်းနေတဲ့ Website ကို အသစ်ပြန်ပြင်ချင်တာပဲဖြစ်ဖြစ် တကယ်အသုံးဝင်တဲ့ Website ဖြစ်အောင် ဖန်တီးပေးပါတယ်။ Content၊ User Flow နဲ့ နည်းပညာအခြေခံကို အစကတည်းက အတူစီစဉ်တာမို့ ဝင်ကြည့်တဲ့ Customer တွေရော၊ နောက်ပိုင်းထိန်းသိမ်းမယ့် သင့် Team အတွက်ပါ အဆင်ပြေစေပါတယ်။',
    bestFor: 'ဝန်ဆောင်မှုတွေကို အွန်လိုင်းမှာ မိတ်ဆက်ချင်တဲ့ လုပ်ငန်းတွေ၊ လက်ရှိ Website ကို အဆင့်မြှင့်ချင်သူတွေ၊ ဒါမှမဟုတ် Customer Portal နဲ့ Web App တည်ဆောက်ချင်တဲ့ အဖွဲ့တွေအတွက် အသင့်တော်ဆုံးပါ။',
    scope: [
      { title: 'လုပ်ငန်းနဲ့ ဝန်ဆောင်မှု Website များ', description: 'သင့် Customer တွေနဲ့ Content ပေါ်မူတည်ပြီး စာမျက်နှာဖွဲ့စည်းပုံ၊ ဖုန်းနဲ့ ကွန်ပျူတာ အဆင်ပြေတဲ့ Responsive ဒီဇိုင်း၊ ရှင်းလင်းတဲ့ ဝန်ဆောင်မှုအချက်အလက်နဲ့ ဆက်သွယ်စုံစမ်းရလွယ်မယ့် လမ်းကြောင်းတွေကို စီစဉ်တည်ဆောက်ပေးပါတယ်။' },
      { title: 'Portal နဲ့ Web App များ', description: 'Discovery အဆင့်မှာ သဘောတူထားတဲ့ User Role နဲ့ Workflow တွေအတိုင်း အကောင့်စနစ်၊ Dashboard၊ Form တွေနဲ့ Admin Tool တွေကို တည်ဆောက်ပေးပါတယ်။' },
      { title: 'Content နဲ့ API ချိတ်ဆက်မှု', description: 'အသုံးပြုခွင့်၊ ဒေတာပုံစံနဲ့ ပြင်ပဝန်ဆောင်မှုရဲ့ ကန့်သတ်ချက်တွေကို စစ်ဆေးပြီးနောက် Content ပြင်ဆင်နိုင်မယ့် နည်းလမ်းတွေနဲ့ လက်ရှိ API ဒါမှမဟုတ် လုပ်ငန်းသုံးစနစ်တွေ ချိတ်ဆက်မှုကို စီစဉ်ပေးပါတယ်။' },
      { title: 'Launch အတွက် နည်းပညာအခြေခံ', description: 'စနစ်ကျတဲ့ HTML ဖွဲ့စည်းပုံ၊ Page Metadata၊ Keyboard Accessibility စစ်ဆေးတာ၊ Responsive စမ်းသပ်တာနဲ့ သဘောတူထားတဲ့ Hosting အတွက် Deployment ပြင်ဆင်ပေးတာတွေ ပါဝင်ပါတယ်။' },
    ],
    deliverables: [
      'သဘောတူထားတဲ့ Sitemap၊ ဦးစားပေး User Flow တွေနဲ့ စာမျက်နှာ ဒါမှမဟုတ် Feature လိုအပ်ချက်များ',
      'အတည်ပြုထားတဲ့ Scope အတွက် Responsive UI ဒီဇိုင်းနဲ့ တည်ဆောက်ပြီးသား Website',
      'Source Code နဲ့ သဘောတူထားတဲ့ Deployment Environment အတွက် Setup လမ်းညွှန်',
      'Content ပြင်နည်း၊ သိထားသင့်တဲ့ ကန့်သတ်ချက်တွေနဲ့ နောက်ဆက်တွဲ ဦးစားပေးအချက်တွေပါတဲ့ Handover',
    ],
    preparation: [
      'သင့် Customer အုပ်စု၊ အဓိကလုပ်ငန်းရည်မှန်းချက်နဲ့ Website ဝင်ကြည့်သူတွေကို လုပ်စေချင်တဲ့အရာများ',
      'စာမျက်နှာစာရင်း၊ စာသားမူကြမ်း၊ Brand ဖိုင်တွေနဲ့ လိုအပ်တဲ့ ဘာသာစကားများ',
      'လက်ရှိ Website လင့်ခ်နဲ့ သဘောကျတဲ့ Layout ဒါမှမဟုတ် Feature နမူနာများ',
      'Domain၊ Hosting၊ Content Tool နဲ့ ချိတ်ဆက်ရမယ့် စနစ်အချက်အလက်များ (Scope သဘောတူပြီးမှ အကောင့်အသုံးပြုခွင့်ကို လုံခြုံစွာ မျှဝေပေးပါ)',
    ],
    process: [
      { title: 'အသုံးပြုပုံလမ်းကြောင်း စီစဉ်ခြင်း', description: 'သင့်ရည်မှန်းချက်နဲ့ Content ကို သုံးသပ်ပြီး Sitemap၊ အဓိက User Flow တွေနဲ့ လက်ခံအတည်ပြုမယ့် စံနှုန်းတွေကို အတူသဘောတူပါတယ်။' },
      { title: 'ဒီဇိုင်းဆွဲပြီး ပြန်လည်သုံးသပ်ခြင်း', description: 'စာမျက်နှာဖွဲ့စည်းပုံနဲ့ Responsive ဒီဇိုင်းတွေကို ရေးဆွဲပြီး Code မစခင် အတူပြန်စစ်ဆေး အတည်ပြုပါတယ်။' },
      { title: 'တည်ဆောက်ပြီး စမ်းသပ်ခြင်း', description: 'စာမျက်နှာတွေနဲ့ API ချိတ်ဆက်မှုတွေကို ရေးဆွဲပြီး သက်ဆိုင်ရာ ဖုန်း၊ ကွန်ပျူတာနဲ့ Browser တွေမှာ သေချာစမ်းသပ်ပါတယ်။' },
      { title: 'Launch လုပ်ပြီး Handover ပေးခြင်း', description: 'Deployment ပြင်ဆင်ပြီး Launch စစ်ဆေးချက်တွေ စစ်ကာ Website ကို ဆက်လက်စီမံနည်း ရှင်းပြလွှဲပြောင်းပေးပါတယ်။' },
    ],
    scopeNote: 'Content ရေးသားခြင်း၊ ဘာသာပြန်ခြင်း၊ Hosting ကြေး၊ အခပေး Integration တွေနဲ့ ရေရှည် Maintenance ကိုတော့ သီးခြားဆွေးနွေးရပါတယ်။ SEO Metadata နဲ့ နည်းပညာအခြေခံ ပြင်ဆင်ပေးတာက Google Ranking အဆင့်ကို အာမခံတာ မဟုတ်ပါဘူး။',
    faqs: [
      { question: 'အသစ်ပြန်မဆောက်ဘဲ လက်ရှိ Website ကို ပြင်ပေးလို့ရလား။', answer: 'ရပါတယ်။ လက်ရှိ Code၊ Content၊ Hosting နဲ့ အဓိကပြဿနာတွေကို အရင်စစ်ဆေးသုံးသပ်ပေးပါတယ်။ အဲဒီပေါ်မူတည်ပြီး လိုအပ်တဲ့နေရာပဲ ပြင်တာနဲ့ အသစ်ပြန်ဆောက်တာ ဘယ်နည်းက ပိုသင့်တော်မလဲဆိုတာ အကြံပြုပေးပါတယ်။' },
      { question: 'ကျွန်တော်တို့ Team က Content တွေကို ကိုယ်တိုင်ပြင်လို့ရမလား။', answer: 'Content ကိုယ်တိုင်ပြင်နိုင်အောင် Scope ထဲမှာ ထည့်သွင်းပေးလို့ရပါတယ်။ ဘယ်သူက ဘယ်လောက်အကြိမ်ရေ ပြင်မလဲဆိုတာ အရင်ဆွေးနွေးပြီး မလိုအပ်တဲ့ စနစ်အကြီးကြီး ထပ်မထည့်ဘဲ အသုံးပြုရအဆင်ပြေဆုံး နည်းလမ်းကို ရွေးပေးပါတယ်။' },
      { question: 'Website မှာ ဘာသာစကား နှစ်မျိုး ဒါမှမဟုတ် ပိုထည့်လို့ရလား။', answer: 'ဘာသာစကားစုံ Website ကို အစကတည်းက စီစဉ်တည်ဆောက်ပေးလို့ရပါတယ်။ ဘယ်ဘာသာစကားတွေ ထည့်မလဲ၊ ဘာသာပြန်စာသားကို ဘယ်သူပံ့ပိုး အတည်ပြုမလဲနဲ့ နောက်ပိုင်းဘယ်လိုထိန်းသိမ်းမလဲဆိုတာ အရင်သဘောတူဖို့ လိုပါတယ်။' },
      { question: 'ပရောဂျက် Timeline ကို ဘာတွေက သတ်မှတ်တာလဲ။', answer: 'စာမျက်နှာအမျိုးအစား အရေအတွက်၊ Feature တွေ၊ စနစ်ချိတ်ဆက်မှု၊ Content အဆင်သင့်ဖြစ်မှုနဲ့ Feedback ပြန်ပေးနိုင်မယ့်အချိန်တွေပေါ် မူတည်ပါတယ်။ အဲဒါတွေကို သုံးသပ်ပြီးမှ Milestone တွေကို သေချာသတ်မှတ်ပါတယ်။' },
    ],
  },
]

burmeseServices.push(
  {
    slug: 'mobile-app-development',
    href: '/services/mobile-app-development',
    title: 'Mobile App Development ဝန်ဆောင်မှု',
    description: 'Customer သုံး App တွေနဲ့ ကွင်းဆင်းဝန်ထမ်းသုံး App တွေအတွက် စီမံခြင်း၊ UI/UX ဒီဇိုင်းဆွဲခြင်းနဲ့ Cross-platform တည်ဆောက်ခြင်းအထိ ဆောင်ရွက်ပေးပါတယ်။ လက်တွေ့ကျတဲ့ Release နဲ့ Handover အစီအစဉ်တွေလည်း ပါဝင်ပါတယ်။',
    introduction: 'အသုံးပြုသူတွေ တကယ်လုပ်ချင်တဲ့ အလုပ်တွေကို အခြေခံပြီး Mobile App ကို တည်ဆောက်ပေးပါတယ်။ ပထမဗားရှင်းမှာ မရှိမဖြစ် ပါသင့်တာတွေကို သတ်မှတ်ပြီး Backend ချိတ်ဆက်ပုံကို စီစဉ်ကာ သုံးမယ့်ဖုန်းအမျိုးအစား၊ အင်တာနက်အခြေအနေနဲ့ Release လိုအပ်ချက်တွေကို အစကတည်းက ထည့်စဉ်းစားပါတယ်။',
    bestFor: 'Customer သုံး Mobile App တည်ဆောက်ချင်တဲ့ အဖွဲ့တွေ၊ ကွင်းဆင်းဝန်ထမ်းတွေအတွက် လုပ်ငန်းသုံး App ပေးချင်တဲ့ လုပ်ငန်းတွေ ဒါမှမဟုတ် Mobile Product Idea တစ်ခုကို လက်တွေ့စမ်းသပ်ချင်သူတွေအတွက် အသင့်တော်ဆုံးပါ။',
    scope: [
      { title: 'Product နဲ့ Platform စီမံခြင်း', description: 'Cross-platform ဒါမှမဟုတ် Platform သီးသန့် မရွေးခင် ပထမဗားရှင်း Scope၊ သုံးမယ့်စက်တွေ၊ User Role နဲ့ Platform လိုအပ်ချက်တွေကို သတ်မှတ်ပါတယ်။' },
      { title: 'Mobile UI/UX ဒီဇိုင်း', description: 'ဖုန်းမျက်နှာပြင်နဲ့ Touch အသုံးပြုမှုအတွက် လုပ်ဆောင်ရမယ့်အလုပ်ကို ဦးစားပေးတဲ့ Screen တွေ၊ Navigation၊ Form တွေနဲ့ Loading / Error အခြေအနေတွေကို ဒီဇိုင်းဆွဲပါတယ်။' },
      { title: 'App နဲ့ API ချိတ်ဆက်ခြင်း', description: 'သဘောတူထားတဲ့ App Flow တွေကို ရေးဆွဲပြီး သင့် Backend နဲ့ ချိတ်ဆက်ပါတယ်။ Notification၊ ဖုန်းရဲ့ Hardware Feature တွေနဲ့ Offline အသုံးပြုမှုကိုတော့ တစ်ခုချင်းစီ သုံးသပ်ပေးပါတယ်။' },
      { title: 'စမ်းသပ်ခြင်းနဲ့ Release ပြင်ဆင်ခြင်း', description: 'သဘောတူထားတဲ့ ဖုန်းအမျိုးအစားတွေမှာ အဓိက Flow တွေကို စစ်ဆေးပြီး ရွေးချယ်ထားတဲ့ ဖြန့်ချိနည်းလမ်းအတွက် Build နဲ့ Store တင်ရမယ့် အချက်အလက်တွေကို ပြင်ဆင်ပေးပါတယ်။' },
    ],
    deliverables: [
      'သတ်မှတ်ထားတဲ့ Release Scope၊ User Flow တွေနဲ့ Platform လိုအပ်ချက်များ',
      'Screen ဒီဇိုင်းတွေနဲ့ သဘောတူထားတဲ့ Platform တွေအတွက် တည်ဆောက်ပြီးသား App',
      'Source Code၊ Build လုပ်နည်းလမ်းညွှန်နဲ့ API ချိတ်ဆက်မှု မှတ်စုများ',
      'Release ပြင်ဆင်မှုမှတ်စု၊ စမ်းသပ်မှုတွေ့ရှိချက်နဲ့ နောင် Update တွေအတွက် Handover',
    ],
    preparation: [
      'အဓိကဖြေရှင်းချင်တဲ့ ပြဿနာ၊ အသုံးပြုမယ့်သူတွေနဲ့ ပထမဗားရှင်းမှာ မဖြစ်မနေ ပါရမယ့် လုပ်ဆောင်ချက်များ',
      'ရည်ရွယ်ထားတဲ့ Platform (Android / iOS)၊ ပုံမှန်သုံးမယ့် ဖုန်းအမျိုးအစားနဲ့ အင်တာနက်အခြေအနေ',
      'Brand ဖိုင်တွေ၊ နမူနာ Content နဲ့ ရှိပြီးသား App ဒါမှမဟုတ် Screen ဒီဇိုင်းများ',
      'Backend / API စာတမ်းနဲ့ Developer Account ဒါမှမဟုတ် ဖြန့်ချိရေးလိုအပ်ချက်များ (ပထမဆုံးစုံစမ်းရာမှာ Password တွေ ထည့်မပို့ပါနဲ့)',
    ],
    process: [
      { title: 'ပထမဗားရှင်း သတ်မှတ်ခြင်း', description: 'မရှိမဖြစ် လုပ်ဆောင်ချက်တွေကို ဦးစားပေးပြီး Android/iOS ပံ့ပိုးမှု၊ Backend လိုအပ်ချက်နဲ့ Release စံနှုန်းတွေကို သဘောတူပါတယ်။' },
      { title: 'Prototype စမ်းသပ်သုံးသပ်ခြင်း', description: 'App တစ်ခုလုံး မရေးခင် Screen Flow တွေနဲ့ အသုံးပြုပုံအဆင့်ဆင့်ကို အတူပြန်စစ်ဆေးပါတယ်။' },
      { title: 'တည်ဆောက်ပြီး စမ်းသပ်ခြင်း', description: 'အပိုင်းလိုက် ပြန်စစ်လို့ရအောင် တည်ဆောက်ပြီး အဓိက Flow တွေ၊ API တုံ့ပြန်ပုံနဲ့ ဖုန်းအခြေအနေအမျိုးမျိုးမှာ စမ်းသပ်ပါတယ်။' },
      { title: 'ဖြန့်ချိဖို့ ပြင်ဆင်ခြင်း', description: 'Release Build တွေ ထုတ်ပြီး Store တင်ရမယ့် လိုအပ်ချက်တွေကို စစ်ဆေးကာ Update နဲ့ Handover လုပ်ငန်းစဉ်ကို မှတ်တမ်းတင်ပေးပါတယ်။' },
    ],
    scopeNote: 'Store Account တွေ၊ ပြင်ပဝန်ဆောင်မှုကြေး၊ Backend ရေးဆွဲခြင်းနဲ့ Launch ပြီးနောက် Update တွေအတွက် Scope ကို သီးခြားသဘောတူဖို့ လိုပါတယ်။ App Store နဲ့ Play Store ခွင့်ပြုချက်နဲ့ ကြာချိန်ကိုတော့ Apple နဲ့ Google ကပဲ ဆုံးဖြတ်ပါတယ်။',
    faqs: [
      { question: 'App တစ်ခုတည်းနဲ့ Android ရော iOS ပါ သုံးလို့ရလား။', answer: 'Cross-platform နည်းလမ်းနဲ့ Code အများစုကို မျှဝေသုံးလို့ရပါတယ်။ ဒါပေမဲ့ အကြံမပြုခင် ဖုန်းရဲ့ Feature တွေ၊ စွမ်းဆောင်ရည်လိုအပ်ချက်နဲ့ Platform ကွာခြားချက်တွေကို အရင်သုံးသပ်ပါတယ်။ တချို့ Feature တွေကတော့ Platform သီးသန့် ရေးရနိုင်ပါတယ်။' },
      { question: 'လက်ရှိ Backend နဲ့ App ကို ချိတ်ဆက်လို့ရလား။', answer: 'ရှိပြီးသား API ရဲ့ Authentication၊ ဒေတာရယူပုံ၊ Documentation နဲ့ တည်ငြိမ်မှုကို စစ်ဆေးပေးနိုင်ပါတယ်။ Backend ပြင်ဖို့ ဒါမှမဟုတ် Endpoint အသစ်ထပ်ထည့်ဖို့ လိုရင် မချိတ်ဆက်ခင် အရင်သတ်မှတ်ဆွေးနွေးပါတယ်။' },
      { question: 'အင်တာနက်မရှိဘဲ Offline သုံးလို့ရမလား။', answer: 'Offline အသုံးပြုမှုကို အစကတည်းက သီးသန့်ဒီဇိုင်းဆွဲရပါတယ်။ ဘယ်လုပ်ဆောင်ချက်နဲ့ ဒေတာတွေကို Offline သုံးမလဲ၊ ဖုန်းထဲမှာ ဘယ်လိုသိမ်းမလဲနဲ့ အင်တာနက်ပြန်ချိတ်ချိန် Sync ဖြစ်တဲ့အခါ မကိုက်ညီမှုတွေကို ဘယ်လိုဖြေရှင်းမလဲဆိုတာ အရင်သဘောတူပါတယ်။' },
      { question: 'App Store / Play Store ပေါ် တင်ပေးလား။', answer: 'Store တင်ဖို့ ပြင်ဆင်ပေးတာနဲ့ ကူညီတင်ပေးတာကို Scope ထဲ ထည့်လို့ရပါတယ်။ သင့်လုပ်ငန်းမှာ သက်ဆိုင်ရာ Developer Account နဲ့ လိုအပ်တဲ့ မူဝါဒအချက်အလက်တွေ ရှိထားဖို့ လိုပါတယ်။ Store ခွင့်ပြုချက်ကိုတော့ ကျွန်တော်တို့အဖွဲ့မဟုတ်ဘဲ Apple ဒါမှမဟုတ် Google ကပဲ ဆုံးဖြတ်ပါတယ်။' },
    ],
  },
)

burmeseServices.push(
  {
    slug: 'cloud-solutions',
    href: '/services/cloud-solutions',
    title: 'Cloud Solutions ဝန်ဆောင်မှု',
    description: 'Cloud Infrastructure စီမံခြင်း၊ Application Deployment နဲ့ Delivery Automation တွေကို ဆောင်ရွက်ပေးပါတယ်။ Environment တွေ ရှင်းလင်းစွာ ခွဲထားနိုင်ဖို့၊ စနစ်အခြေအနေကို စောင့်ကြည့်နိုင်ဖို့နဲ့ ထိန်းသိမ်းရလွယ်တဲ့ Hosting ဖြစ်ဖို့ အလေးထားပါတယ်။',
    introduction: 'Hosting နဲ့ Deployment ကို နောက်မှကပ်စဉ်းစားတာမျိုးမဟုတ်ဘဲ Software ရဲ့ အရေးကြီးတဲ့အပိုင်းအဖြစ် အစကတည်းက စီစဉ်ပေးပါတယ်။ သင့် Application နဲ့ လည်ပတ်မှုလိုအပ်ချက်ကို သုံးသပ်ပြီး သင့် Team ကိုယ်တိုင် နားလည်ထိန်းသိမ်းနိုင်မယ့် Infrastructure နဲ့ Release Workflow တွေကို တည်ဆောက်ပေးပါတယ်။',
    bestFor: 'ပထမဆုံး Production Deployment အတွက် ပြင်ဆင်နေတဲ့အဖွဲ့တွေ၊ ရှိပြီးသား Application ကို ရွှေ့ပြောင်းချင်သူတွေ ဒါမှမဟုတ် အမှားဖြစ်လွယ်တဲ့ Manual Release အဆင့်တွေအစား စနစ်ကျတဲ့ Workflow ပြောင်းချင်တဲ့အဖွဲ့တွေအတွက် အသင့်တော်ဆုံးပါ။',
    scope: [
      { title: 'Infrastructure စစ်ဆေးသုံးသပ်ခြင်း', description: 'အသင့်တော်ဆုံး Environment သတ်မှတ်နိုင်ဖို့ Application မှီခိုနေတဲ့စနစ်တွေ၊ အသုံးပြုမှုပုံစံ၊ ဒေတာလိုအပ်ချက်၊ လက်ရှိ Hosting နဲ့ Team ရဲ့ တာဝန်တွေကို သုံးသပ်ပါတယ်။' },
      { title: 'Environment နဲ့ Deployment', description: 'သဘောတူထားတဲ့ Hosting Resource တွေကို ပြင်ဆင်ပြီး ပရောဂျက်လိုအပ်သလို Development၊ Staging နဲ့ Production Environment တွေကို ခွဲခြားသတ်မှတ်ပါတယ်။' },
      { title: 'CI/CD နဲ့ Delivery Automation', description: 'အမြဲတမ်း တသမတ်တည်း ပြန်သုံးလို့ရတဲ့ Build နဲ့ Deployment အဆင့်တွေ၊ Environment Configuration၊ Rollback နည်းလမ်းနဲ့ Release စစ်ဆေးပုံတွေကို တည်ဆောက်မှတ်တမ်းတင်ပါတယ်။' },
      { title: 'စနစ်လည်ပတ်မှု အခြေခံများ', description: 'သဘောတူထားတဲ့ Workload နဲ့ တာဝန်ခွဲဝေမှုအလိုက် Access Control၊ Application Log၊ Monitoring နဲ့ Backup / Restore လုပ်ငန်းစဉ်တွေကို စီစဉ်ပေးပါတယ်။' },
    ],
    deliverables: [
      'ဝန်ဆောင်မှုတွေ၊ စနစ်ချိတ်ဆက်မှုတွေနဲ့ တာဝန်ခွဲဝေမှုကို ဖော်ပြထားတဲ့ Environment အစီအစဉ်',
      'သဘောတူထားတဲ့ Scope အတွက် Infrastructure Configuration နဲ့ Deployment Workflow များ',
      'Configuration မှတ်တမ်း၊ အသုံးပြုခွင့်လိုအပ်ချက်နဲ့ လည်ပတ်မှုစစ်ဆေးချက်များ',
      'Release၊ Rollback စဉ်းစားရမယ့်အချက်တွေနဲ့ သဘောတူထားတဲ့ Backup / Monitoring ဆိုင်ရာ Runbook လမ်းညွှန်',
    ],
    preparation: [
      'Application ရဲ့ Tech Stack၊ Repository တွေနဲ့ လက်ရှိ Deploy လုပ်နေပုံ အကျဉ်းချုပ်',
      'မျှော်မှန်းထားတဲ့ အသုံးပြုမှု၊ ဒေတာပမာဏ၊ ကန့်သတ်ချက်တွေနဲ့ လက်ရှိကြုံနေရတဲ့ အခက်အခဲများ',
      'လက်ရှိ Cloud Provider၊ အကောင့်ပိုင်ဆိုင်မှုနဲ့ သတ်မှတ်ထားချင်တဲ့ ကုန်ကျစရိတ်ကန့်သတ်ချက်',
      'ဒေတာလုံခြုံမှုအဆင့်၊ Recovery လိုအပ်ချက်နဲ့ လိုက်နာရမယ့် စည်းမျဉ်းများ (Discovery အဆင့်ရောက်မှ လိုအပ်တဲ့အသုံးပြုခွင့်ကို လုံခြုံစွာ စီစဉ်ပါ)',
    ],
    process: [
      { title: 'Workload လေ့လာသုံးသပ်ခြင်း', description: 'လက်ရှိစနစ်အလုပ်လုပ်ပုံ၊ ကန့်သတ်ချက်တွေနဲ့ Deployment အပေါ် သက်ရောက်နိုင်တဲ့ Risk တွေကို အရင်လေ့လာပါတယ်။' },
      { title: 'Environment စီမံခြင်း', description: 'Infrastructure ပုံစံ၊ အကောင့်ပိုင်ဆိုင်မှု၊ Access ခွဲဝေပုံနဲ့ လည်ပတ်ရေးတာဝန် နယ်နိမိတ်တွေကို သဘောတူပါတယ်။' },
      { title: 'ပြင်ဆင်ပြီး ကြိုတင်စမ်းသပ်ခြင်း', description: 'Hosting Resource တွေနဲ့ Delivery Workflow တွေကို Setup လုပ်ပြီး သဘောတူထားတဲ့ Environment မှာ Deployment နဲ့ Recovery အဆင့်တွေကို စမ်းသပ်ပါတယ်။' },
      { title: 'ကူးပြောင်းခြင်းနဲ့ မှတ်တမ်းလွှဲပြောင်းခြင်း', description: 'Release ဒါမှမဟုတ် Migration ကို ညှိနှိုင်းဆောင်ရွက်ပြီး Configuration မှတ်စု၊ စစ်ဆေးချက်နဲ့ လည်ပတ်ရေးလမ်းညွှန်တွေကို လွှဲပြောင်းပေးပါတယ်။' },
    ],
    scopeNote: 'Cloud အကောင့်နဲ့ အသုံးပြုခတွေက သဘောတူထားတဲ့ အကောင့်ပိုင်ရှင်ဘက်က တာဝန်ယူရပါတယ်။ ၂၄ နာရီ Monitoring၊ Incident Response၊ Managed Operations နဲ့ SLA အာမခံချက်တွေက အလိုအလျောက်မပါဝင်ဘဲ သီးခြားသဘောတူညီဖို့ လိုပါတယ်။',
    faqs: [
      { question: 'တခြား Cloud Provider ဆီ မဖြစ်မနေ ပြောင်းဖို့လိုလား။', answer: 'မလိုပါဘူး။ လက်ရှိ Setup၊ Workload၊ သင့် Team ရဲ့ ကျွမ်းဝင်မှုနဲ့ ကန့်သတ်ချက်တွေကို အရင်စစ်ဆေးပါတယ်။ ပြောင်းရွှေ့တာထက် လက်ရှိ Environment ကို ပိုကောင်းအောင် ပြင်ဆင်တာက ပိုသင့်တော်နိုင်ပါတယ်။' },
      { question: 'ရှိပြီးသား Application ကို Migrate လုပ်ပေးနိုင်လား။', answer: 'စနစ်ချိတ်ဆက်မှုတွေ၊ ဒေတာရွှေ့ပြောင်းမှု၊ DNS နဲ့ လက်ခံနိုင်တဲ့ Downtime ကို သုံးသပ်ပြီး Migration Scope သတ်မှတ်ပေးနိုင်ပါတယ်။ စစ်ဆေးမှုနဲ့ Rollback အစီအစဉ် ထည့်သွင်းထားသင့်ပြီး Zero Downtime ကိုတော့ အာမမခံပါဘူး။' },
      { question: 'Cloud လည်ပတ်မှု ကုန်ကျစရိတ်က ဘယ်လိုရှင်းရမလဲ။', answer: 'Cloud Provider ရဲ့ အသုံးပြုခနဲ့ Subscription ကြေးတွေက တည်ဆောက်ရေးဝန်ဆောင်ခနဲ့ သီးခြားဖြစ်ပါတယ်။ ကုန်ကျစရိတ်အဓိကဖြစ်စေတဲ့ အချက်တွေနဲ့ Configuration ရွေးချယ်မှုတွေကို အကြံပြုပေးနိုင်ပေမယ့် တကယ်ကျသင့်ငွေက Provider နှုန်းထား၊ Traffic၊ Storage နဲ့ အသုံးပြုမှုပေါ် မူတည်ပါတယ်။' },
      { question: 'Infrastructure အတွက် ရေရှည် Support ပါဝင်လား။', answer: 'Handover မှာ ဘာတွေပြင်ဆင်ထားပြီး ဘယ်သူက ဆက်လည်ပတ်မလဲဆိုတာ သတ်မှတ်ပေးပါတယ်။ ရေရှည် Support၊ Monitoring ဒါမှမဟုတ် Incident Response လိုအပ်ရင်တော့ သီးခြားဆွေးနွေး သဘောတူရပါတယ်။' },
    ],
  },
  {
    slug: 'custom-software',
    href: '/services/custom-software',
    title: 'Custom Software ဝန်ဆောင်မှု',
    description: 'ပုံသေ Feature စာရင်းတစ်ခုအတိုင်း မဟုတ်ဘဲ သင့်လုပ်ငန်း Workflow၊ Report လိုအပ်ချက်နဲ့ လက်ရှိစနစ်တွေနဲ့ အံဝင်ခွင်ကျဖြစ်မယ့် လုပ်ငန်းသုံး Software၊ အဖွဲ့တွင်းသုံး Tool တွေနဲ့ Integration တွေကို တည်ဆောက်ပေးပါတယ်။',
    introduction: 'ဖိုင်အမျိုးမျိုးမှာ ပြန့်ကျဲနေတဲ့ Spreadsheet တွေနဲ့ အချင်းချင်း မချိတ်ဆက်တဲ့ Tool တွေအစား သင့်လုပ်ငန်းစဉ်နဲ့ ကိုက်ညီတဲ့ Software ကို သုံးနိုင်ပါတယ်။ လက်ရှိအလုပ်လုပ်ပုံကို အရင်လေ့လာပြီး အကျိုးအရှိဆုံး ပြောင်းလဲမှုတွေကို ရွေးထုတ်ကာ စီမံရလွယ်တဲ့ ပထမဗားရှင်းကို စီစဉ်ပေးပါတယ်။',
    bestFor: 'Manual Approval တွေကို ညှိနှိုင်းနေရတဲ့ လုပ်ငန်းတွေ၊ လုပ်ငန်းမှတ်တမ်းတွေ စနစ်တကျ ခြေရာခံချင်သူတွေ၊ Report တွေကို တစ်နေရာတည်း စုစည်းချင်တာ ဒါမှမဟုတ် အချက်အလက် မချိတ်ဆက်သေးတဲ့ စနစ်တွေကို ချိတ်ချင်တဲ့ လုပ်ငန်းတွေအတွက် အသင့်တော်ဆုံးပါ။',
    scope: [
      { title: 'Workflow လေ့လာဆန်းစစ်ခြင်း', description: 'မရှိမဖြစ် လိုအပ်ချက်နဲ့ နောက်မှထည့်လို့ရမယ့် Feature တွေကို ခွဲခြားနိုင်ဖို့ လုပ်ငန်းအဆင့်တွေ၊ တာဝန်လွှဲပြောင်းပုံ၊ ခြွင်းချက်တွေနဲ့ User Role တွေကို ရှင်းရှင်းလင်းလင်း သတ်မှတ်ပါတယ်။' },
      { title: 'လုပ်ငန်းတွင်းသုံး စနစ်များ', description: 'မှတ်တမ်းစီမံတာ၊ Approval ပေးတာ၊ အချိန်ဇယားဆွဲတာ ဒါမှမဟုတ် Inventory စီမံခန့်ခွဲတာလို သဘောတူထားတဲ့ လိုအပ်ချက်တွေအတွက် သုံးရလွယ်တဲ့ UI တွေ တည်ဆောက်ပေးပါတယ်။' },
      { title: 'ဒေတာနဲ့ API ချိတ်ဆက်မှု', description: 'စစ်ဆေးအတည်ပြုပုံနဲ့ ဒေတာပိုင်ဆိုင်မှုစည်းမျဉ်းတွေကို တိတိကျကျ သတ်မှတ်ပြီး ဒေတာဖွဲ့စည်းပုံ၊ Import / Export လုပ်ဆောင်ချက်နဲ့ API ချိတ်ဆက်မှုတွေကို စီစဉ်ပါတယ်။' },
      { title: 'Report နဲ့ Admin Panel', description: 'သင့် Team ဆုံးဖြတ်ရမယ့်ကိစ္စတွေအပေါ် အခြေခံပြီး Dashboard၊ Filter ရှာဖွေမှု၊ Role-based Access နဲ့ Report တွေကို ဖန်တီးပေးပါတယ်။' },
    ],
    deliverables: [
      'Workflow ပြပုံ၊ ဦးစားပေးလိုအပ်ချက်တွေနဲ့ သဘောတူထားတဲ့ လက်ခံအတည်ပြုမှုစံနှုန်းများ',
      'သဘောတူထားတဲ့ User Role၊ ဒေတာစီးဆင်းမှုနဲ့ စနစ်ချိတ်ဆက်မှုတွေ ပါဝင်တဲ့ တည်ဆောက်ပြီးစနစ်',
      'Source Code၊ Deployment လမ်းညွှန်နဲ့ သဘောတူထားတဲ့ ဒေတာ Import / Export Tool များ',
      'သိထားသင့်တဲ့ ကန့်သတ်ချက်နဲ့ နောက်အဆင့်အကြံပြုချက်တွေပါတဲ့ User နဲ့ Admin အတွက် Handover မှတ်စုများ',
    ],
    preparation: [
      'လက်ရှိ Workflow နဲ့ ထပ်တလဲလဲလုပ်နေရတဲ့ ဒါမှမဟုတ် အမှားဖြစ်လွယ်တဲ့ အပိုင်းများ',
      'ဒီလုပ်ငန်းစဉ်ကို သုံးမယ့်သူ၊ Approve လုပ်မယ့်သူ၊ Report ကြည့်မယ့်သူတွေနဲ့ သူတို့ရဲ့ Access လိုအပ်ချက်များ',
      'ကိုယ်ရေးအချက်အလက်တွေ ဖယ်ထားတဲ့ Form၊ Spreadsheet၊ Report နဲ့ ခြွင်းချက်အခြေအနေ နမူနာများ',
      'လက်ရှိစနစ် စာတမ်းတွေ၊ ဒေတာပမာဏနဲ့ လိုအပ်ချက်နဲ့ Feedback အတွက် တာဝန်ခံပေးမယ့်သူ',
    ],
    process: [
      { title: 'လုပ်ငန်းလည်ပတ်ပုံ နားလည်အောင် လေ့လာခြင်း', description: 'တကယ်အလုပ်လုပ်နေတဲ့ ဝန်ထမ်းတွေနဲ့အတူ လုပ်ငန်းအဆင့်တွေ၊ နမူနာမှတ်တမ်းတွေ၊ ခြွင်းချက်နဲ့ Approval စည်းမျဉ်းတွေကို သုံးသပ်ပါတယ်။' },
      { title: 'အသုံးဝင်တဲ့ ပထမဗားရှင်း သတ်မှတ်ခြင်း', description: 'မတည်ဆောက်ခင် အဓိကထားမယ့် Scope၊ ဒေတာဖွဲ့စည်းပုံ၊ User Role နဲ့ လက်ခံအတည်ပြုမှုစံနှုန်းတွေကို သဘောတူပါတယ်။' },
      { title: 'Feedback ယူပြီး တည်ဆောက်ခြင်း', description: 'ပြန်စစ်ဆေးလို့ရအောင် Workflow တစ်ခုချင်းစီကို တည်ဆောက်ပြီး နမူနာဒေတာနဲ့ တကယ့်လုပ်ငန်းအခြေအနေတွေနဲ့ စမ်းသပ်ပါတယ်။' },
      { title: 'စတင်အသုံးပြုခြင်းနဲ့ Handover', description: 'ဒေတာပြင်ဆင်မှုနဲ့ Rollout ကို စီစဉ်ပြီး အဓိက Workflow တွေကို ရှင်းပြကာ စီမံခန့်ခွဲပုံနဲ့ နောက်ဆက်တွဲလုပ်စရာတွေကို မှတ်တမ်းတင်ပေးပါတယ်။' },
    ],
    scopeNote: 'ဒေတာသန့်စင်ခြင်း၊ ယခင်ဒေတာဟောင်းတွေ ရွှေ့ပြောင်းခြင်း၊ ပြင်ပ Software လိုင်စင်တွေ၊ သီးသန့်ဥပဒေစည်းမျဉ်း လိုအပ်ချက်တွေနဲ့ ရေရှည် Support ကိုတော့ သီးခြားအကဲဖြတ်ရပါတယ်။ ပထမဗားရှင်းထဲ အလိုအလျောက်ပါဝင်တယ်လို့ မယူဆရပါဘူး။',
    faqs: [
      { question: 'အသစ်မရေးဘဲ ရှိပြီးသား Software တစ်ခုခု သုံးသင့်လား။', answer: 'တစ်ခါတလေ ရှိပြီးသား Software က ပိုအဆင်ပြေတတ်ပါတယ်။ Discovery အဆင့်မှာ သင့်လုပ်ငန်းရဲ့ အဓိကလိုအပ်ချက်တွေနဲ့ ရှိပြီးသား Tool တွေကို နှိုင်းယှဉ်ပေးပါတယ်။ ပုံမှန် Feature တွေကို အကြောင်းမဲ့ပြန်ရေးတာမျိုး မလုပ်ဘဲ တကယ်ကွာဟနေတဲ့ လိုအပ်ချက်အတွက်ပဲ Custom Development ကို ရွေးချယ်ပါတယ်။' },
      { question: 'လက်ရှိ Excel / Spreadsheet ဒေတာတွေကို စနစ်ထဲ ထည့်သုံးလို့ရလား။', answer: 'နမူနာဖိုင်တွေကို စစ်ဆေးပြီး Import လုပ်မယ့်နည်းလမ်း သတ်မှတ်ပေးနိုင်ပါတယ်။ Migration Scope မသတ်မှတ်ခင် Field Mapping၊ ထပ်နေတဲ့မှတ်တမ်းတွေ၊ လွတ်နေတဲ့အချက်အလက်တွေနဲ့ Validation အပိုင်းကို အရင်စစ်ဆေးရပါတယ်။' },
      { question: 'ဝန်ထမ်းတစ်ယောက်ချင်းစီအတွက် အသုံးပြုခွင့် ခွဲပေးလို့ရလား။', answer: 'ရပါတယ်။ Role-based Access ကို လိုအပ်ချက်ထဲ ထည့်သွင်းနိုင်ပါတယ်။ ဘယ်သူက ကြည့်ခွင့်၊ အသစ်ထည့်ခွင့်၊ ပြင်ခွင့်၊ Approve လုပ်ခွင့် ဒါမှမဟုတ် Export ထုတ်ခွင့်ရှိမလဲဆိုတာ သတ်မှတ်ပြီး Workflow အတိုင်း စမ်းသပ်ပေးပါတယ်။' },
      { question: 'ပထမဗားရှင်းပြီးမှ Feature အသစ်တွေ ထပ်ထည့်လို့ရလား။', answer: 'လုပ်ငန်းတွင်းစနစ်အများစုအတွက် အဆင့်လိုက် တိုးချဲ့သွားတာက ပိုလက်တွေ့ကျပါတယ်။ နောက်ပိုင်းထည့်ချင်တဲ့ Idea တွေကို ဦးစားပေးစာရင်းထဲ ထည့်ထားပြီး တစ်ခုချင်းစီကို User Feedback၊ ဒေတာပြောင်းလဲမှုနဲ့ Maintenance လိုအပ်ချက်ပေါ်မူတည်ပြီး သုံးသပ်ပေးပါတယ်။' },
    ],
  },
)

/** Localized copy has exactly the same public shape and stable routes as English. */
export function getServices(locale: Locale): Service[] {
  return locale === 'my' ? burmeseServices : services
}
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
    description: 'မြန်မာနိုင်ငံရှိ လုပ်ငန်းများအတွက် Responsive Website၊ Customer Portal နှင့် Web App များကို တည်ဆောက်ပေးပါသည်။ အကြောင်းအရာ ရှင်းလင်းမှု၊ လက်တွေ့အသုံးဝင်သော စနစ်ချိတ်ဆက်မှုနှင့် ရေရှည်ထိန်းသိမ်းရလွယ်ကူသော Code ကို အလေးထားပါသည်။',
    introduction: 'လုပ်ငန်းစိတ်ကူးအသစ်ကို အကောင်အထည်ဖော်ရန်ဖြစ်စေ၊ ရှိပြီးသား Website ကို အဆင့်မြှင့်ရန်ဖြစ်စေ အသုံးပြုရလွယ်ကူသော Digital အတွေ့အကြုံတစ်ခု ဖန်တီးပေးပါသည်။ အကြောင်းအရာ၊ User Flow နှင့် နည်းပညာအခြေခံတို့ကို အတူတကွ စီစဉ်၍ ဝင်ရောက်အသုံးပြုသူများနှင့် ထိန်းသိမ်းမည့်အဖွဲ့ နှစ်ဖက်လုံးအတွက် အဆင်ပြေအောင် တည်ဆောက်ပါသည်။',
    bestFor: 'ဝန်ဆောင်မှုများကို အွန်လိုင်းတွင် မိတ်ဆက်လိုသော၊ ရှိပြီးသား Website ကို အဆင့်မြှင့်လိုသော၊ Customer Portal သို့မဟုတ် Browser မှ အသုံးပြုနိုင်သည့် ထုတ်ကုန် တည်ဆောက်လိုသော လုပ်ငန်းများ။',
    scope: [
      { title: 'လုပ်ငန်းနှင့် ဝန်ဆောင်မှု Website များ', description: 'သင့်ပရိသတ်နှင့် အကြောင်းအရာကို အခြေခံ၍ စာမျက်နှာဖွဲ့စည်းပုံ၊ Responsive ဒီဇိုင်း၊ ရှင်းလင်းသည့် ဝန်ဆောင်မှုအချက်အလက်နှင့် ဆက်သွယ်စုံစမ်းရန် လမ်းကြောင်းများကို စီစဉ်တည်ဆောက်ပါသည်။' },
      { title: 'Portal နှင့် Web App များ', description: 'လိုအပ်ချက်များ ဆွေးနွေးသတ်မှတ်စဉ် အတည်ပြုထားသော User Role နှင့် Workflow များအတိုင်း အကောင့်စနစ်၊ Dashboard၊ Form များနှင့် Admin Tool များကို တည်ဆောက်ပါသည်။' },
      { title: 'အကြောင်းအရာနှင့် API ချိတ်ဆက်မှု', description: 'အသုံးပြုခွင့်၊ ဒေတာပုံစံနှင့် ဝန်ဆောင်မှုပေးသူ၏ ကန့်သတ်ချက်များကို စစ်ဆေးပြီးနောက် Content တည်းဖြတ်ရန် နည်းလမ်းများနှင့် လက်ရှိ API သို့မဟုတ် လုပ်ငန်းသုံးစနစ်များ ချိတ်ဆက်မှုကို စီစဉ်ပါသည်။' },
      { title: 'Launch အတွက် နည်းပညာအခြေခံ', description: 'စနစ်ကျသော HTML ဖွဲ့စည်းပုံ၊ Page Metadata၊ Keyboard Accessibility စစ်ဆေးခြင်း၊ Responsive စမ်းသပ်ခြင်းနှင့် သဘောတူထားသော Hosting အတွက် Deployment ပြင်ဆင်မှုတို့ ပါဝင်ပါသည်။' },
    ],
    deliverables: [
      'သဘောတူထားသော Sitemap၊ ဦးစားပေး User Flow များနှင့် စာမျက်နှာ သို့မဟုတ် Feature လိုအပ်ချက်များ။',
      'အတည်ပြုထားသော Scope အတွက် Responsive UI ဒီဇိုင်းနှင့် တည်ဆောက်ပြီးသား Website။',
      'Source Code နှင့် သဘောတူထားသော Deployment Environment အတွက် ပြင်ဆင်မှုလမ်းညွှန်။',
      'အကြောင်းအရာ ပြင်ဆင်နည်း၊ သိရှိထားသော ကန့်သတ်ချက်များနှင့် ဆက်လက်ဦးစားပေးဆောင်ရွက်ရန် အချက်များပါဝင်သည့် Handover။',
    ],
    preparation: [
      'ရည်ရွယ်ထားသော ပရိသတ်၊ အဓိကလုပ်ငန်းရည်မှန်းချက်နှင့် ဝင်ရောက်သူများကို လုပ်ဆောင်စေလိုသည့် အရာများ။',
      'စာမျက်နှာစာရင်း၊ မူကြမ်းစာသား၊ Brand ဖိုင်များနှင့် လိုအပ်သော ဘာသာစကားများ။',
      'လက်ရှိ Website လင့်ခ်နှင့် အသုံးဝင်သည်ဟု ယူဆထားသော ဒီဇိုင်း သို့မဟုတ် Feature နမူနာများ။',
      'Domain၊ Hosting၊ Content စီမံသည့်ကိရိယာနှင့် ချိတ်ဆက်ရန်လိုသော စနစ်များ၏ အချက်အလက်။ Scope သဘောတူပြီးမှ အသုံးပြုခွင့်ကို လုံခြုံစွာ မျှဝေပါ။',
    ],
    process: [
      { title: 'အသုံးပြုမှုလမ်းကြောင်း သတ်မှတ်ခြင်း', description: 'ရည်မှန်းချက်နှင့် အကြောင်းအရာကို သုံးသပ်ပြီး Sitemap၊ အရေးကြီးသော User Flow များနှင့် လက်ခံအတည်ပြုမည့် စံနှုန်းများကို သဘောတူပါသည်။' },
      { title: 'ဒီဇိုင်းရေးဆွဲခြင်းနှင့် သုံးသပ်ခြင်း', description: 'စာမျက်နှာဖွဲ့စည်းပုံနှင့် Responsive ဒီဇိုင်းများကို ရေးဆွဲပြီး တည်ဆောက်မှု မတိုးချဲ့မီ အတူပြန်လည်သုံးသပ်ပါသည်။' },
      { title: 'တည်ဆောက်ခြင်းနှင့် စမ်းသပ်ခြင်း', description: 'စာမျက်နှာနှင့် စနစ်ချိတ်ဆက်မှုများကို အကောင်အထည်ဖော်ပြီး သက်ဆိုင်ရာ စက်နှင့် Browser များတွင် သဘောတူထားသော လုပ်ဆောင်ချက်များကို စစ်ဆေးပါသည်။' },
      { title: 'Launch နှင့် Handover', description: 'Deployment ပြင်ဆင်၍ Launch မလုပ်မီ စစ်ဆေးချက်များကို သုံးသပ်ကာ Website ကို စီမံခန့်ခွဲနည်း ရှင်းလင်းလွှဲပြောင်းပေးပါသည်။' },
    ],
    scopeNote: 'အကြောင်းအရာရေးသားခြင်း၊ ဘာသာပြန်ခြင်း၊ Hosting ကြေး၊ အခပေးစနစ်ချိတ်ဆက်မှုနှင့် ရေရှည် Maintenance တို့ကို သီးခြားဆွေးနွေးပါသည်။ SEO Metadata နှင့် နည်းပညာအခြေခံ ပြင်ဆင်ပေးခြင်းသည် Search Ranking ကို အာမမခံပါ။',
    faqs: [
      { question: 'အသစ်ပြန်မတည်ဆောက်ဘဲ လက်ရှိ Website ကို အဆင့်မြှင့်နိုင်ပါသလား။', answer: 'ရပါသည်။ လက်ရှိ Code၊ အကြောင်းအရာ၊ Hosting နှင့် အဓိကပြဿနာများကို ဦးစွာသုံးသပ်ပါသည်။ ထိုသုံးသပ်ချက်အပေါ်မူတည်၍ လိုအပ်သည့်နေရာကိုသာ ပြင်ဆင်ခြင်း သို့မဟုတ် အသစ်ပြန်တည်ဆောက်ခြင်း မည်သည်က ပိုလက်တွေ့ကျမည်ကို ဆုံးဖြတ်ပါသည်။' },
      { question: 'ကျွန်ုပ်တို့အဖွဲ့က အကြောင်းအရာကို ကိုယ်တိုင်ပြင်ဆင်နိုင်မည်လား။', answer: 'Content တည်းဖြတ်နိုင်မှုကို Scope တွင် ထည့်သွင်းနိုင်ပါသည်။ မည်သူက မည်သည့်အကြိမ်နှုန်းဖြင့် ပြင်ဆင်မည်ကို ဆွေးနွေးပြီး မလိုအပ်သောစနစ် ထပ်မထည့်ဘဲ လိုအပ်ချက်နှင့် ကိုက်ညီသည့် တည်းဖြတ်နည်းကို ရွေးချယ်ပါသည်။' },
      { question: 'Website တွင် ဘာသာစကားတစ်မျိုးထက်ပို၍ အသုံးပြုနိုင်ပါသလား။', answer: 'ဘာသာစကားစုံ စာမျက်နှာများကို အစကတည်းက စီစဉ်နိုင်ပါသည်။ ဘာသာစကားများ၊ ဘာသာပြန်စာကို ပံ့ပိုး၍ အတည်ပြုမည့်သူနှင့် နောက်ပိုင်းထိန်းသိမ်းမည့်နည်းကို သဘောတူရန် လိုပါသည်။' },
      { question: 'ပရောဂျက် Timeline ကို မည်သည့်အချက်များက သတ်မှတ်ပါသလဲ။', answer: 'စာမျက်နှာပုံစံအရေအတွက်၊ Feature များ၊ စနစ်ချိတ်ဆက်မှု၊ အကြောင်းအရာအဆင်သင့်ဖြစ်မှုနှင့် ပြန်လည်သုံးသပ်နိုင်မည့် အချိန်တို့အပေါ် မူတည်ပါသည်။ ထိုဆက်စပ်လိုအပ်ချက်များကို သုံးသပ်ပြီးမှ Milestone များကို ဆွေးနွေးသတ်မှတ်ပါသည်။' },
    ],
  },
]

burmeseServices.push(
  {
    slug: 'mobile-app-development',
    href: '/services/mobile-app-development',
    title: 'Mobile App Development ဝန်ဆောင်မှု',
    description: 'ဖောက်သည်များနှင့် ကွင်းဆင်းဝန်ထမ်းများအတွက် Mobile App များကို စီမံခြင်း၊ UI ဒီဇိုင်းရေးဆွဲခြင်းနှင့် Cross-platform တည်ဆောက်ခြင်းအထိ ဆောင်ရွက်ပေးပါသည်။ လက်တွေ့ကျသော Release နှင့် Handover အစီအစဉ်များလည်း ပါဝင်ပါသည်။',
    introduction: 'အသုံးပြုသူများ အမှန်တကယ် လုပ်ဆောင်လိုသည့်အရာများကို အခြေခံ၍ Mobile App ကို တည်ဆောက်ပါသည်။ ပထမဗားရှင်းတွင် မရှိမဖြစ် ပါဝင်ရမည့်အချက်များကို သတ်မှတ်ပြီး Backend နှင့် ချိတ်ဆက်ပုံကို စီစဉ်ကာ အသုံးပြုမည့်စက်များ၊ အင်တာနက်အခြေအနေနှင့် Release လိုအပ်ချက်များကို အစောပိုင်းကတည်းက ထည့်သွင်းစဉ်းစားပါသည်။',
    bestFor: 'ဖောက်သည်အသုံးပြုမည့် App တည်ဆောက်လိုသော၊ ကွင်းဆင်းဝန်ထမ်းများကို လုပ်ငန်းသုံးစနစ်များ အသုံးပြုစေလိုသော၊ သို့မဟုတ် ရည်ရွယ်ချက်တိကျသည့် Mobile ထုတ်ကုန်စိတ်ကူးကို စမ်းသပ်လိုသော အဖွဲ့များ။',
    scope: [
      { title: 'ထုတ်ကုန်နှင့် Platform စီမံခြင်း', description: 'Cross-platform သို့မဟုတ် Platform သီးသန့်နည်းကို မရွေးချယ်မီ ပထမဗားရှင်း၊ ရည်ရွယ်ထားသောစက်များ၊ User Role နှင့် Platform လိုအပ်ချက်များကို သတ်မှတ်ပါသည်။' },
      { title: 'Mobile UI/UX ဒီဇိုင်း', description: 'သေးငယ်သောမျက်နှာပြင်နှင့် Touch အသုံးပြုမှုအတွက် လုပ်ဆောင်ရမည့်အလုပ်ကို အဓိကထားသော Screen များ၊ Navigation၊ Form များနှင့် Loading သို့မဟုတ် Error အခြေအနေများကို ဒီဇိုင်းဆွဲပါသည်။' },
      { title: 'App နှင့် API ချိတ်ဆက်ခြင်း', description: 'သဘောတူထားသော App Flow များကို ရေးဆွဲ၍ သင့် Backend နှင့် ချိတ်ဆက်ပါသည်။ Notification၊ စက်၏သီးသန့်လုပ်ဆောင်ချက်နှင့် Offline အသုံးပြုမှုကို တစ်ခုချင်းစီ သုံးသပ်ပါသည်။' },
      { title: 'စမ်းသပ်ခြင်းနှင့် Release ပြင်ဆင်ခြင်း', description: 'သဘောတူထားသော စက်အမျိုးအစားများတွင် အဓိကလုပ်ဆောင်ချက်များကို စစ်ဆေးပြီး ရွေးချယ်ထားသော ဖြန့်ချိမည့်နည်းလမ်းအတွက် Build နှင့် တင်သွင်းရမည့် အချက်အလက်များကို ပြင်ဆင်ပါသည်။' },
    ],
    deliverables: [
      'သတ်မှတ်ထားသော Release Scope၊ User Flow များနှင့် Platform လိုအပ်ချက်များ။',
      'Screen ဒီဇိုင်းများနှင့် သဘောတူထားသော Platform များအတွက် တည်ဆောက်ပြီးသော App။',
      'Source Code၊ Build လုပ်နည်းလမ်းညွှန်နှင့် စနစ်ချိတ်ဆက်မှု မှတ်စုများ။',
      'Release ပြင်ဆင်မှုမှတ်စု၊ စမ်းသပ်မှုတွေ့ရှိချက်နှင့် နောင် Update များအတွက် Handover။',
    ],
    preparation: [
      'အဓိကဖြေရှင်းလိုသော ပြဿနာ၊ ရည်ရွယ်ထားသော အသုံးပြုသူနှင့် ပထမဗားရှင်းတွင် ဆောင်ရွက်နိုင်ရမည့် အလုပ်များ။',
      'ရည်ရွယ်ထားသော Platform များ (Android / iOS)၊ ပုံမှန်အသုံးပြုမည့်စက်များနှင့် မျှော်မှန်းထားသော အင်တာနက်အခြေအနေ။',
      'Brand ဖိုင်များ၊ နမူနာအကြောင်းအရာနှင့် ရှိပြီးသား App သို့မဟုတ် Screen ဒီဇိုင်းများ။',
      'Backend နှင့် API စာတမ်း၊ Developer Account သို့မဟုတ် ဖြန့်ချိရေးလိုအပ်ချက် အချက်အလက်များ။ ပထမဆုံးစုံစမ်းမေးမြန်းရာတွင် Password များ မပို့ပါနှင့်။',
    ],
    process: [
      { title: 'ပထမဗားရှင်း သတ်မှတ်ခြင်း', description: 'မရှိမဖြစ်အလုပ်များကို ဦးစားပေးပြီး ပံ့ပိုးမည့် Platform၊ Backend မှီခိုမှုနှင့် Release စံနှုန်းများကို သဘောတူပါသည်။' },
      { title: 'Prototype ပြုလုပ်ခြင်း', description: 'App အပြည့်အစုံ မတည်ဆောက်မီ Screen Flow များနှင့် အပြန်အလှန်တုံ့ပြန်မှုအခြေအနေများကို သုံးသပ်ပါသည်။' },
      { title: 'တည်ဆောက်ခြင်းနှင့် စမ်းသပ်ခြင်း', description: 'ပြန်လည်သုံးသပ်နိုင်သော အပိုင်းငယ်များအလိုက် တည်ဆောက်ပြီး အရေးကြီးသော Flow များ၊ API တုံ့ပြန်ပုံနှင့် စက်အခြေအနေများကို စမ်းသပ်ပါသည်။' },
      { title: 'ဖြန့်ချိရန် ပြင်ဆင်ခြင်း', description: 'Release Build များတည်ဆောက်၍ တင်သွင်းရေးလိုအပ်ချက်များကို သုံးသပ်ကာ Update နှင့် Handover လုပ်ငန်းစဉ်ကို မှတ်တမ်းတင်ပါသည်။' },
    ],
    scopeNote: 'Store Account များ၊ ပြင်ပဝန်ဆောင်မှုကြေး၊ Backend ရေးဆွဲခြင်းနှင့် Launch ပြီးနောက် Update များအတွက် Scope ကို သဘောတူရန် လိုပါသည်။ App Store နှင့် Play Store ၏ သုံးသပ်ဆုံးဖြတ်မှုနှင့် ခွင့်ပြုချိန်ကို သက်ဆိုင်ရာ Platform ပိုင်ရှင်ကသာ ဆုံးဖြတ်ပါသည်။',
    faqs: [
      { question: 'App တစ်ခုတည်းကို Android နှင့် iOS နှစ်မျိုးလုံးတွင် အသုံးပြုနိုင်ပါသလား။', answer: 'Cross-platform နည်းလမ်းဖြင့် Code အများစုကို မျှဝေအသုံးပြုနိုင်ပါသည်။ သို့သော် အကြံပြုချက်မပေးမီ စက်၏လုပ်ဆောင်ချက်၊ စွမ်းဆောင်ရည်လိုအပ်ချက်နှင့် Platform ကွာခြားချက်များကို သုံးသပ်ပါသည်။ အချို့ Feature များအတွက် Platform သီးသန့် ရေးဆွဲရနိုင်ပါသည်။' },
      { question: 'လက်ရှိ Backend နှင့် App ကို ချိတ်ဆက်နိုင်ပါသလား။', answer: 'ရှိပြီးသား API ၏ Authentication၊ ဒေတာအသုံးပြုခွင့်၊ စာတမ်းနှင့် ယုံကြည်စိတ်ချရမှုကို သုံးသပ်နိုင်ပါသည်။ Backend ပြင်ဆင်ခြင်း သို့မဟုတ် Endpoint အသစ် လိုအပ်ပါက မချိတ်ဆက်မီ ဖော်ထုတ်၍ Scope သတ်မှတ်ပါသည်။' },
      { question: 'အင်တာနက်မရှိဘဲ Offline အသုံးပြုနိုင်ပါသလား။', answer: 'Offline အသုံးပြုမှုကို သီးသန့်စီစဉ်ရပါသည်။ မည်သည့်အလုပ်နှင့် ဒေတာများကို Offline အသုံးပြုနိုင်မည်၊ စက်ပေါ်တွင် မည်သို့သိမ်းမည်နှင့် ဒေတာပြန်ချိတ်ဆက်ရာတွင် Sync မကိုက်ညီမှုများကို မည်သို့ဖြေရှင်းမည်တို့ကို သဘောတူပါသည်။' },
      { question: 'App Store / Play Store သို့ တင်သွင်းပေးပါသလား။', answer: 'တင်သွင်းရန်ပြင်ဆင်ခြင်းနှင့် ကူညီပေးခြင်းကို ထည့်သွင်းနိုင်ပါသည်။ သင့်လုပ်ငန်းတွင် သင့်လျော်သော Developer Account နှင့် လိုအပ်သည့်မူဝါဒအချက်အလက် ရှိရပါမည်။ Store ခွင့်ပြုချက်ကို ဆော့ဖ်ဝဲရေးဆွဲရေးအဖွဲ့မဟုတ်ဘဲ Apple သို့မဟုတ် Google ကသာ ဆုံးဖြတ်ပါသည်။' },
    ],
  },
)

burmeseServices.push(
  {
    slug: 'cloud-solutions',
    href: '/services/cloud-solutions',
    title: 'Cloud Solutions ဝန်ဆောင်မှု',
    description: 'Cloud Infrastructure စီမံခြင်း၊ Application Deployment နှင့် Delivery Automation တို့ကို ဆောင်ရွက်ပေးပါသည်။ Environment များကို ရှင်းလင်းစွာ ခွဲခြားနိုင်ရန်၊ လည်ပတ်မှုကို စောင့်ကြည့်နိုင်ရန်နှင့် ထိန်းသိမ်းရလွယ်ကူသော Hosting ဖြစ်စေရန် အလေးထားပါသည်။',
    introduction: 'Hosting နှင့် Deployment ကို နောက်မှစဉ်းစားခြင်းထက် Software ၏ အရေးပါသောအစိတ်အပိုင်းအဖြစ် အစကတည်းက ထည့်သွင်းစီစဉ်ပါသည်။ Application နှင့် လည်ပတ်မှုလိုအပ်ချက်များကို သုံးသပ်၍ သင့်အဖွဲ့ နားလည်ထိန်းသိမ်းနိုင်မည့် Infrastructure နှင့် Release Workflow များကို ရေးဆွဲပေးပါသည်။',
    bestFor: 'ပထမဆုံး Production Deployment အတွက် ပြင်ဆင်နေသော၊ ရှိပြီးသား Application ကို ရွှေ့ပြောင်းလိုသော၊ သို့မဟုတ် အမှားဖြစ်လွယ်သည့် Manual Release အဆင့်များကို စနစ်ကျသော Workflow ဖြင့် အစားထိုးလိုသော အဖွဲ့များ။',
    scope: [
      { title: 'Infrastructure သုံးသပ်ခြင်း', description: 'သင့်လျော်သော Environment ကို သတ်မှတ်ရန် Application မှီခိုသည့်စနစ်များ၊ အသုံးပြုမှုပုံစံ၊ ဒေတာလိုအပ်ချက်၊ လက်ရှိ Hosting နှင့် အဖွဲ့၏ တာဝန်များကို သုံးသပ်ပါသည်။' },
      { title: 'Environment နှင့် Deployment', description: 'သဘောတူထားသော Hosting Resource များကို ပြင်ဆင်၍ ပရောဂျက်လိုအပ်သလို Development၊ Staging နှင့် Production Environment များကို ခွဲခြားသတ်မှတ်ပါသည်။' },
      { title: 'CI/CD နှင့် Delivery Automation', description: 'ထပ်ခါတလဲလဲ လုပ်ဆောင်နိုင်သော Build နှင့် Deployment အဆင့်များ၊ Environment Configuration၊ Rollback နည်းလမ်းနှင့် Release သုံးသပ်မှုတို့ကို တည်ဆောက်မှတ်တမ်းတင်ပါသည်။' },
      { title: 'လည်ပတ်မှုအခြေခံ စီမံခြင်း', description: 'သဘောတူထားသော Workload နှင့် တာဝန်ခွဲဝေမှုအတွက် သင့်လျော်သော Access Control၊ Application Log၊ Monitoring နှင့် Backup / Restore လုပ်ငန်းစဉ်များကို စီစဉ်ပါသည်။' },
    ],
    deliverables: [
      'ဝန်ဆောင်မှုများ၊ မှီခိုဆက်နွယ်မှုများနှင့် ပိုင်ဆိုင်မှုတာဝန်များကို ဖော်ပြသော Environment အစီအစဉ်။',
      'သဘောတူထားသော Scope အတွက် Infrastructure Configuration နှင့် Deployment Workflow များ။',
      'မှတ်တမ်းတင်ထားသော Configuration၊ အသုံးပြုခွင့်လိုအပ်ချက်နှင့် လည်ပတ်မှုစစ်ဆေးချက်များ။',
      'Release၊ Rollback စဉ်းစားရမည့်အချက်များနှင့် သဘောတူထားသော Backup သို့မဟုတ် Monitoring ဆိုင်ရာ Runbook လမ်းညွှန်။',
    ],
    preparation: [
      'Application ၏ Tech Stack၊ Repository များနှင့် လက်ရှိ Deployment လုပ်ဆောင်ပုံ ခြုံငုံဖော်ပြချက်။',
      'မျှော်မှန်းအသုံးပြုမှု၊ ဒေတာပမာဏ၊ လည်ပတ်မှုကန့်သတ်ချက်နှင့် ကြုံတွေ့နေရသော အခက်အခဲများ။',
      'လက်ရှိ Cloud ဝန်ဆောင်မှုပေးသူ၊ အကောင့်ပိုင်ဆိုင်မှုနှင့် သတ်မှတ်လိုသော အသုံးစရိတ်ကန့်သတ်ချက်။',
      'ဒေတာလုံခြုံမှုအဆင့်၊ ပြန်လည်ရယူရန်လိုအပ်ချက်နှင့် သင့်အဖွဲ့လိုက်နာရမည့် သတ်မှတ်ချက်များ။ လိုအပ်ချက်ဆွေးနွေးစဉ် ကန့်သတ်အသုံးပြုခွင့်ကို လုံခြုံစွာ စီစဉ်ပါ။',
    ],
    process: [
      { title: 'Workload သုံးသပ်ခြင်း', description: 'လက်ရှိလုပ်ဆောင်ပုံ၊ လည်ပတ်မှုကန့်သတ်ချက်နှင့် Deployment အပေါ် သက်ရောက်သော Risk သို့မဟုတ် မှီခိုမှုများကို လေ့လာပါသည်။' },
      { title: 'Environment စီမံခြင်း', description: 'Infrastructure နည်းလမ်း၊ အကောင့်ပိုင်ဆိုင်မှု၊ အသုံးပြုခွင့်ပုံစံနှင့် လည်ပတ်ရေးတာဝန်ခွဲဝေမှုများကို သဘောတူပါသည်။' },
      { title: 'ပြင်ဆင်ခြင်းနှင့် စမ်းသပ်ခြင်း', description: 'Hosting Resource များနှင့် Delivery Workflow များကို ပြင်ဆင်ပြီး သဘောတူထားသော Environment တွင် Deployment နှင့် Recovery အဆင့်များကို စစ်ဆေးပါသည်။' },
      { title: 'ကူးပြောင်းခြင်းနှင့် မှတ်တမ်းတင်ခြင်း', description: 'Release သို့မဟုတ် Migration ကို ညှိနှိုင်းဆောင်ရွက်ပြီး Configuration မှတ်စု၊ စစ်ဆေးချက်နှင့် လည်ပတ်ရေးလုပ်ငန်းစဉ်များကို လွှဲပြောင်းပေးပါသည်။' },
    ],
    scopeNote: 'Cloud အကောင့်နှင့် အသုံးပြုခများကို သဘောတူထားသော အကောင့်ပိုင်ရှင်က တာဝန်ယူရပါသည်။ အဆက်မပြတ် Monitoring၊ Incident Response၊ Managed Operations နှင့် SLA အာမခံချက်တို့ အလိုအလျောက်မပါဝင်ဘဲ သီးခြားသဘောတူညီရန် လိုပါသည်။',
    faqs: [
      { question: 'အခြား Cloud ဝန်ဆောင်မှုပေးသူထံ ပြောင်းရန် လိုပါသလား။', answer: 'မဖြစ်မနေ ပြောင်းရန်မလိုပါ။ လက်ရှိ Setup၊ Workload၊ အဖွဲ့၏ကျွမ်းဝင်မှုနှင့် ကန့်သတ်ချက်များကို ဦးစွာသုံးသပ်ပါသည်။ ရွှေ့ပြောင်းခြင်းထက် လက်ရှိ Environment ကို ပိုကောင်းအောင်ပြင်ဆင်ခြင်းက ပိုသင့်လျော်နိုင်ပါသည်။' },
      { question: 'ရှိပြီးသား Application ကို Migrate လုပ်ပေးနိုင်ပါသလား။', answer: 'မှီခိုဆက်နွယ်မှုများ၊ ဒေတာလွှဲပြောင်းရေးလိုအပ်ချက်၊ DNS နှင့် လက်ခံနိုင်သော Downtime တို့ကို သုံးသပ်ပြီး Migration Scope သတ်မှတ်နိုင်ပါသည်။ စစ်ဆေးအတည်ပြုခြင်းနှင့် Rollback နည်းလမ်းတို့ကို အစီအစဉ်တွင် ထည့်သွင်းသင့်ပြီး Zero Downtime ကို အာမမခံပါ။' },
      { question: 'Cloud လည်ပတ်မှုကုန်ကျစရိတ်ကို မည်သို့တွက်ချက်ပါသလဲ။', answer: 'ဝန်ဆောင်မှုပေးသူ၏ အသုံးပြုခနှင့် Subscription ကြေးများသည် တည်ဆောက်ရေးအလုပ်ခနှင့် သီးခြားဖြစ်ပါသည်။ အဓိကကုန်ကျစရိတ်ဖြစ်စေသော အချက်များနှင့် Configuration ပုံစံများကို သုံးသပ်ပေးနိုင်သော်လည်း အမှန်တကယ်ကျသင့်ငွေသည် ဝန်ဆောင်မှုပေးသူနှုန်းထား၊ Traffic၊ Storage နှင့် အသုံးပြုမှုပေါ် မူတည်ပါသည်။' },
      { question: 'Infrastructure အတွက် ရေရှည် Support ပါဝင်ပါသလား။', answer: 'Handover တွင် မည်သည့်အရာများ ပြင်ဆင်ထားပြီး မည်သူက လည်ပတ်မည်ကို သတ်မှတ်ပါသည်။ ရေရှည် Support၊ Monitoring သို့မဟုတ် Incident Response တို့ကို သီးခြားဆွေးနွေးသဘောတူရန် လိုပါသည်။' },
    ],
  },
  {
    slug: 'custom-software',
    href: '/services/custom-software',
    title: 'Custom Software ဝန်ဆောင်မှု',
    description: 'ပုံသေ Feature စာရင်းတစ်ခုအတိုင်း မဟုတ်ဘဲ သင့်လုပ်ငန်း Workflow၊ အစီရင်ခံစာလိုအပ်ချက်နှင့် လက်ရှိစနစ်များကို အခြေခံ၍ လုပ်ငန်းသုံး Software၊ အဖွဲ့တွင်းသုံးစနစ်များနှင့် Integration များကို တည်ဆောက်ပေးပါသည်။',
    introduction: 'ဖိုင်အမျိုးမျိုးတွင် ပြန့်ကျဲနေသော Spreadsheet များနှင့် အချင်းချင်း မချိတ်ဆက်ထားသော စနစ်များအစား သင့်လုပ်ငန်းစဉ်နှင့် ကိုက်ညီသော Software ကို အသုံးပြုနိုင်ပါသည်။ လက်ရှိလုပ်ကိုင်ပုံကို ဦးစွာလေ့လာ၍ အကျိုးအရှိဆုံး ပြောင်းလဲမှုများကို ရွေးချယ်ကာ စီမံရလွယ်ကူသည့် ပထမဗားရှင်းကို စီစဉ်ပေးပါသည်။',
    bestFor: 'လူကိုယ်တိုင် ဆောင်ရွက်ရသော ခွင့်ပြုအတည်ပြုမှုများကို ညှိနှိုင်းနေသော၊ လည်ပတ်ရေးမှတ်တမ်းများကို ခြေရာခံနေသော၊ အစီရင်ခံစာများကို စုစည်းလိုသော သို့မဟုတ် အချက်အလက် မမျှဝေနိုင်သေးသော စနစ်များကို ချိတ်ဆက်လိုသော လုပ်ငန်းများ။',
    scope: [
      { title: 'Workflow လေ့လာဆန်းစစ်ခြင်း', description: 'မရှိမဖြစ်လိုအပ်ချက်နှင့် နောက်မှထည့်နိုင်သော Feature များကို ခွဲခြားရန် လုပ်ဆောင်ရမည့်အလုပ်များ၊ တာဝန်လွှဲပြောင်းပုံ၊ ခြွင်းချက်များနှင့် User Role များကို ရှင်းလင်းစွာ သတ်မှတ်ပါသည်။' },
      { title: 'လုပ်ငန်းတွင်းသုံး စနစ်များ', description: 'မှတ်တမ်းစီမံခြင်း၊ ခွင့်ပြုအတည်ပြုခြင်း၊ အချိန်ဇယားစီစဉ်ခြင်း သို့မဟုတ် Inventory စီမံခန့်ခွဲခြင်းကဲ့သို့ သဘောတူထားသော လိုအပ်ချက်များအတွက် လုပ်ငန်းသုံး UI များ တည်ဆောက်ပါသည်။' },
      { title: 'ဒေတာနှင့် API ချိတ်ဆက်မှု', description: 'စစ်ဆေးအတည်ပြုမှုနှင့် ပိုင်ဆိုင်မှုစည်းမျဉ်းများကို တိကျစွာသတ်မှတ်၍ ဒေတာဖွဲ့စည်းပုံ၊ Import / Export လုပ်ဆောင်ချက်များနှင့် API ချိတ်ဆက်မှုများကို စီစဉ်ပါသည်။' },
      { title: 'အစီရင်ခံခြင်းနှင့် Admin Panel', description: 'သင့်အဖွဲ့ ဆုံးဖြတ်ရမည့်ကိစ္စများအပေါ် အခြေခံ၍ Dashboard၊ ရှာဖွေစစ်ထုတ်မှု၊ Role-based Access နှင့် အစီရင်ခံစာများကို ဖန်တီးပါသည်။' },
    ],
    deliverables: [
      'Workflow ပြပုံ၊ ဦးစားပေးလိုအပ်ချက်များနှင့် သဘောတူထားသော လက်ခံအတည်ပြုမှုစံနှုန်းများ။',
      'သဘောတူထားသော User Role၊ ဒေတာစီးဆင်းမှုနှင့် စနစ်ချိတ်ဆက်မှုများ ပါဝင်သည့် တည်ဆောက်ပြီးစနစ်။',
      'Source Code၊ Deployment လမ်းညွှန်နှင့် သဘောတူထားသော ဒေတာ Import / Export ကိရိယာများ။',
      'သိရှိထားသော ကန့်သတ်ချက်နှင့် နောက်အဆင့်အကြံပြုချက်များပါဝင်သော အသုံးပြုသူနှင့် Admin အတွက် Handover မှတ်စုများ။',
    ],
    preparation: [
      'လက်ရှိ Workflow နှင့် ထပ်တလဲလဲလုပ်ရခြင်း သို့မဟုတ် အမှားဖြစ်စေသည့် နေရာများ၏ ဖော်ပြချက်။',
      'လုပ်ငန်းစဉ်ကို အသုံးပြုသူ၊ အတည်ပြုသူ သို့မဟုတ် အစီရင်ခံသူများနှင့် ၎င်းတို့လိုအပ်သော အသုံးပြုခွင့်များ။',
      'ကိုယ်ရေးအချက်အလက်များ ဖယ်ရှားထားသော Form၊ Spreadsheet၊ အစီရင်ခံစာနှင့် ပုံမှန်မဟုတ်သော အခြေအနေ နမူနာများ။',
      'လက်ရှိစနစ်ဆိုင်ရာ စာရွက်စာတမ်းများ၊ ဒေတာပမာဏနှင့် လိုအပ်ချက်များ၊ Feedback များအတွက် တာဝန်ခံမည့်သူကို တိတိကျကျ သတ်မှတ်ထားခြင်း။',
    ],
    process: [
      { title: 'လုပ်ငန်းလည်ပတ်ပုံ နားလည်ခြင်း', description: 'လက်တွေ့လုပ်ကိုင်နေသူများနှင့်အတူ အမှန်တကယ်အလုပ်များ၊ နမူနာမှတ်တမ်းများ၊ ခြွင်းချက်နှင့် ခွင့်ပြုအတည်ပြုမှုစည်းမျဉ်းများကို သုံးသပ်ပါသည်။' },
      { title: 'အသုံးဝင်သော ပထမဗားရှင်း သတ်မှတ်ခြင်း', description: 'မတည်ဆောက်မီ အဓိကထားမည့် Scope၊ ဒေတာဖွဲ့စည်းပုံ၊ User Role နှင့် လက်ခံအတည်ပြုမှုစံနှုန်းများကို သဘောတူပါသည်။' },
      { title: 'Feedback နှင့်အတူ တည်ဆောက်ခြင်း', description: 'ပြန်လည်သုံးသပ်နိုင်ရန် Workflow တစ်ခုချင်းစီကို တည်ဆောက်ပေးပို့ပြီး နမူနာဒေတာနှင့် သဘောတူထားသော လုပ်ငန်းအခြေအနေများဖြင့် စမ်းသပ်ပါသည်။' },
      { title: 'မိတ်ဆက်ခြင်းနှင့် Handover', description: 'ဒေတာပြင်ဆင်မှုနှင့် စတင်အသုံးပြုမှုကို စီစဉ်၍ အဓိက Workflow များကို ရှင်းလင်းကာ စီမံခန့်ခွဲမှုနှင့် ဆက်လုပ်ရန်အချက်များကို မှတ်တမ်းတင်ပါသည်။' },
    ],
    scopeNote: 'ဒေတာသန့်စင်ခြင်း၊ ယခင်ဒေတာရွှေ့ပြောင်းခြင်း၊ ပြင်ပ Software လိုင်စင်များ၊ သက်ဆိုင်ရာ ဥပဒေနှင့် စည်းမျဉ်းအရ အထူးလိုအပ်ချက်များနှင့် ရေရှည် Support တို့ကို သီးသန့်အကဲဖြတ်ရပါသည်။ ပထမဗားရှင်းတွင် အလိုအလျောက်ပါဝင်သည်ဟု မယူဆရပါ။',
    faqs: [
      { question: 'ရှိပြီးသား Software တစ်ခုကိုပဲ အသုံးပြုသင့်ပါသလား။', answer: 'တစ်ခါတစ်ရံ ရှိပြီးသားစနစ်က ပိုသင့်လျော်ပါသည်။ လိုအပ်ချက်များ လေ့လာသုံးသပ်စဉ် သင့် Workflow ၏ မရှိမဖြစ်လိုအပ်ချက်များနှင့် ရရှိနိုင်သောရွေးချယ်စရာများကို နှိုင်းယှဉ်ပါသည်။ ထို့ကြောင့် အများသုံး Feature များကို အကြောင်းမဲ့ ပြန်ရေးခြင်းမဟုတ်ဘဲ အရေးပါသည့်လိုအပ်ချက်များအတွက်သာ Custom Development ကို ရွေးချယ်ပါသည်။' },
      { question: 'လက်ရှိ Excel / Spreadsheet ဒေတာကို စနစ်တွင် အသုံးပြုနိုင်ပါသလား။', answer: 'နမူနာဖိုင်များကို သုံးသပ်ပြီး ဒေတာ Import လုပ်နည်း သတ်မှတ်နိုင်ပါသည်။ ရွှေ့ပြောင်းမှု Scope မသတ်မှတ်မီ Field Mapping၊ ထပ်နေသောမှတ်တမ်း၊ ကျန်နေသော အချက်အလက်များနှင့် စစ်ဆေးအတည်ပြုမှုတို့ကို သုံးသပ်ရပါသည်။' },
      { question: 'ဝန်ထမ်းတစ်ဦးချင်းစီအတွက် အသုံးပြုခွင့် ကွဲပြားစွာ ပေးနိုင်ပါသလား။', answer: 'ရပါသည်။ Role-based Access ကို လိုအပ်ချက်တွင် ထည့်နိုင်ပါသည်။ မည်သူက အချက်အလက်ကြည့်ရှု၊ ဖန်တီး၊ ပြင်ဆင်၊ အတည်ပြု သို့မဟုတ် Export လုပ်နိုင်မည်ကို သတ်မှတ်ပြီး သဘောတူထားသော Workflow များနှင့်အညီ စမ်းသပ်ပါသည်။' },
      { question: 'ပထမဗားရှင်းပြီးနောက် Feature များ ထပ်ထည့်နိုင်ပါသလား။', answer: 'လုပ်ငန်းတွင်းစနစ်များစွာအတွက် အဆင့်လိုက်ဆောင်ရွက်ခြင်းက လက်တွေ့ကျပါသည်။ နောက်ပိုင်းစိတ်ကူးများကို ဦးစားပေးစာရင်းတွင် ထားရှိပြီး တစ်ခုချင်းစီကို User Feedback၊ ဒေတာပြောင်းလဲမှုနှင့် Maintenance လိုအပ်ချက်တို့ဖြင့် သုံးသပ်ပါသည်။' },
    ],
  },
)

/** Localized copy has exactly the same public shape and stable routes as English. */
export function getServices(locale: Locale): Service[] {
  return locale === 'my' ? burmeseServices : services
}
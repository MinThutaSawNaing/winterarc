# Burmese localization guide

## Voice and readability

- Write for a modern Myanmar business and tech audience — rewrite naturally in Burmese rather than translating English clause-by-clause.
- Use **modern conversational-polite Burmese** (`ပါတယ်`, `နိုင်ပါတယ်`, `နဲ့`, `တဲ့`, `မယ့်`, `ကျွန်တော်တို့`) for marketing pages, navigation, service pages, FAQs, modals, and Loli's chat UI.
- Use **clean, natural formal written Burmese** (`ပါသည်`, `နိုင်ပါသည်`, `နှင့်`, `သို့မဟုတ်`) for legal and policy pages (`/privacy`, `/terms`, `/cookies`), avoiding stiff textbook calques.
- Avoid robotic translationese: never use `ကျွန်ုပ်တို့`, `ဖောက်သည်` (for B2B software clients), `Digital အတွေ့အကြုံ`, `စုစည်းညီညွတ်သော ထုတ်ကုန်`, `သင့်ပရိသတ်`, `မဟာဗျူဟာ`, or literal English metaphors.
- Use Unicode Myanmar text. Preserve the existing Myanmar font, line-height and letter-spacing rules.

## Shared terminology

| Meaning | Preferred wording |
| --- | --- |
| Workflow | Workflow / လုပ်ငန်းစဉ် |
| User journey / flow | User Flow / အသုံးပြုပုံအဆင့်ဆင့် |
| Deliverables | ပေးအပ်မယ့်ရလဒ်များ (policies: ပေးအပ်မည့်ရလဒ်များ) |
| Custom software | Custom Software / လုပ်ငန်းသုံး Software |
| Clients / customers | Client များ / Customer များ / မိတ်ဖက်လုပ်ငန်းများ |
| Handover | Handover / လွှဲပြောင်းပေးအပ်ခြင်း |
| Privacy policy | ကိုယ်ရေးအချက်အလက် မူဝါဒ |
| Terms of use | အသုံးပြုမှု စည်းကမ်းချက်များ |
| Cookie policy | Cookie မူဝါဒ |
| Sensitive information | အထူးကာကွယ်ရမယ့် အချက်အလက်များ (policies: အထူးကာကွယ်ရန်လိုသော အချက်အလက်များ) |

Keep brand names and familiar English tech/business terms (such as Website, Mobile App, UI/UX, Cloud, API, SEO, SaaS, Scope, Timeline, Dashboard, Portal, Hosting, Domain, Android, iOS, Client, Team, Support, Maintenance) seamlessly integrated inside natural Burmese sentences. Do not translate cookie identifiers, routes, URLs or code attributes.

## Meaning and release review

- Preserve service exclusions, third-party costs, ownership conditions, consent choices, retention periods and legal qualifications. Editing a translation must not introduce new promises.
- The chat allowance is tracked by a browser cookie; Burmese wording should not imply hardware-based device tracking.
- English content and stable locale routes should remain unchanged.
- Run `npm run lint`, TypeScript checks, `npm run test:locale`, `npm run test:copy` and production smoke tests after changes. The copy tests check encoding, terminology and service structure; they do not evaluate fluency.
- Before publication, ask a native Burmese reviewer to read the rendered pages on mobile and desktop, including screen-reader labels, service FAQs, the contact dialog and Loli's consent/error states. Policy translations also need approval from the policy owner; language editing is not legal validation.
- Loli's prompt requests natural Burmese, but generated responses still require separate human evaluation.
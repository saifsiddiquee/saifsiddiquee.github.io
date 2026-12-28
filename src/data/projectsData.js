import one from '../assets/svg/projects/one.svg'
import two from '../assets/svg/projects/two.svg'
import five from '../assets/svg/projects/five.svg'
import six from '../assets/svg/projects/six.svg'
import seven from '../assets/svg/projects/seven.svg'
import eight from '../assets/svg/projects/eight.svg'
import nine from '../assets/svg/projects/nine.svg'
import ten from '../assets/svg/projects/ten.svg'

export const projectsData = [
  {
    id: 'smart-po',
    title: 'Smart PO: BRAC Microfinance Field App',
    shortDesc: 'Android app that thousands of BRAC Programme Organizers use to collect loan payments and disburse funds. It works offline and syncs when a connection comes back.',
    tags: ['Android', 'Kotlin', 'Java', 'Room SQLite', 'MVVM', 'Offline-First'],
    featured: true,
    impact: 'Used for daily transactions in hundreds of rural and urban branches',
    image: five,
    demo: '',
    code: '', // Enterprise proprietary
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'Smart PO is the app BRAC Microfinance runs its field operations on. It replaced paper ledgers, and thousands of Programme Organizers across Bangladesh use it every day.',
      problem: 'Field officers in remote areas often had patchy 2G/3G. Transactions failed, entries got recorded twice, and syncing with the central mainframes could lag by hours.',
      constraints: 'Financial compliance rules, areas without power where battery life matters, low-spec Android phones (2GB RAM), and no room for a lost ledger entry.',
      architecture: 'Clean Architecture with MVVM. Room SQLite holds an encrypted local cache, WorkManager queues a two-way sync engine that resolves conflicts, and the REST APIs use secure tokens.',
      keyDecisions: [
        'Wrote to Room SQLite first instead of syncing straight to the cloud, so the app responds immediately even with no signal.',
        'Built an incremental sync protocol that hashes changed records and sends only those, which cut bandwidth use by over 60%.',
        'Encrypted local data with SQLCipher to meet financial security guidelines.'
      ],
      hardestChallenge: 'Several field officers could edit the same group borrower account while offline, and their transactions would conflict later. I solved it with deterministic timestamp version vectors and reconciliation logic on the server.',
      results: [
        'Used by 10,000+ field officers across Bangladesh.',
        'Daily branch ledger reconciliation went from 3 hours to under 15 minutes.',
        '99.98% offline-to-online sync reliability on spotty 2G.'
      ]
    }
  },
  {
    id: 'brac-agami',
    title: 'BRAC Agami: Microfinance & Savings App',
    shortDesc: 'iOS and Android app that let BRAC clients manage their loans, track savings deposits and make digital transactions themselves.',
    tags: ['Flutter', 'Dart', 'GetX', 'Biometrics', 'Fintech', 'REST APIs'],
    featured: true,
    impact: 'Released on Google Play and the App Store for BRAC microfinance clients',
    image: seven,
    demo: '',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'BRAC Agami was built for BRAC clients to check loan balances, review savings deposits and access their accounts securely on iOS and Android.',
      problem: 'Clients had no way to check installments or savings balances on their phones. They had to visit a branch or wait for a field officer.',
      constraints: 'Financial regulations, the same UI on iOS and Android, low-bandwidth connections, and reliable biometric login.',
      architecture: 'Flutter app with GetX for state management, a separate data layer, fingerprint and Face ID login, and a REST API gateway secured with tokens.',
      keyDecisions: [
        'Chose Flutter with GetX to get reactive state and one UI across iOS and Android.',
        'Protected personal financial statements with device biometrics and token refresh.',
        'Cached small payloads on the device so the app stays smooth on entry-level phones with weak connections.'
      ],
      hardestChallenge: 'Android Keystore behaves differently from one manufacturer to the next, and iOS Keychain is different again, so keeping biometric sessions consistent without credentials falling out of sync was hard. I wrapped the biometric hardware behind one interface with a secure fallback challenge.',
      results: [
        'Released on the Google Play Store and the Apple App Store.',
        'Fewer clients visited branch counters with inquiries, because they could see their loan statements on their phones.',
        'Transaction statements rendered in under a second, and the app ran at 60fps.'
      ]
    }
  },
  {
    id: 'smart-survey',
    title: 'Smart Survey: Dynamic Forms & Field Data Collection',
    shortDesc: 'Field survey app that builds its forms from a schema, handles complex validation rules, and works offline until it can sync.',
    tags: ['Flutter', 'Dart', 'Dynamic UI', 'GetX', 'SQLite', 'Offline-First'],
    featured: true,
    impact: 'Runs nationwide socio-economic field research from remote schemas',
    image: eight,
    demo: 'https://www.bracits.com',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'Smart Survey is the app BRAC enumerators and researchers use for socio-economic assessments and demographic evaluations. It needs no network to run.',
      problem: 'Survey formats and conditional logic changed between campaigns. Each change meant a new app release, and data could be lost while surveying remote villages.',
      constraints: 'Deeply nested branching, validation across multiple pages, image attachments, and surveys that can be completed 100% offline.',
      architecture: 'A Flutter app with GetX that renders forms from JSON schemas. Drafts are stored in SQLite, and a background worker syncs compressed changes.',
      keyDecisions: [
        'Designed a UI engine that turns remote JSON schemas into native Flutter form widgets, so a new form needs no app release.',
        'Saved state in transactional SQLite snapshots, so a phone that dies mid-survey loses nothing.',
        'Compressed images in batches and stripped their EXIF data before queueing them for sync.'
      ],
      hardestChallenge: 'Surveys with hundreds of questions had nested visibility rules and calculations across fields, all evaluated live. To stop that from lagging the UI thread, I moved validation into background isolates.',
      results: [
        'New questionnaires go out as schema updates, with no app store release.',
        'No survey responses lost during nationwide offline campaigns.',
        'Hundreds of thousands of survey responses processed into central data warehouses.'
      ]
    }
  },
  {
    id: 'royal-touch',
    title: 'Royal Touch: Stock Trading App',
    shortDesc: 'Stock trading app for iOS and Android with live tickers, order execution and portfolio analysis.',
    tags: ['Flutter', 'Dart', 'C#', 'WebSockets', 'BLoC Pattern'],
    featured: true,
    impact: 'Real-time order routing and stock tracking with sub-second price updates',
    image: one,
    demo: '',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'I worked on Royal Touch for Royal Capital Ltd. Retail and institutional investors used it to place trades and follow the market in real time on iOS and Android.',
      problem: 'On volatile days, market data lagged and sessions dropped during the busy opening hours.',
      constraints: 'Sub-second streaming from the Dhaka Stock Exchange (DSE), one codebase for iOS and Android, and strict biometric security.',
      architecture: 'Flutter app with BLoC for state management, multiplexed WebSockets for the order book and candle charts, and a C# ASP.NET backend.',
      keyDecisions: [
        'Chose Flutter with BLoC to keep state changes predictable when market ticks arrive in bursts.',
        'Wrote lightweight canvas chart renderers so fast candlestick updates do not make the UI stutter.',
        'Used biometrics and device fingerprinting for quick two-factor trade confirmation.'
      ],
      hardestChallenge: 'When the market opened at 10:00 AM, the app got hundreds of price updates per second, which risked memory leaks and a blocked UI thread. I batched the ticks into 100ms render frames with RxDart throttle queues.',
      results: [
        'Was rated 4.5+ stars on the Google Play Store and Apple App Store.',
        'Scrolling and charts held a steady 60fps on mid-range phones.',
        'No reported order routing desyncs during major volatility events.'
      ]
    }
  },
  {
    id: 'smart-bm',
    title: 'Smart BM: Microfinance Branch Management App',
    shortDesc: 'Tablet and phone app for BRAC Branch Managers to monitor portfolio at risk (PAR), authorize disbursement overrides and audit field records.',
    tags: ['Android', 'Kotlin', 'Coroutines', 'Jetpack', 'Data Visualization'],
    featured: true,
    impact: 'Branch managers use it for risk checks and daily settlement',
    image: six,
    demo: '',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'Smart BM is the Branch Manager counterpart to Smart PO. It brings together the work of up to 20 field officers per branch, with dashboards, risk alerts and emergency overrides.',
      problem: 'Managers only found out about collection shortfalls at end-of-day cash reconciliation, which was late to act on risk or spot delinquency.',
      constraints: 'Data from thousands of borrower accounts, aggregated on a mobile device, with charts that respond instantly.',
      architecture: 'Kotlin Android app using Coroutines and Flow for async data, MPAndroidChart for charts, and biometric authorization based on role.',
      keyDecisions: [
        'Cached data on the device and computed delinquency indicators ahead of time, during branch check-in.',
        'Added role-based approvals with cryptographic audit logs for verifying disbursements.'
      ],
      hardestChallenge: 'Some financial breakdown trees have over 15,000 sub-entries, enough to freeze the app and trigger an ANR (Application Not Responding). I paginated the RecyclerView with custom diffing and moved the calculations off the main thread with coroutines.',
      results: [
        'Deployed across the nationwide BRAC microfinance branch network.',
        'Overdue borrower risk now shows up in real time. It used to take 24+ hours.',
        'A simpler end-of-day audit for branches.'
      ]
    }
  },
  {
    id: 'bcb-fitness',
    title: 'BCB Player Onboarding & Fitness Management',
    shortDesc: 'Fitness tracking and medical records for Bangladesh Cricket Board national team players, physicians and coaches.',
    tags: ['Android', 'Kotlin', 'Flutter', 'RBAC', 'Health Analytics', 'REST APIs'],
    featured: true,
    impact: 'Tracks fitness and performance for national team cricketers',
    image: nine,
    demo: 'https://www.tigercricket.com.bd',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'A custom system for the Bangladesh Cricket Board (BCB) to track national players’ fitness routines, rehab and medical clearances.',
      problem: 'Fitness reports, physiological assessments and injury logs sat in separate spreadsheets, which slowed down coaching decisions before international series.',
      constraints: 'Strict health data privacy, separate views for players, physios and coaches through Role-Based Access Control (RBAC), and quick real-time wellness check-ins.',
      architecture: 'Modular mobile app with strict RBAC token validation, an encrypted local cache for metrics, dynamic medical assessment forms and analytics dashboards.',
      keyDecisions: [
        'Restricted sensitive medical details to authorized team physicians through role-based views.',
        'Designed a high-contrast daily wellness form that players can complete in under 30 seconds.',
        'Set up automatic alerts for physiotherapy staff when a spike in workload raises injury risk.'
      ],
      hardestChallenge: 'Medical data had to stay private on players’ own phones, to a HIPAA-equivalent standard, while still allowing quick offline entry on overseas tours.',
      results: [
        'Used by national cricket teams, training academies and medical squads.',
        'Physiotherapists follow injuries and rehab progress in one place.',
        'Medical evaluations come back faster before squad selection.'
      ]
    }
  },
  {
    id: 'calculus-fms',
    title: 'Calculus: Project & Fund Management Platform',
    shortDesc: 'Full-stack internal platform for tracking projects, funds and budgets, with Keycloak OAuth login and automatic Jira worklog sync.',
    tags: ['Angular', 'Spring Boot', 'Keycloak OAuth', 'REST APIs', 'Jira API', 'Full Stack'],
    featured: true,
    impact: 'Project tracking, fund allocation and billing audits in one place',
    image: ten,
    demo: 'https://www.bracits.com',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'Calculus is the internal platform BRAC IT Services uses to manage project allocations, fund distribution, operating budgets and engineering productivity metrics.',
      problem: 'Project billing and the hours developers logged in Jira did not match. That delayed month-end accounting and made it hard to see how people’s time was being used.',
      constraints: 'Single sign-on with Keycloak (OAuth/RBAC), strict security audit requirements, and continuous sync with Atlassian’s Jira APIs.',
      architecture: 'Angular frontend with modular routing, Spring Boot REST backend, Keycloak for identity and RBAC, and scheduled background sync workers.',
      keyDecisions: [
        'Used Keycloak OAuth with token-based RBAC to control who can see and change allocations across project hierarchies and departments.',
        'Wrote scheduled jobs that pull Jira worklog summaries and project milestones into relational reporting tables.',
        'Built Angular dashboards where leadership can check budget burn in real time.'
      ],
      hardestChallenge: 'Reconciling Jira worklogs across hundreds of projects at once ran into rate limits and large payloads. I split the work into batches and added retries with exponential backoff.',
      results: [
        'Worklogs are reconciled against project budget caps automatically every day.',
        'Replaced manual spreadsheet tracking with one audited record.',
        'Faster month-end audits and client billing.'
      ]
    }
  },
  {
    id: 'royalty-platform',
    title: 'Royalty: Rewards, Deals & Merchant App',
    shortDesc: 'Loyalty app for shoppers, plus a companion app merchants use to validate offers. Includes QR code redemption, payment gateways and merchant analytics.',
    tags: ['Java', 'Kotlin', 'Material Design', 'REST APIs', 'Payment Gateways'],
    featured: true,
    impact: '100,000+ downloads and a nationwide merchant network',
    image: two,
    demo: '',
    code: '',
    appStore: '',
    playStore: '',
    caseStudy: {
      overview: 'Royalty was Bangladesh’s first dedicated privilege program app. It gave people discounts at restaurants, shops and lifestyle brands, and merchants redeemed them through a separate app.',
      problem: 'Merchants dealt with slow verification and fraud at the counter. Customers needed coupons generated on the spot, even on an unstable connection.',
      constraints: 'Validation at the counter in under 3 seconds, no coupon used twice, and payments through bKash and SSLCommerz.',
      architecture: 'Native Android app using Retrofit, a custom QR generator with time-based OTP tokens, and webhooks for payment confirmation.',
      keyDecisions: [
        'Made the QR token change every 60 seconds, so a screenshot of a coupon is no use to anyone else.',
        'Built a separate app for merchants (Royalty Merchant) that plays a sound as soon as a redemption goes through.'
      ],
      hardestChallenge: 'Browsers on different Android phones handled the return from the payment gateway differently, and the checkout session could get lost on the way back. The app had to keep that session intact on all of them.',
      results: [
        '100K+ downloads, with people coming back daily while it was live.',
        '200+ partner merchants validated offers every day.',
        'Rotating QR codes put an end to discount fraud.'
      ]
    }
  }
]
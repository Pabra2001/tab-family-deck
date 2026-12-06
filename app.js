// Tab Family — Interactive Presentation Engine
// 1. Six Family Structures + Individual Archetypes → Screening Room Bridge
// 2. Identity & Personalization Exhibit (Living Tab Cast)
// 3. 12-Film Screening Room with World Filters & 3 Inspection Modes (Watch / Creative / Execution)
// 4. Expanded Unit Economics Calculator (Hardware Amortization + Usage Sensitivity + Uncapped Seats)
// 5. Living Expressive Tab Eye-Tracking & Blinking Engine

const FAMILIES = [
  {
    id: 'solo-exec',
    tab: 'Family of One',
    title: 'Family of One',
    census: '30% of U.S. households are solo units · High-output founders, creatives & independent lives',
    pill: '1 member · Personal operating unit',
    photo: './assets/family-solo-exec.jpg',
    desc: 'Living alone is not an exception to Tab Family—it is the natural starting point. One person still coordinates work, travel, personal finances, culture, health, and the people outside their walls. Tab starts with the individual and adapts to every corner of their day.',
    multiNote: 'A member of a Family of One may also belong to a chosen circle socially and a long-distance care circle for aging parents.',
    archetypes: [
      {
        id: 'exec-solo',
        name: 'The Executive',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Managing early-morning briefs, shifting client travel, and last-minute hospitality across time zones.',
        coordinates: 'Macro briefs, Mint/Delta One flight changes, hotel contingencies, corporate expense closeouts, and dinner tables.',
        msgUser: 'Can you keep tabs on my 9 AM Tokyo brief, move tonight’s Carbone table to 8:30, and hold the 6 PM Mint flight?',
        msgTab: 'Handled—brief queued for 8:15, Carbone moved to 8:30 PM, and JetBlue Mint seat 2A held for your approval.',
        films: ['solo-exec', 'lost-luggage', 'chicago-trip-closeout']
      },
      {
        id: 'coastal-active',
        name: 'The Active Individual',
        tabKey: 'soccer',
        tabImg: './assets/cast/tab-soccer.png',
        summary: 'Balancing early-morning ocean sessions, gear orders, fitness routines, and spontaneous plans with friends.',
        coordinates: 'Dawn swell checks, gear restocks, early alarms, training calendars, and group check-ins.',
        msgUser: 'Sunrise surf in Malibu! Check Surfline, grab a wetsuit and wax, set 5:30 AM, text Leo.',
        msgTab: 'Checking swells and packing your gear—Malibu First Point is 4–5 ft clean, Rip Curl M wetsuit ordered, 5:30 AM set, Leo texted.',
        films: ['malibu-dawn-surf', 'monthly-bill-audit']
      },
      {
        id: 'music-solo',
        name: 'The Music Lover',
        tabKey: 'music',
        tabImg: './assets/cast/tab-music.png',
        summary: 'Tracking surprise concert drops, vinyl releases, neighborhood dining, and spontaneous nights out.',
        coordinates: 'Secret ticket drops, pre-show reservations, friend invites, and recurring subscription audits.',
        msgUser: 'WAIT WHAT?! Parcels at Brooklyn Steel tonight—grab two GA tickets and pre-show dinner right now!',
        msgTab: 'Locked—two GA Floor tickets in Wallet, Lilia at 6:15 PM with pre-show pacing, and Alex already replied with a heart.',
        films: ['concert-drop-rescue', 'monthly-bill-audit']
      }
    ]
  },
  {
    id: 'partners',
    tab: 'Partners & Founders',
    title: 'Partners & Founders',
    census: 'Dual-career partners & co-founders · High schedule overlap across business and home',
    pill: '2 members · Shared home & business',
    photo: './assets/family-dink.jpg',
    desc: 'Two demanding lives sharing a calendar, home, studio, or company. Each partner keeps their own private Tab while sharing travel logistics, recurring household bills, supplier operations, and hiring workflows.',
    multiNote: 'Shared business and personal contexts stay cleanly separated by permission—never dumping private threads into one inbox.',
    archetypes: [
      {
        id: 'retail-founder',
        name: 'The Brand Founder',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Running physical pop-ups, studio drops, inventory, supplier purchase orders, and paid marketing.',
        coordinates: 'Factory delay alerts, Shopify stock transfers, Faire & QuickBooks POs, Meta spend throttling, and VIP drops.',
        msgUser: 'Ceramic mug drop sold out! Restock Shopify, dial down Meta spend, fire the PO, and email VIPs.',
        msgTab: 'Wave two live—400 units published, Meta capped at $85/day, QuickBooks PO #4082 dispatched, and 2,480 VIPs notified.',
        films: ['coat-popup-rescue', 'ceramic-mug-restock']
      },
      {
        id: 'hiring-lead',
        name: 'The Operations Lead',
        tabKey: 'classic',
        tabImg: './assets/brand/tab-face.png',
        summary: 'Onboarding new teammates, closing out client travel books, and keeping team systems spotless.',
        coordinates: 'DocuSign offers, Rippling hardware provisioning, GitHub permissions, Expensify audits, and Ramp holds.',
        msgUser: 'Maya accepted our offer! Send her DocuSign contract, ship her MacBook, open GitHub, and welcome her!',
        msgTab: 'Day one ready—offer executed, Space Black MacBook Pro 14" MDM armed & shipped, 3 GitHub repos active, Slack welcome live.',
        films: ['maya-new-hire', 'chicago-trip-closeout']
      },
      {
        id: 'culture-partner',
        name: 'The Cultural Planner',
        tabKey: 'music',
        tabImg: './assets/cast/tab-music.png',
        summary: 'Curating shared weekends, hard-to-get tables, surprise shows, and recurring home expenses.',
        coordinates: 'Weekend stays, ticket drops, pre-show dining, pet boarding, and monthly bill optimization.',
        msgUser: 'Can you keep tabs on Hudson this weekend, Barnaby’s boarding, and two quotes to repaint the loft?',
        msgTab: 'Locked—Troutbeck suite held, Barnaby booked, and two licensed painters confirmed for Tuesday morning.',
        films: ['concert-drop-rescue', 'monthly-bill-audit']
      }
    ]
  },
  {
    id: 'chosen',
    tab: 'Chosen House',
    title: 'Chosen House',
    census: 'Non-biological support circles, creative studios & shared homes across major cities',
    pill: '4 members · Shared house & studio',
    photo: './assets/family-chosen.jpg',
    desc: 'Family is formed through the relationships and responsibilities people choose to share. Close friends, creative collaborators, and housemates share dinners, utilities, studio drops, and group travel without anyone playing bill collector.',
    multiNote: 'Tab acts as the neutral house coordinator—splitting shared expenses cleanly while keeping personal finances private.',
    archetypes: [
      {
        id: 'house-host',
        name: 'The House Host',
        tabKey: 'chef',
        tabImg: './assets/cast/tab-chef.png',
        summary: 'Organizing Sunday courtyard dinners, dietary swaps, wine runs, and effortless 4-way splits.',
        coordinates: 'Specialty groceries, chilled wine delivery, dietary preferences, and instant Apple Pay splits.',
        msgUser: 'Eight for pasta at 7—keep a tab on Eataly groceries, 3 chilled pet-nats, and the 4-way split?',
        msgTab: 'Done—Eataly arriving 5:15, Parcelle wine at 5:30, and $41.50 split settled cleanly across the house.',
        films: ['chosen', 'concert-drop-rescue']
      },
      {
        id: 'studio-maker',
        name: 'The Studio Maker',
        tabKey: 'garden',
        tabImg: './assets/cast/tab-garden.png',
        summary: 'Designing limited-edition objects, managing online drops, kiln suppliers, and local pop-ups.',
        coordinates: 'Shopify restocks, supplier POs, freight shipping, ad budgets, and VIP waitlist launches.',
        msgUser: 'Redirect Soho stock and lock a backup partner so the December coat pop-up stays on schedule.',
        msgTab: 'Rescued—30 coats shifted in Shopify, 24-coat rush PO #4821 locked on Faire, FedEx Overnight booked, Slack updated.',
        films: ['ceramic-mug-restock', 'coat-popup-rescue']
      },
      {
        id: 'house-treasurer',
        name: 'The Shared-Bills Anchor',
        tabKey: 'rain',
        tabImg: './assets/cast/tab-rain.png',
        summary: 'Auditing fiber Wi-Fi, shared subscriptions, insurance renewals, and group trip reimbursements.',
        coordinates: 'Subscription pruning, internet retention negotiation, duplicate charge disputes, and house savings.',
        msgUser: 'My monthly bills are out of control. Cut unused subscriptions, lower my internet bill, and save it!',
        msgTab: 'Trimmed—3 unused subs cut ($48/mo), Xfinity lowered to $55 (-$40/mo), GEICO down $32/mo, $38 refunded, $120/mo auto-saving.',
        films: ['monthly-bill-audit', 'chosen']
      }
    ]
  },
  {
    id: 'blended',
    tab: 'Long-Distance',
    title: 'Long-Distance Circle',
    census: '40M+ Americans coordinate travel, property & family care across separate zip codes',
    pill: '2+ homes · Cross-city coordination',
    photo: './assets/family-blended.jpg',
    desc: 'You do not need to share a roof to operate as a Tab Family. Siblings, remote partners, frequent travelers, and adult children caring for relatives across states use Tab to keep schedules, flights, and emergencies synchronized.',
    multiNote: 'Shared context bridges distance—one person’s delayed connection or flight reroute automatically updates pickup plans.',
    archetypes: [
      {
        id: 'keynote-traveler',
        name: 'The Frequent Traveler',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Flying between cities for client pitches, stages, and family visits where a missed bag cannot derail the day.',
        coordinates: 'Airline baggage claims, rush wardrobe sourcing, local couriers, hotel steamers, and trip closeouts.',
        msgUser: 'Wait, my suitcase missed Dallas? File the bag claim and rush a blazer and shoes over before the Austin keynote!',
        msgTab: 'Locked—Delta courier + $250 credit filed, Nordstrom blazer & derbies dispatched via Uber Courier, Fairmont steamer armed.',
        films: ['lost-luggage', 'chicago-trip-closeout', 'solo-exec']
      },
      {
        id: 'remote-caregiver',
        name: 'The Remote Caregiver',
        tabKey: 'nana',
        tabImg: './assets/cast/tab-nana.png',
        summary: 'Looking after parents or second homes from another city without forty frantic back-and-forth texts.',
        coordinates: 'Prescription deliveries, specialist rescheduling, vetted local rides, and synchronized family calendars.',
        msgUser: 'Keep tabs on Dad’s delayed flight from Tampa, shift his pickup, and text him his gate?',
        msgTab: 'Updated—driver moved to 6:20 PM at Terminal 4, and your dad already has the plate number and pickup gate.',
        films: ['grandma', 'solo-exec']
      },
      {
        id: 'weekend-connector',
        name: 'The Weekend Connector',
        tabKey: 'soccer',
        tabImg: './assets/cast/tab-soccer.png',
        summary: 'Coordinating coastal visits, shared activities, and dinner plans whenever separate households meet up.',
        coordinates: 'Live surf/weather checks, group gear orders, shared calendars, and dinner tables.',
        msgUser: 'Line up dawn patrol in Malibu and text Leo so we actually make first light before my afternoon flight.',
        msgTab: 'Dialed—Surfline swell locked, Rip Curl gear ordered, 5:30 AM alarm set, and Leo confirmed boards loaded.',
        films: ['malibu-dawn-surf', 'chosen']
      }
    ]
  },
  {
    id: 'multigen',
    tab: 'Multigenerational',
    title: 'Multigenerational Care Circle',
    census: 'Multigenerational households have quadrupled since the 1970s (U.S. Census / Pew)',
    pill: '3 generations · 5 members',
    photo: './assets/family-multigen.jpg',
    desc: 'An 80-year-old grandmother, working adults, and younger relatives sharing one calm coordination layer. Older members never have to learn new apps while Tab coordinates prescriptions, appointments, rides, and Sunday gatherings.',
    multiNote: 'Different generations experience Tab in completely different ways—simple text or voice for elders, rich workflows for caregivers.',
    archetypes: [
      {
        id: 'grandparent',
        name: 'The Grandparent',
        tabKey: 'nana',
        tabImg: './assets/cast/tab-nana.png',
        summary: 'Staying independent with reliable prescriptions, clear appointment reminders, and trusted rides—zero app clutter.',
        coordinates: 'CVS prescription refills, cardiology schedule updates, door-to-door car service, and large-print summaries.',
        msgUser: 'Can you keep a tab on Nana’s Tuesday meds, move Dr. Patel to Thu, and book her ride?',
        msgTab: 'Handled—CVS $0 copay refill set for 10 AM, Dr. Patel shifted to Thu 11:30, driver Marcus confirmed, family calendar synced.',
        films: ['grandma']
      },
      {
        id: 'sandwich-caregiver',
        name: 'The Primary Caregiver',
        tabKey: 'rain',
        tabImg: './assets/cast/tab-rain.png',
        summary: 'Juggling full-time work, eldercare coordination across siblings, and household recurring expenses.',
        coordinates: 'Shared Apple Calendar sync across siblings, insurance & bill audits, and proactive appointment buffers.',
        msgUser: 'Audit our recurring household bills and make sure Elena and David both see Nana’s Thursday appointment.',
        msgTab: 'Synced—Thursday 11:30 confirmed across Elena, Sarah, and David, and $120/mo in recurring bill savings routed automatically.',
        films: ['grandma', 'monthly-bill-audit']
      },
      {
        id: 'family-gatherer',
        name: 'The Sunday Anchor',
        tabKey: 'chef',
        tabImg: './assets/cast/tab-chef.png',
        summary: 'Bringing three generations together around the table every week with groceries, dietary notes, and travel synced.',
        coordinates: 'Multi-household grocery runs, dietary swaps, wine & beverage pacing, and shared event logistics.',
        msgUser: 'Coordinate Sunday dinner for eight—handle the Eataly list, dietary notes, and split across the adults.',
        msgTab: 'All set—groceries and dairy-free swaps scheduled for 5:15 PM and clean per-person split sent to the group.',
        films: ['chosen', 'malibu']
      }
    ]
  },
  {
    id: 'founder-kids',
    tab: 'Founder Household',
    title: 'Founder Household',
    census: '38% of U.S. households include children · High daily collision between work and family schedules',
    pill: '4 members · Work + home + kids',
    photo: './assets/family-founder.jpg',
    desc: 'One vivid slice of Tab Family—not the whole definition. Households balancing executive deadlines, company operations, children’s activities, and recurring finances rely on Tab to handle the 4 PM collisions cleanly.',
    multiNote: 'Individual work threads stay private while school schedules, couriers, and household budgets connect seamlessly.',
    archetypes: [
      {
        id: 'working-parent',
        name: 'The Working Parent',
        tabKey: 'soccer',
        tabImg: './assets/cast/tab-soccer.png',
        summary: 'Navigating the 4 PM squeeze between board decks, soccer cleats, partner anniversaries, and school calendars.',
        coordinates: 'Work deadlines, children’s activities, courier dispatches, florist orders, and partner iMessage check-ins.',
        msgUser: 'Can you keep tabs on the Q4 deck at 3, Leo’s cleats for 4:30 practice, and peonies for Maya?',
        msgTab: 'Handled—Keynote 14/14 exported, cleats couriered to Field 2, Bloomist peonies locked for 5 PM, Maya texted.',
        films: ['malibu', 'monthly-bill-audit']
      },
      {
        id: 'household-entrepreneur',
        name: 'The Entrepreneur',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Leading a growing company—hiring engineers, rescuing supply chains, and closing client trips on the move.',
        coordinates: 'New-hire onboarding, pop-up inventory rescues, supplier POs, and post-trip expense closeouts.',
        msgUser: 'Close out my Chicago trip receipts and get Maya’s MacBook and GitHub access live before her Monday start.',
        msgTab: 'Done—$964.40 Expensify report #408 submitted, $435 Ramp holds cleared, and Maya’s MacBook + 3 repos provisioned.',
        films: ['maya-new-hire', 'coat-popup-rescue', 'chicago-trip-closeout']
      },
      {
        id: 'household-coordinator',
        name: 'The Household Coordinator',
        tabKey: 'pajama',
        tabImg: './assets/cast/tab-pajama.png',
        summary: 'Keeping recurring household bills, insurance discounts, savings transfers, and family routines running smoothly.',
        coordinates: 'Subscription audits, utility negotiations, insurance rate drops, duplicate charge disputes, and family budgets.',
        msgUser: 'Audit our monthly household bills—cancel unused subscriptions, match Xfinity fiber, and auto-save the difference.',
        msgTab: 'Locked—$120/mo ($1,440/yr) routed into Wealthfront auto-save plus a $38 duplicate Chase charge refunded.',
        films: ['monthly-bill-audit', 'malibu']
      }
    ]
  }
];

const PERSONAS = [
  {
    id: 'executive',
    name: 'The Executive',
    subtitle: 'Work, travel, coordination',
    tabKey: 'founder',
    tabImg: './assets/cast/tab-founder.png',
    appearance: 'Architectural matte-black glasses, tailored cashmere styling, calm focused gaze.',
    communication: 'Concise morning briefings, proactive delay alerts, approval-first summaries before spending.',
    context: 'Flight seat preferences, dining regulars, board calendar cadence, corporate card & finance contacts.',
    execution: 'JetBlue & Delta rebooking, Expensify/Excel/Ramp reconciliation, DocuSign & Rippling operations.',
    physical: 'Leather clasp or discreet watch-band mount carrying the live 38mm OLED core.',
    films: ['solo-exec', 'lost-luggage', 'chicago-trip-closeout']
  },
  {
    id: 'music-lover',
    name: 'The Music Lover',
    subtitle: 'Culture, events, experiences',
    tabKey: 'music',
    tabImg: './assets/cast/tab-music.png',
    appearance: 'Over-ear studio headphones, varsity collar, expressive catchlight reactions.',
    communication: 'Immediate proactive drop alerts, conversational energy, fast one-tap group plan sharing.',
    context: 'Favorite artists, Brooklyn & downtown venues, neighborhood restaurants, close concert crew.',
    execution: 'DICE floor tickets via Apple Pay, Resy pre-show pacing tables, iMessage group coordination.',
    physical: 'Mirror-chrome curb-chain belt carabiner clipped to everyday street carry.',
    films: ['concert-drop-rescue', 'chosen']
  },
  {
    id: 'active',
    name: 'The Active Individual',
    subtitle: 'Movement, outdoors, rhythm',
    tabKey: 'soccer',
    tabImg: './assets/cast/tab-soccer.png',
    appearance: 'Terrycloth sweatband, striped athletic jersey, high-contrast active voice halo.',
    communication: 'Early-morning condition checks, hands-free voice prompts, crisp checklist confirmations.',
    context: 'Local surf spots & tracks, wetsuit/shoe sizing, 5:30 AM routines, training partners & kids sports.',
    execution: 'Surfline swell alerts, Rip Curl gear & Apple Pay, iOS Clock alarms, field-side courier handoffs.',
    physical: 'Electric volt-lime running-vest or backpack clip-on with push-to-talk voice halo.',
    films: ['malibu-dawn-surf', 'malibu']
  },
  {
    id: 'creative',
    name: 'The Creative',
    subtitle: 'Studio, drops, hosting',
    tabKey: 'chef',
    tabImg: './assets/cast/tab-chef.png',
    appearance: 'Personalized studio wardrobe—French toque, gingham neckerchief, or sun hat depending on the day.',
    communication: 'Proactive supplier alerts, visual status summaries, effortless group splits without awkwardness.',
    context: 'Pop-up schedules, ceramic & apparel SKUs, favorite purveyors, housemates’ dietary preferences.',
    execution: 'Shopify inventory shifts, Faire & QuickBooks POs, Meta Ads throttling, Klaviyo VIPs, Eataly & Apple Pay splits.',
    physical: 'Expressive bag charm or saddle-leather clasp attached to a studio tote.',
    films: ['coat-popup-rescue', 'ceramic-mug-restock', 'chosen']
  },
  {
    id: 'grandparent',
    name: 'The Grandparent',
    subtitle: 'Care, clarity, independence',
    tabKey: 'nana',
    tabImg: './assets/cast/tab-nana.png',
    appearance: 'Gold wire-rim spectacles, cable-knit cardigan, familiar calm expression.',
    communication: 'Large-print clarity, unhurried cadence, zero technical jargon, automatic caregiver sync.',
    context: 'Pharmacy schedule, trusted physicians, preferred drivers, family birthdays and Sunday dinners.',
    execution: 'CVS $0 copay refills, doctor rescheduling, door-to-door car dispatch, shared Apple Calendar sync.',
    physical: 'Simple open-front clip-on or ribbed wrist mount—direct voice access with zero smartphone friction.',
    films: ['grandma']
  }
];

const WORLD_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Lifestyle', label: 'Lifestyle' },
  { id: 'Culture', label: 'Culture' },
  { id: 'Business', label: 'Business' },
  { id: 'Travel', label: 'Travel' },
  { id: 'Finance', label: 'Finance' },
  { id: 'Care', label: 'Care' },
  { id: 'Shared life', label: 'Shared life' }
];

const ADS = [
  {
    id: 'malibu-dawn-surf',
    title: 'Malibu Dawn Surf',
    collection: 'New work',
    trigger: 'Reactive',
    worlds: ['Lifestyle'],
    appsLine: 'Surfline, Rip Curl, iOS Clock, iMessage',
    archetypes: ['The Active Individual', 'The Weekend Connector'],
    video: './assets/videos/05-malibu-dawn-surf-preview.mp4',
    poster: './assets/videos/05-malibu-dawn-surf-poster.jpg',
    openingLine: '“Sunrise surf in Malibu! Check Surfline, grab a wetsuit and wax, set 5:30 AM, text Leo.”',
    payoff: 'Dawn patrol is dialed.',
    creativeSummary: {
      costume: 'Coastal surf-ready Tab outfit with glossy 3D sunrise wave props',
      grammar: 'Coastal dawn terraced deck (panoramic Surfline bar over tall Rip Curl storefront, dark Clock wheel, and live iMessage)',
      visualPremise: 'Surfline live cam shifts from pre-dawn blue to golden sunrise while four real apps resolve in spatial sequence.',
      heroMoment: 'Leo replies “boards loaded” with a live Tapback as the camera pulls back across all four completed apps crowned by a 3D sunrise wave.'
    },
    executionSummary: {
      headline: '4 apps coordinated from ocean conditions to gear purchase and morning handoff',
      ledger: [
        { app: 'Surfline', action: 'Locked Malibu First Point 6:00 AM window', result: '4–5 ft clean · Alert ON' },
        { app: 'Rip Curl + Apple Pay', action: 'Selected Size M 3×2mm wetsuit + surf wax', result: 'Authorized via Face ID' },
        { app: 'iOS Clock', action: 'Dialed scroll drum & labeled Dawn Patrol', result: '5:30 AM toggle ON' },
        { app: 'iMessage', action: 'Sent dawn plan to Leo', result: '“Boards loaded” + Tapback' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Coastal hero reveal', creative: 'Custom coastal Tab styling on clean studio canvas.', execution: 'Establishes the individual’s morning surf persona before the request lands.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'Reactive dawn-patrol text', creative: 'Natural iMessage request bubble with crisp serif captioning.', execution: 'Parses 4 distinct dependencies: swell forecast, gear purchase, alarm, and friend text.' },
      { t: 5.15, range: '0:05 – 0:06', name: 'Surfline Malibu First Point', creative: 'Panoramic cam shifts from pre-dawn cobalt to golden sunrise.', execution: 'Verifies tide curve and locks 4–5 ft clean 6 AM window with swell alert active.' },
      { t: 6.18, range: '0:06 – 0:07', name: 'Rip Curl wetsuit & Apple Pay', creative: 'Studio-photographed wetsuit and wax bar with native Face ID sheet slide-up.', execution: 'Selects stored Size M 3×2mm wetsuit + surf wax bar and completes Face ID checkout.' },
      { t: 7.55, range: '0:07 – 0:09', name: 'iOS Clock 5:30 AM dial', creative: 'Dark native iOS scroll wheel spinning smoothly to 5:30 AM.', execution: 'Labels alarm “Dawn Patrol” and flips master green switch ON.' },
      { t: 9.12, range: '0:09 – 0:11', name: 'Leo iMessage + 4-app pullback', creative: 'Live blue send, Tapback pop, and full 1.00× pullback with 3D sunrise wave.', execution: 'Confirms Leo’s reply “boards loaded” so all four tasks verify complete.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Dawn patrol is dialed.” transitioning into Tab brand lockup.', execution: 'Closes on the human outcome rather than technical logs.' }
    ]
  },
  {
    id: 'coat-popup-rescue',
    title: 'Coat Pop-Up Rescue',
    collection: 'New work',
    trigger: 'Proactive',
    worlds: ['Business'],
    appsLine: 'Gmail, Shopify, Faire, FedEx, Slack',
    archetypes: ['The Brand Founder', 'The Studio Maker', 'The Entrepreneur'],
    video: './assets/videos/06-coat-popup-rescue-preview.mp4',
    poster: './assets/videos/06-coat-popup-rescue-poster.jpg',
    openingLine: 'Tab proactive alert: “Your coat factory just emailed: a delay will affect the December pop-up. We can redirect stock or find a new partner. Thoughts?”',
    payoff: 'December coat drop back on track.',
    creativeSummary: {
      costume: 'Atelier fashion Tab styling paired with 3D puffy camel trench coat and cargo jet props',
      grammar: 'SoHo atelier supply cascade across five real business surfaces',
      visualPremise: 'Demonstrates proactive detection plus real product photography (Camel Trench, Ivory Boucle) and live transfer sliders.',
      heroMoment: 'After locking 30 Shopify coats, Faire PO #4821, and FedEx First Overnight, Tab broadcasts the 54-coat rescue to #soho-popup.'
    },
    executionSummary: {
      headline: 'Proactive supply-chain rescue closing a 48-coat shortfall with 54 coats secured',
      ledger: [
        { app: 'Gmail', action: 'Detected Milano factory delay email', result: '48 coats short for Dec 8 SoHo drop' },
        { app: 'Shopify Admin', action: 'Redirected Camel Trench & Ivory Boucle from Brooklyn', result: '30 coats transferred to SoHo' },
        { app: 'Faire Wholesale', action: 'Filtered 48h Express & issued Rush PO #4821 to Porto Loom', result: '24 backup coats (“Cutting today”)' },
        { app: 'FedEx Express', action: 'Booked First Overnight air cargo waybill', result: 'Arrival locked Dec 6 · 8:00 AM' },
        { app: 'Slack (#soho-popup)', action: 'Broadcast consolidated inventory update', result: '54 coats total confirmed (+6 buffer)' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Atelier Tab reveal', creative: 'Fitted studio wardrobe establishing fashion-founder context.', execution: 'Proactive monitor is already watching vendor email threads in the background.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'Proactive factory alert', creative: 'Tab initiates the conversation—proving the system handles proactive openings, not only requests.', execution: 'Founder replies “Redirect Soho stock and lock a backup,” authorizing multi-vendor action.' },
      { t: 5.10, range: '0:05 – 0:06', name: 'Gmail Milano delay audit', creative: 'Clean inbox card spotlighting the supplier shortfall notice.', execution: 'Extracts exact shortfall (48 coats) and Dec 8 pop-up deadline.' },
      { t: 6.28, range: '0:06 – 0:07', name: 'Shopify 30-coat transfer', creative: 'Studio photography of Camel Trench & Ivory Boucle with live tactile quantity slider.', execution: 'Reallocates 30 Brooklyn units directly into SoHo pop-up inventory.' },
      { t: 7.24, range: '0:07 – 0:08', name: 'Faire Rush PO #4821', creative: '48h Express filter opens live PO drawer and supplier reply.', execution: 'Locks Porto Loom for 24 rush coats; vendor replies “Cutting today.”' },
      { t: 8.44, range: '0:08 – 0:09', name: 'FedEx First Overnight cargo', creative: 'Dispatch booking locks Dec 6 8:00 AM arrival with 3D cargo jet burst.', execution: 'Secures overnight air freight waybill bridging Portugal/warehouse to SoHo.' },
      { t: 9.54, range: '0:09 – 0:11', name: 'Slack #soho-popup broadcast', creative: 'Live team reactions followed by full 1.00× workspace pullback and 3D trench coat.', execution: 'Posts verified 54-coat tally (30 shifted + 24 rush) to store operations channel.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“December coat drop back on track.” into Tab brand lockup.', execution: 'Turns a five-app emergency into one calm line of resolution.' }
    ]
  },
  {
    id: 'concert-drop-rescue',
    title: 'Concert Drop Rescue',
    collection: 'New work',
    trigger: 'Proactive',
    worlds: ['Culture', 'Lifestyle'],
    appsLine: 'DICE, Resy, iMessage',
    archetypes: ['The Music Lover', 'The Cultural Planner'],
    video: './assets/videos/07-concert-drop-rescue-preview.mp4',
    poster: './assets/videos/07-concert-drop-rescue-poster.jpg',
    openingLine: 'Tab proactive alert: “Heads up! Parcels just dropped secret Brooklyn Steel tickets for tonight at 8 PM. Want me to grab two?”',
    payoff: 'Front row tonight. Zero scramble.',
    creativeSummary: {
      costume: 'Downtown nightlife Tab styling with glossy 3D concert props and violet accent energy',
      grammar: 'Concert-night triptych gliding left-to-right across obsidian DICE, cream Resy, and crisp iOS Messages',
      visualPremise: 'High-contrast tonal shifts between DICE ticketing, Lilia Williamsburg dining, and Alex’s excited iMessage reply.',
      heroMoment: 'DICE confirms 2 GA tickets in Wallet, Resy locks Lilia at 6:15 PM, and Alex drops a pink heart Tapback before pullback.'
    },
    executionSummary: {
      headline: 'Proactive cultural drop caught and converted into tickets, timed dinner, and friend sync',
      ledger: [
        { app: 'DICE + Apple Pay', action: 'Selected 2× GA Floor tickets ($116) for Parcels at Brooklyn Steel', result: 'Face ID approved · Added to Wallet' },
        { app: 'Resy', action: 'Booked Lilia Williamsburg for 2 at 6:15 PM', result: 'Pre-show pacing enabled ahead of 8 PM doors' },
        { app: 'iMessage', action: 'Sent ticket chip + dinner itinerary to Alex', result: 'Confirmed with live reply + Heart Tapback' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Music-night hero reveal', creative: 'Expressive culture-forward Tab character reveal.', execution: 'Background monitor watches favorite artist & Brooklyn venue ticket drops.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'Proactive drop alert', creative: 'Spontaneous human reply (“WAIT WHAT?! Grab two right now!”).', execution: 'Approval unlocks immediate ticket checkout and coordinated pre-show dining.' },
      { t: 5.18, range: '0:05 – 0:06', name: 'DICE 2 GA Floor + Apple Pay', creative: 'Obsidian DICE card spotlights left; acid-yellow CTA triggers dark Apple Pay sheet.', execution: 'Increments quantity to 2 GA Floor ($116) and authorizes Face ID into Apple Wallet.' },
      { t: 6.82, range: '0:06 – 0:08', name: 'Resy Lilia 6:15 PM pacing', creative: 'Smooth camera glide to cream Resy card with terracotta Reserve confirmation.', execution: 'Toggles “Pre-show pacing” so dinner finishes comfortably ahead of 8:00 PM doors.' },
      { t: 8.18, range: '0:08 – 0:11', name: 'Messages to Alex + Heart Tapback', creative: 'Live typing into Messages, ticket chip bubble, and springing pink Heart Tapback.', execution: 'Delivers complete evening itinerary and captures friend confirmation.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Front row tonight. Zero scramble.” into Tab brand lockup.', execution: 'Demonstrates speed and taste inside real cultural infrastructure.' }
    ]
  },
  {
    id: 'lost-luggage',
    title: 'Lost Luggage',
    collection: 'New work',
    trigger: 'Crisis response',
    worlds: ['Travel', 'Business'],
    appsLine: 'Fly Delta, Nordstrom, Uber, Slack, Apple Wallet',
    archetypes: ['The Executive', 'The Frequent Traveler'],
    video: './assets/videos/08-lost-luggage-preview.mp4',
    poster: './assets/videos/08-lost-luggage-poster.jpg',
    openingLine: 'Tab proactive alert: “Heads up, your suitcase missed the Dallas connection. Want me to file the bag claim and rush a blazer and shoes over?”',
    payoff: 'Keynote ready. Right on cue.',
    creativeSummary: {
      costume: 'Travel-ready tailored Tab with glossy 3D luggage and keynote stage props',
      grammar: 'Runway-to-stage asymmetric five-app flight deck with live dark Austin street routing',
      visualPremise: 'Five authentic surfaces—navy Fly Delta, white Nordstrom, dark Uber OSRM map, aubergine Slack, and gold-shimmer Apple Wallet.',
      heroMoment: 'Fairmont Austin Wallet pass ignites Express Steamer for Room 1804 beside Elena’s Slack reply before the 1.00× five-app reveal.'
    },
    executionSummary: {
      headline: 'Five-app travel crisis recovery from missed DFW connection to stage-ready wardrobe',
      ledger: [
        { app: 'Fly Delta', action: 'Filed delayed suitcase delivery to Fairmont Austin', result: 'DL 1814 courier + $250 delay credit' },
        { app: 'Nordstrom + Apple Pay', action: 'Ordered 40R navy wool blazer + 10.5 espresso derbies', result: '$615 Domain pickup · Face ID approved' },
        { app: 'Uber Courier Express', action: 'Routed Carlos from Domain Northside → Fairmont Austin', result: '22 min ETA · Pickup PIN 8492' },
        { app: 'Slack (#austin-keynote)', action: 'Messaged backstage producer Elena with live ETA', result: 'Confirmed backstage soundcheck buffer' },
        { app: 'Apple Wallet (Fairmont)', action: 'Toggled Express Steamer on Room 1804 pass', result: 'Steamer queued before arrival' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Keynote traveler reveal', creative: 'Tailored travel Tab on crisp neutral canvas.', execution: 'Flight & baggage tracker detects missed DFW connection proactively.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'Proactive baggage crisis alert', creative: 'Immediate relief response (“Wait, seriously? Yes, lock it all in!”).', execution: 'Single approval authorizes airline claim, wardrobe purchase, courier, and stage notice.' },
      { t: 5.06, range: '0:05 – 0:06', name: 'Fly Delta claim & $250 credit', creative: 'Deep-navy Delta card flips emerald upon confirming courier.', execution: 'Routes bag from DL 1814 directly to Fairmont Austin and secures $250 delay credit.' },
      { t: 5.92, range: '0:06 – 0:07', name: 'Nordstrom 40R blazer & derbies', creative: 'Real studio photography of navy blazer and espresso derbies with Apple Pay Face ID.', execution: 'Uses stored measurements (40R / 10.5) for $615 Domain Northside pickup.' },
      { t: 7.34, range: '0:07 – 0:08', name: 'Uber Courier Express Austin map', creative: 'Live dark OSRM Austin street path illuminating emerald as Carlos drives.', execution: 'Dispatches 22-minute courier with verified pickup PIN 8492.' },
      { t: 8.22, range: '0:08 – 0:09', name: 'Slack #austin-keynote + Wallet steamer', creative: 'Producer Elena replies as Fairmont Wallet pass shimmers gold.', execution: 'Aligns backstage crew and triggers Express Steamer for Room 1804.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Keynote ready. Right on cue.” into Tab brand lockup.', execution: 'Proves real-world operational resilience under time pressure.' }
    ]
  },
  {
    id: 'monthly-bill-audit',
    title: 'Monthly Bill Audit',
    collection: 'New work',
    trigger: 'Optimization',
    worlds: ['Finance'],
    appsLine: 'Rocket Money, Xfinity, Chase, GEICO, Wealthfront',
    archetypes: ['The Household Coordinator', 'The Shared-Bills Anchor', 'The Primary Caregiver'],
    video: './assets/videos/09-monthly-bill-audit-preview.mp4',
    poster: './assets/videos/09-monthly-bill-audit-poster.jpg',
    openingLine: '“My monthly bills are out of control. Cut unused subscriptions, lower my internet bill, and save it!”',
    payoff: 'Bills slashed, $1,440 saved.',
    creativeSummary: {
      costume: 'Crisp finance-audit Tab styling with sky-cyan accent and 3D puffy bill/coin props',
      grammar: 'Wide-hunt 3D spatial voyage—five finance apps erupt across opposite corners, swipe into wings, and magnetically converge',
      visualPremise: 'Forces the camera to hunt, dive, and climb over 600px across obsidian Rocket Money, purple Xfinity, blue Chase, 3D-flipping GEICO, and Wealthfront.',
      heroMoment: 'Mini-Tab drags Wealthfront’s auto-save slider to $120/mo ($1,440/yr) as all five completed cards magnetically converge.'
    },
    executionSummary: {
      headline: 'Verified savings reconciliation: $48 + $40 + $32 = $120/mo ($1,440/yr) + $38 one-time refund',
      reconciliation: {
        annualTotal: '$1,440 / yr',
        monthlyTotal: '$120 / mo recurring',
        segments: [
          { label: 'Subscriptions (Rocket Money)', monthly: '$48/mo', annual: '$576/yr', pct: 40, color: '#e11d48' },
          { label: 'Internet (Xfinity)', monthly: '$40/mo', annual: '$480/yr', pct: 33.3, color: '#7c3aed' },
          { label: 'Insurance (GEICO)', monthly: '$32/mo', annual: '$384/yr', pct: 26.7, color: '#0284c7' }
        ],
        oneTime: 'Additional one-time refund: +$38.00 (Chase duplicate gym charge)'
      },
      ledger: [
        { app: 'Rocket Money', action: 'Canceled Cloud Drive Pro ($19.99), StreamPlus HD ($14.99), News Bundle ($12.99)', result: 'Saves $48/mo ($576/yr)' },
        { app: 'Xfinity Support', action: 'Negotiated competitor fiber match from $95/mo → $55/mo', result: 'Saves $40/mo ($480/yr)' },
        { app: 'Chase Mobile', action: 'Disputed duplicate -$38.00 gym charge', result: '+$38.00 instant one-time refund' },
        { app: 'GEICO Mobile', action: 'Flipped policy card to safe-driver rate ($148 → $116/mo)', result: 'Saves $32/mo ($384/yr)' },
        { app: 'Wealthfront', action: 'Dragged Monthly Auto-Save slider to exact recurring total', result: '$120/mo ($1,440/yr) at 4.50% APY' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Bill-audit hero reveal', creative: 'Clean Tab character entrance setting sky-cyan tonal palette.', execution: 'Prepares five-app personal finance optimization workflow.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'The recurring-bills prompt', creative: 'Immediate relatable frustration answered by “Trimming the fat right now.”', execution: 'Scopes subscription cancellations, retention negotiation, dispute, insurance check, and savings transfer.' },
      { t: 5.15, range: '0:05 – 0:06', name: 'Rocket Money — 3 subs cut', creative: 'Obsidian upper-left card cancels 3 rows and swipes off into left 3D wing.', execution: 'Cloud Drive Pro ($19.99) + StreamPlus HD ($14.99) + News Bundle ($12.99) = $48/mo saved ($576/yr).' },
      { t: 6.56, range: '0:06 – 0:07', name: 'Xfinity — $95 → $55/mo match', creative: 'Camera whips far mid-right to live purple retention chat.', execution: 'Cites $55 competitor fiber rate; loyalty credit drops monthly bill by $40/mo ($480/yr).' },
      { t: 7.42, range: '0:07 – 0:08', name: 'Chase — $38 duplicate refund', creative: 'Camera dives deep bottom-left as -$38.00 flips emerald +$38.00.', execution: 'Disputes duplicate gym billing for an immediate $38.00 one-time credit (kept separate from recurring math).' },
      { t: 8.38, range: '0:08 – 0:09', name: 'GEICO — 3D policy flip', creative: 'Diagonal climb up-right into 180° 3D card flip from $148 to $116/mo.', execution: 'Applies safe-driver discount saving $32/mo ($384/yr).' },
      { t: 9.38, range: '0:09 – 0:11', name: 'Wealthfront — $120/mo convergence', creative: 'Tactile slider drag to $120/mo ($1,440/yr) triggers magnetic five-card convergence.', execution: 'Reconciles $48 + $40 + $32 = $120/mo ($1,440/yr) routed automatically at 4.50% APY.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Bills slashed, $1,440 saved.” rolling into Tab brand lockup.', execution: 'Every single dollar shown on screen reconciles cleanly.' }
    ]
  },
  {
    id: 'maya-new-hire',
    title: 'Maya New Hire',
    collection: 'New work',
    trigger: 'Coordination',
    worlds: ['Business'],
    appsLine: 'DocuSign, Rippling, GitHub, Slack',
    archetypes: ['The Operations Lead', 'The Entrepreneur'],
    video: './assets/videos/10-maya-new-hire-preview.mp4',
    poster: './assets/videos/10-maya-new-hire-poster.jpg',
    openingLine: '“Maya accepted our offer! Send her DocuSign contract, ship her MacBook, open GitHub, and welcome her!”',
    payoff: 'New hire day one ready in seconds.',
    creativeSummary: {
      costume: 'Indigo workplace Tab with four dedicated color-coded mini-Tabs (one per app)',
      grammar: 'Asymmetric 4-app cross-split U-sweep starting top-right in DocuSign and gliding into an aligned onboarding board',
      visualPremise: 'Each dedicated mini-Tab executes 3 crisp UI mutations—signature tag, MDM toggle on Space Black MacBook Pro, GitHub checkboxes, and live Slack welcome.',
      heroMoment: 'Rippling’s Space Black MacBook Pro hardware tile lights up with Zero-Touch MDM armed as GitHub activates 3 repositories.'
    },
    executionSummary: {
      headline: 'End-to-end engineering onboarding across legal, hardware security, code permissions, and team comms',
      ledger: [
        { app: 'DocuSign', action: 'Verified offer terms, placed signature tag, dispatched envelope', result: 'Status: Sent & Executed ✓' },
        { app: 'Rippling IT', action: 'Configured MacBook Pro 14" (Space Black) + Zero-Touch MDM encryption', result: 'MDM Armed · Overnight shipping dispatched' },
        { app: 'GitHub', action: 'Provisioned team access across acme/core-api, acme/ios-client, acme/onboarding-docs', result: '3 Repos Active' },
        { app: 'Slack (#welcome-team)', action: 'Composed & posted team welcome note', result: 'Live post with confetti reactions' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Onboarding hero reveal', creative: 'Clean indigo accent framing Tab for startup operations.', execution: 'Establishes multi-system employee onboarding sequence.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'The new-hire handoff', creative: 'Energetic founder text answered by “Day one setup for Maya starts now.”', execution: 'Maps 4 distinct enterprise permissions: HR/legal, IT/MDM, source control, and internal comms.' },
      { t: 5.10, range: '0:05 – 0:06', name: 'DocuSign offer execution', creative: 'Crisp white contract card top-right; blue mini-Tab places signature box.', execution: 'Verifies employment terms and transitions envelope from Send Offer → Sent & Executed ✓.' },
      { t: 6.35, range: '0:06 – 0:07', name: 'Rippling MacBook Pro + MDM', creative: 'Obsidian hardware tile featuring studio Space Black MacBook Pro 14" and native iOS toggle.', execution: 'Selects MacBook Pro 14" spec, arms Zero-Touch MDM encryption, and books overnight dispatch.' },
      { t: 7.52, range: '0:07 – 0:08', name: 'GitHub 3-repo permissions', creative: 'Authentic dark GitHub access panel ticking indigo checkboxes.', execution: 'Enables acme/core-api, acme/ios-client, and acme/onboarding-docs → 3 Repos Active.' },
      { t: 8.62, range: '0:08 – 0:11', name: 'Slack #welcome-team + aligned board', creative: 'Aubergine channel live-typing welcome with reactions before 4-card alignment.', execution: 'Confirms to the team that Maya’s laptop and repos are live for day one.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“New hire day one ready in seconds.” into Tab brand lockup.', execution: 'Compresses an afternoon of IT & HR admin into one visual proof.' }
    ]
  },
  {
    id: 'chicago-trip-closeout',
    title: 'Chicago Trip Closeout',
    collection: 'New work',
    trigger: 'Reconciliation',
    worlds: ['Finance', 'Travel', 'Business'],
    appsLine: 'Expensify, Microsoft Excel, Ramp, Gmail',
    archetypes: ['The Executive', 'The Operations Lead', 'The Frequent Traveler'],
    video: './assets/videos/11-chicago-trip-closeout-preview.mp4',
    poster: './assets/videos/11-chicago-trip-closeout-poster.jpg',
    openingLine: '“Back from Chicago. Scan my receipts, match the budget, submit Expensify, and clear corporate card holds!”',
    payoff: 'Every trip receipt, balanced and closed.',
    creativeSummary: {
      costume: 'Lake-cobalt business Tab with laser receipt scan and metallic 3D Ramp Visa card flip',
      grammar: 'Mid-left parting constellation—upper cards glide apart cleanly around Tab during low Excel and Gmail dives',
      visualPremise: 'Optical laser sweeps across real receipt photography before diving into a wide Excel ledger, 3D Ramp card flip, and Finance email.',
      heroMoment: 'Tactile horizontal drag inside Microsoft Excel reconciles trip actuals against budget as Ramp flips 3D to $0.00 Held.'
    },
    executionSummary: {
      headline: 'Verified trip ledger: $964.40 actuals vs. $1,000.00 budget ($35.60 under budget) + $435 holds cleared',
      reconciliation: {
        annualTotal: '$964.40 closed',
        monthlyTotal: '$35.60 under $1,000.00 budget',
        segments: [
          { label: 'Receipt 1 · Ground/Transit', monthly: '$142.80', annual: 'vs $150.00 cap', pct: 14.8, color: '#0284c7' },
          { label: 'Receipt 2 · Lodging', monthly: '$520.00', annual: 'Hotel folio', pct: 53.9, color: '#171719' },
          { label: 'Receipt 3 · Client Dining', monthly: '$301.60', annual: 'Combined $821.60 vs $850', pct: 31.3, color: '#5c5b57' }
        ],
        oneTime: 'Corporate card holds cleared on Ramp: $350 + $85 = $435.00 released ($0.00 held)'
      },
      ledger: [
        { app: 'Expensify', action: 'OCR scanned 3 receipts ($142.80 + $520.00 + $301.60) into Trip #408', result: 'Submitted $964.40 ✓' },
        { app: 'Microsoft Excel', action: 'Matched actuals ($142.80 & $821.60) against budget ($150 & $850)', result: '$35.60 under budget · Variance reconciled' },
        { app: 'Ramp', action: 'Cleared two pending hotel/rental holds ($350 + $85)', result: '$435 cleared · $0.00 Held' },
        { app: 'Gmail', action: 'Composed closeout note & attached PDF summary', result: 'Sent to Finance ✓' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Post-trip hero reveal', creative: 'Lake-cobalt palette signaling clean post-travel bookkeeping.', execution: 'Opens four-app financial closeout workflow.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'The trip closeout text', creative: 'Single natural text answered by “Closing the Chicago books right now.”', execution: 'Chains OCR extraction, spreadsheet matching, card hold release, and finance reporting.' },
      { t: 5.08, range: '0:05 – 0:06', name: 'Expensify optical receipt scan', creative: 'Laser beam sweeps real receipt photography on tall left card.', execution: 'Extracts $142.80 + $520.00 + $301.60 = $964.40 and submits Report #408.' },
      { t: 6.48, range: '0:06 – 0:07', name: 'Microsoft Excel budget reconciliation', creative: 'Upper cards part cleanly as camera dives to wide bottom Excel sheet.', execution: 'Matches $142.80 vs $150.00 and $821.60 vs $850.00 ($964.40 total vs $1,000 budget = $35.60 under).' },
      { t: 7.78, range: '0:07 – 0:08', name: 'Ramp corporate holds cleared', creative: 'Native toggles release holds as metallic Ramp Visa flips 180° in 3D.', execution: 'Clears $350 + $85 = $435 in pending holds; status updates to $0.00 Held.' },
      { t: 8.86, range: '0:08 – 0:11', name: 'Gmail PDF closeout to Finance', creative: 'Live typed note, attached report PDF, and blue Send confirmation.', execution: 'Delivers audit-ready closeout packet to Finance.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Every trip receipt, balanced and closed.” into Tab brand lockup.', execution: 'Demonstrates exact accounting integrity across four enterprise tools.' }
    ]
  },
  {
    id: 'ceramic-mug-restock',
    title: 'Ceramic Mug Restock',
    collection: 'New work',
    trigger: 'Commercial operations',
    worlds: ['Business', 'Culture'],
    appsLine: 'Shopify, Meta Ads, QuickBooks, Klaviyo',
    archetypes: ['The Brand Founder', 'The Studio Maker'],
    video: './assets/videos/12-ceramic-mug-restock-preview.mp4',
    poster: './assets/videos/12-ceramic-mug-restock-poster.jpg',
    openingLine: '“Ceramic mug drop sold out! Restock Shopify, dial down Meta spend, fire the PO, and email VIPs.”',
    payoff: 'Waitlist notified. Restock ready.',
    creativeSummary: {
      costume: 'Cobalt kiln Tab paired with studio speckled-terracotta ceramic photography',
      grammar: 'Pinwheel stepped four-app mosaic sweeping top-left across Shopify, dark Meta Ads, 3D-flipping QuickBooks PO, and Klaviyo Studio',
      visualPremise: 'Links inventory, paid acquisition efficiency, supplier procurement, and VIP retention in one coherent visual orbit.',
      heroMoment: 'Mini-Tab drags Meta daily spend from $420 to $85 as the curve flattens, QuickBooks PO #4082 flips 180° into a stamped receipt, and Klaviyo illuminates the mug campaign.'
    },
    executionSummary: {
      headline: 'Synchronized commerce response across inventory, paid media, supplier procurement, and VIP email',
      ledger: [
        { app: 'Shopify Admin', action: 'Restocked Terracotta & Sage ceramic mug SKUs', result: 'Live · 400 units (Wave 2)' },
        { app: 'Meta Ads Manager', action: 'Dragged daily spend cap down while sold-out retargeting paused', result: '$420/d → $85/d (-$335/d waste saved)' },
        { app: 'QuickBooks PO', action: 'Selected Batch B priority run with Clay Co. & fired PO #4082', result: '400 pcs · $3,400 committed · ETA Thu' },
        { app: 'Klaviyo Studio', action: 'Drafted Wave 2 subject line & dispatched campaign', result: 'Sent to 2,480 VIP waitlist members' }
      ]
    },
    beats: [
      { t: 0.6, range: '0:00 – 0:01', name: 'Studio commerce reveal', creative: 'Cobalt-blue commerce accent introducing the studio drop scenario.', execution: 'Prepares four-way operational sync after an instant product sellout.' },
      { t: 2.2, range: '0:01 – 0:04', name: 'The sellout text', creative: 'Urgent founder ping answered by “Sold out already? Launching wave two now.”', execution: 'Coordinates inventory, paid spend protection, procurement, and customer messaging.' },
      { t: 5.04, range: '0:05 – 0:06', name: 'Shopify Wave 2 restock', creative: 'Crisp white storefront adds Terracotta and Sage mug quantities.', execution: 'Updates stock to 400 units and flips storefront status to Live · 400 ✓.' },
      { t: 6.32, range: '0:06 – 0:07', name: 'Meta Ads spend throttle', creative: 'Obsidian analytics card with tactile horizontal drag flattening the spend curve.', execution: 'Drops daily cap from $420/d to $85/d and pauses retargeting so ad dollars are not wasted during transition.' },
      { t: 7.58, range: '0:07 – 0:08', name: 'QuickBooks PO #4082 3D flip', creative: 'Ledger card flips 180° into a stamped dispatch receipt.', execution: 'Commits Batch B Restock (400 ceramic mugs, $3,400) to Clay Co. with ETA Thursday.' },
      { t: 8.72, range: '0:08 – 0:11', name: 'Klaviyo 2,480 VIP launch', creative: 'Hero mug preview illuminates in studio glow as subject line types live.', execution: 'Notifies all 2,480 VIP waitlist subscribers simultaneously.' },
      { t: 12.2, range: '0:12 – 0:15', name: 'Payoff → It’s handled.', creative: '“Waitlist notified. Restock ready.” into Tab brand lockup.', execution: 'Shows how Tab protects margin and momentum across a real DTC stack.' }
    ]
  },
  {
    id: 'solo-exec',
    title: '7:15 AM Deal-Day Reset',
    collection: 'Original deck',
    trigger: 'Coordination',
    worlds: ['Travel', 'Business'],
    appsLine: 'JetBlue, Resy, Apple Wallet',
    archetypes: ['The Executive', 'The Frequent Traveler'],
    video: './assets/videos/01-family-of-one-preview.mp4',
    poster: './assets/videos/01-family-of-one-poster.jpg',
    openingLine: '“Can you keep tabs on my Tokyo brief, move Carbone to 8:30, and hold the 6 PM flight?”',
    payoff: 'Brief sent. Flight held. Table moved.',
    creativeSummary: {
      costume: 'Executive 1:1 fitted matte-black architectural glasses & cashmere turtleneck',
      grammar: 'Manhattan boarding unfold with 30 fps 6 PM wing clouds and Apple Wallet Dual-Pass stack',
      visualPremise: 'Establishes the Family of One—showing executive travel, deal prep, and dining resolved into one crisp Wallet stack.',
      heroMoment: 'Hinged JetBlue Mint Seat 2A pass unfolds beside Carbone 8:30 PM and Tokyo Brief Confirmed ✓.'
    },
    executionSummary: {
      headline: 'Single-person operating unit coordinating morning macro brief, commercial flight, and evening client dinner',
      ledger: [
        { app: 'Brief Synthesis', action: 'Compiled 9:00 AM Tokyo macro brief', result: 'Queued for 8:15 AM review ✓' },
        { app: 'Resy / Carbone', action: 'Shifted client dinner reservation', result: 'Confirmed 8:30 PM ✓' },
        { app: 'JetBlue + Apple Wallet', action: 'Held 6:00 PM JFK→MIA Mint Seat 2A', result: 'Dual-Pass stacked for approval ✓' }
      ]
    },
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Executive hero reveal', creative: '1:1 fitted architectural glasses & cashmere turtleneck on Tab.', execution: 'Introduces the Family of One personal executive relationship.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The 7:15 AM handoff', creative: 'Clean conversational request setting three competing morning priorities.', execution: 'Separates research brief, flight hold, and restaurant shift.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Tribeca executive workbench', creative: 'Live Manhattan footage paired with JFK→MIA route draw and brief synthesis.', execution: 'Executes parallel research, flight availability lock, and table modification.' },
      { t: 7.5, range: '0:07 – 0:09', name: '3D JetBlue Mint unfold', creative: '30 fps wing clouds paired with hinged Mint boarding card.', execution: 'Stages Seat 2A hold prior to final card charge.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Apple Wallet Dual-Pass stack', creative: 'Unified Apple Wallet pass with Marcus Cole portrait & green checkmarks.', execution: 'Delivers all three confirmations in native iOS Wallet.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', creative: '“Brief sent. Flight held. Table moved.” into wink lockup.', execution: 'Reinforces individual-first positioning.' }
    ]
  },
  {
    id: 'chosen',
    title: 'Sunday Courtyard for Eight',
    collection: 'Original deck',
    trigger: 'Coordination',
    worlds: ['Shared life', 'Lifestyle'],
    appsLine: 'Eataly, Parcelle, Apple Pay',
    archetypes: ['The House Host', 'The Sunday Anchor'],
    video: './assets/videos/02-sunday-for-eight-preview.mp4',
    poster: './assets/videos/02-sunday-for-eight-poster.jpg',
    openingLine: '“Eight for pasta at 7—keep a tab on Eataly groceries, 3 chilled pet-nats, and the 4-way split?”',
    payoff: 'Dinner for eight. Zero group-chat chaos.',
    creativeSummary: {
      costume: 'Sunday Chef 1:1 fitted pleated French toque & red-and-white gingham neckerchief',
      grammar: 'Courtyard linen menu unfold resolving into an instant Apple Pay 4-Way House Split',
      visualPremise: 'Preserves downtown creative taste while showing Tab coordinating hosting and expenses across four housemates.',
      heroMoment: 'Textured Sunday Menu unfolds over sunlit wine footage before settling $166.00 → $41.50 across four portraits.'
    },
    executionSummary: {
      headline: 'Chosen-house hosting combining grocery delivery, dietary memory, wine cold-pack, and 4-way settlement',
      ledger: [
        { app: 'Eataly Delivery', action: 'Sourced fresh pasta + Kai’s dairy-free burrata swap', result: 'Delivery locked 5:15 PM' },
        { app: 'Parcelle Wine', action: 'Ordered 3 chilled pet-nats with cold-pack route', result: 'Arrival locked 5:30 PM' },
        { app: 'Apple Pay Split', action: 'Divided $166.00 total evenly across 4 housemates', result: '$41.50 each settled cleanly' }
      ]
    },
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Sunday Chef hero reveal', creative: '1:1 fitted French toque & gingham neckerchief on Tab.', execution: 'Signals personal taste adapted to Sunday hosting.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The hosting text', creative: 'Group-house dinner request sent in one sentence.', execution: 'Triggers grocery sourcing, dietary lookup, wine delivery, and equal split.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Mercer House hosting desk', creative: 'Live pasta clip with pit-crew handoff across purveyors.', execution: 'Automatically recalls Kai’s dairy-free preference from shared house context.' },
      { t: 7.6, range: '0:07 – 0:09', name: '3D Courtyard linen menu unfold', creative: '30 fps sunlit friends toasting paired with unfolding Sunday Menu.', execution: 'Confirms synchronized 5:15 PM and 5:30 PM arrivals.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Apple Pay 4-Way Split', creative: 'Crisp native Apple Pay settlement card across 4 housemate portraits.', execution: 'Reconciles $166.00 ÷ 4 = $41.50 per person with zero spreadsheet friction.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', creative: '“Dinner for eight. Zero group-chat chaos.” into lockup.', execution: 'Shows shared life working cleanly for chosen families.' }
    ]
  },
  {
    id: 'grandma',
    title: 'Nana’s Tuesday Refill & Ride',
    collection: 'Original deck',
    trigger: 'Care coordination',
    worlds: ['Care', 'Shared life'],
    appsLine: 'CVS, Dr. Patel, Apple Calendar',
    archetypes: ['The Grandparent', 'The Primary Caregiver', 'The Remote Caregiver'],
    video: './assets/videos/03-nanas-tuesday-preview.mp4',
    poster: './assets/videos/03-nanas-tuesday-poster.jpg',
    openingLine: '“Can you keep a tab on Nana’s Tuesday meds, move Dr. Patel to Thu, and book her ride?”',
    payoff: 'Her meds on time. Her ride waiting. All set.',
    creativeSummary: {
      costume: 'Grandparent 1:1 fitted gold wire-rim round spectacles, cable-knit cardigan & lavender silk scarf',
      grammar: 'Care triptych glide with extruded large-print cards resolving into Shared Apple Calendar',
      visualPremise: 'Demonstrates accessible multigenerational care—Nana never opens an app while caregivers stay fully synchronized.',
      heroMoment: 'Large-print prescription & driver cards glide into a shared Apple Calendar synced across Elena, Sarah, and David.'
    },
    executionSummary: {
      headline: 'Zero-app eldercare workflow coordinating pharmacy, specialist clinic, car service, and 3 relatives',
      ledger: [
        { app: 'CVS Pharmacy', action: 'Confirmed recurring prescription refill delivery', result: '$0 copay · 10:00 AM delivery' },
        { app: 'Cardiology Clinic', action: 'Rescheduled Dr. Patel from Tuesday to Thursday', result: 'Confirmed Thu 11:30 AM' },
        { app: 'Driver Dispatch', action: 'Booked door-to-door sedan with driver Marcus', result: 'Driver text & plate sent' },
        { app: 'Apple Calendar', action: 'Synced confirmed care timeline across family circle', result: 'Elena, Sarah & David updated ✓' }
      ]
    },
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Grandparent Tab reveal', creative: '1:1 fitted gold wire-rim spectacles and cable-knit cardigan.', execution: 'Shows familiar, accessible Tab persona designed for eldercare.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The caregiver text', creative: 'Relatable cross-generation care request in plain text.', execution: 'Unpacks pharmacy refill, clinic phone call, car booking, and sibling sync.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Family care board', creative: 'Clean visual mapping of pharmacy, specialist slot, and driver route.', execution: 'Confirms $0 copay CVS refill, Thu 11:30 slot, and Driver Marcus pickup.' },
      { t: 7.6, range: '0:07 – 0:09', name: '3D Care Triptych glide', creative: 'Sunlit living-room window paired with extruded large-print cards.', execution: 'Presents high-legibility confirmation cards suitable for older relatives.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Shared Apple Calendar sync', creative: 'Native calendar confirmation across Elena, Sarah & David portraits.', execution: 'Eliminates redundant caregiver check-in texts across households.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', creative: '“Her meds on time. Her ride waiting. All set.” into lockup.', execution: 'Demonstrates calm coordination across three generations.' }
    ]
  },
  {
    id: 'malibu',
    title: 'The Malibu 4 PM Squeeze',
    collection: 'Original deck',
    trigger: 'Coordination',
    worlds: ['Shared life', 'Business'],
    appsLine: 'Keynote, Courier, Bloomist, iMessage',
    archetypes: ['The Working Parent', 'The Household Coordinator'],
    video: './assets/videos/04-malibu-4pm-preview.mp4',
    poster: './assets/videos/04-malibu-4pm-poster.jpg',
    openingLine: '“Can you keep tabs on the Q4 deck at 3, Leo’s cleats for 4:30 practice, and peonies for Maya?”',
    payoff: 'Board deck sent. Cleats on the field.',
    creativeSummary: {
      costume: 'Active Field 1:1 fitted terrycloth sweatband & striped knit collar',
      grammar: 'Golden-hour coastal courier portal culminating in a native iMessage Tapback from Maya',
      visualPremise: 'Bridges work deadlines and family life inside one Tab Ad ending on a joyful human reaction.',
      heroMoment: 'Hinged Malibu 4 PM Confirmation Pass transitions into Maya’s candid portrait and springing ❤️ Tapback.'
    },
    executionSummary: {
      headline: 'Simultaneous work & household collision resolved across deck export, courier, florist, and partner thread',
      ledger: [
        { app: 'Keynote', action: 'Formatted & exported Q4 investor deck appendix', result: '14/14 slides sent ahead of 3 PM' },
        { app: 'Local Courier', action: 'Dispatched forgotten soccer cleats Home → Field 2', result: 'Delivered before 4:30 PM practice' },
        { app: 'Bloomist', action: 'Ordered anniversary peonies ($148)', result: 'Locked for 5:00 PM home delivery' },
        { app: 'iMessage', action: 'Sent Thursday Family Wrap to Maya', result: 'Confirmed with ❤️ Tapback' }
      ]
    },
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Active Field hero reveal', creative: '1:1 fitted sweatband & striped collar on Tab.', execution: 'Sets up the work-plus-family afternoon sprint.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The 4 PM collision', creative: 'Three-part request bridging boardroom, soccer field, and anniversary.', execution: 'Splits into document export, physical courier, and floral checkout.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Malibu 4 PM workbench', creative: 'Keynote 14/14 export, Home→Field 2 route, and Bloomist peonies.', execution: 'Completes all three tasks concurrently without dropping any thread.' },
      { t: 7.6, range: '0:07 – 0:09', name: 'Golden-hour coastal portal', creative: '30 fps Pacific sunset paired with foil-sheen Confirmation Pass.', execution: 'Consolidates delivery windows into one glanceable summary.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Maya iMessage + ❤️ Tapback', creative: 'Candid portrait, Thursday Family Wrap card, and springing ❤️ Tapback.', execution: 'Closes the loop with the partner at home.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', creative: '“Board deck sent. Cleats on the field.” into lockup.', execution: 'Shows Tab bridging personal and professional responsibilities.' }
    ]
  }
];

function getAdById(id) {
  return ADS.find((a) => a.id === id) || ADS[0];
}

// ---- 1. Chapter 02: Six Family Structures + Individual Archetypes → Films ----
let activeFamilyId = FAMILIES[0].id;
const activeArchetypeByFamily = {};

function renderFamilies() {
  const tabsEl = document.getElementById('family-tabs');
  const showcaseEl = document.getElementById('family-showcase');
  if (!tabsEl || !showcaseEl) return;

  const fam = FAMILIES.find((f) => f.id === activeFamilyId) || FAMILIES[0];
  const archId = activeArchetypeByFamily[fam.id] || fam.archetypes[0].id;
  const arch = fam.archetypes.find((a) => a.id === archId) || fam.archetypes[0];

  tabsEl.innerHTML = FAMILIES.map((f) => `
    <button type="button" aria-pressed="${f.id === fam.id}" data-family="${f.id}">${f.tab}</button>
  `).join('');

  showcaseEl.innerHTML = `
    <figure class="family-figure">
      <img src="${fam.photo}" alt="${fam.title}">
      <figcaption>
        <span><strong>${fam.title}</strong> — ${fam.census}</span>
        <span>${fam.pill}</span>
      </figcaption>
      <p class="family-multi-note">${fam.multiNote}</p>
    </figure>

    <div class="family-detail-col">
      <h3>${fam.title}</h3>
      <p class="family-desc">${fam.desc}</p>

      <div class="archetype-selector-block">
        <span class="sub-kicker">Individual archetypes inside this structure</span>
        <div class="archetype-pills" role="tablist" aria-label="Select an individual archetype">
          ${fam.archetypes.map((a) => `
            <button type="button" class="arch-pill" aria-pressed="${a.id === arch.id}" data-arch="${a.id}">
              <span class="arch-dot" aria-hidden="true"></span>
              ${a.name}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="archetype-detail-card">
        <div class="arch-card-head">
          <button type="button" class="arch-living-tab" data-living-tab="${arch.tabKey}" aria-label="${arch.name} Tab">
            <img src="${arch.tabImg}" alt="${arch.name} Tab">
          </button>
          <div>
            <span class="sub-kicker">Selected person &amp; personalized Tab</span>
            <h4>${arch.name}</h4>
            <p>${arch.summary}</p>
          </div>
        </div>

        <dl class="evidence-notes arch-evidence">
          <div>
            <dt>What Tab coordinates</dt>
            <dd>${arch.coordinates}</dd>
          </div>
          <div>
            <dt>Related creative executions</dt>
            <dd class="related-films-row">
              ${arch.films.map((fid) => {
                const film = getAdById(fid);
                return `<button type="button" class="film-jump-chip" data-open-film="${film.id}">${film.title} <span>↗</span></button>`;
              }).join('')}
            </dd>
          </div>
        </dl>

        <div class="family-thread">
          <div class="imsg-blue">${arch.msgUser}</div>
          <div class="imsg-gray">${arch.msgTab}</div>
        </div>
      </div>
    </div>
  `;

  tabsEl.querySelectorAll('[data-family]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFamilyId = btn.dataset.family;
      renderFamilies();
    });
  });

  showcaseEl.querySelectorAll('[data-arch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArchetypeByFamily[fam.id] = btn.dataset.arch;
      renderFamilies();
    });
  });

  bindFilmJumpButtons(showcaseEl);
  refreshLivingTabs();
}

// ---- 2. Chapter 02: Identity & Personalization Exhibit ----
let activePersonaId = PERSONAS[0].id;

function renderPersonaExhibit() {
  const el = document.getElementById('persona-exhibit');
  if (!el) return;

  const p = PERSONAS.find((x) => x.id === activePersonaId) || PERSONAS[0];

  el.innerHTML = `
    <div class="persona-exhibit-head">
      <div>
        <p class="chapter">Interactive personalization exhibit · Authentic living Tab cast</p>
        <h4>Select a person to see how their Tab adapts across four dimensions.</h4>
      </div>
      <div class="persona-picker" role="tablist" aria-label="Choose a person">
        ${PERSONAS.map((item) => `
          <button type="button" class="persona-card-btn" aria-pressed="${item.id === p.id}" data-persona="${item.id}">
            <span class="persona-mini-img"><img src="${item.tabImg}" alt="${item.name}"></span>
            <span>
              <strong>${item.name}</strong>
              <small>${item.subtitle}</small>
            </span>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="persona-stage">
      <div class="persona-hero-col">
        <button type="button" class="persona-living-stage" data-living-tab="${p.tabKey}" aria-label="Interactive ${p.name} Tab">
          <img src="${p.tabImg}" alt="${p.name} Tab">
        </button>
        <strong>${p.name}</strong>
        <span>${p.subtitle}</span>
        <div class="persona-films">
          <small>Watch in Screening Room</small>
          <div class="related-films-row">
            ${p.films.map((fid) => {
              const film = getAdById(fid);
              return `<button type="button" class="film-jump-chip" data-open-film="${film.id}">${film.title} <span>↗</span></button>`;
            }).join('')}
          </div>
        </div>
      </div>

      <dl class="persona-spec-grid">
        <div>
          <dt>01 / Appearance <em>Demonstrated</em></dt>
          <dd>${p.appearance}</dd>
        </div>
        <div>
          <dt>02 / Communication <em>Proposed</em></dt>
          <dd>${p.communication}</dd>
        </div>
        <div>
          <dt>03 / Context <em>Proposed</em></dt>
          <dd>${p.context}</dd>
        </div>
        <div>
          <dt>04 / Execution <em>Proposed</em></dt>
          <dd>${p.execution}</dd>
        </div>
        <div class="is-full-span">
          <dt>Physical expression (Chapter 06 continuity)</dt>
          <dd>${p.physical}</dd>
        </div>
      </dl>
    </div>
  `;

  el.querySelectorAll('[data-persona]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePersonaId = btn.dataset.persona;
      renderPersonaExhibit();
    });
  });

  bindFilmJumpButtons(el);
  refreshLivingTabs();
}

// ---- 3. Chapter 03: Expanded 12-Film Screening Room ----
let activeWorldFilter = 'all';
let activeAdId = ADS[0].id;
let activeInspectMode = 'watch'; // 'watch' | 'creative' | 'execution'
let activeBeatIdx = -1;

function getFilteredAds() {
  if (activeWorldFilter === 'all') return ADS;
  return ADS.filter((a) => a.worlds.includes(activeWorldFilter));
}

function getBeatIndexForVideo(t, beats) {
  let idx = 0;
  for (let i = 0; i < beats.length; i++) {
    if (t >= beats[i].t - 0.15) idx = i;
  }
  return idx;
}

function syncVideoUi() {
  const video = document.getElementById('ad-video');
  const playBtn = document.getElementById('ad-play-btn');
  const timeEl = document.getElementById('ad-timecode');
  const hintEl = document.getElementById('player-mode-hint');
  if (!video) return;

  const ad = getAdById(activeAdId);
  const t = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 15.0;

  if (timeEl) timeEl.textContent = `${t.toFixed(1)}s / ${dur.toFixed(1)}s`;
  if (playBtn) playBtn.textContent = video.paused ? 'Play Tab Ad' : 'Pause';

  if (hintEl) {
    if (activeInspectMode === 'watch') {
      hintEl.textContent = 'Watch mode · uninterrupted playback · click any beat to jump and play';
    } else if (activeInspectMode === 'creative') {
      hintEl.textContent = 'Creative inspection · clicking any beat pauses cleanly on that exact frame';
    } else {
      hintEl.textContent = 'Execution inspection · clicking any beat pauses on that frame to inspect state & logic';
    }
  }

  const beatIdx = video.paused && activeBeatIdx >= 0 ? activeBeatIdx : getBeatIndexForVideo(t, ad.beats);
  document.querySelectorAll('#beat-list button').forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === beatIdx && (t > 0.05 || !video.paused || activeBeatIdx === i)));
  });
}

function renderWorldFilters() {
  const filtersEl = document.getElementById('ad-world-filters');
  if (!filtersEl) return;

  filtersEl.innerHTML = WORLD_FILTERS.map((w) => {
    const count = w.id === 'all' ? ADS.length : ADS.filter((a) => a.worlds.includes(w.id)).length;
    return `
      <button type="button" aria-pressed="${w.id === activeWorldFilter}" data-world-filter="${w.id}">
        ${w.label} <span>${count}</span>
      </button>
    `;
  }).join('');

  filtersEl.querySelectorAll('[data-world-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeWorldFilter = btn.dataset.worldFilter;
      const visible = getFilteredAds();
      if (visible.length && !visible.some((a) => a.id === activeAdId)) {
        activeAdId = visible[0].id;
        activeBeatIdx = -1;
        renderAdScreeningRoom(false);
      } else {
        renderWorldFilters();
        renderFilmCatalog();
      }
    });
  });
}

function renderFilmCatalog() {
  const catalogEl = document.getElementById('ad-catalog');
  const countEl = document.getElementById('catalog-count');
  if (!catalogEl) return;

  const visible = getFilteredAds();
  if (countEl) countEl.textContent = `${visible.length} ${visible.length === 1 ? 'Tab Ad' : 'Tab Ads'}`;

  catalogEl.innerHTML = visible.map((a) => `
    <button type="button" class="catalog-row" aria-pressed="${a.id === activeAdId}" data-ad-pick="${a.id}">
      <img src="${a.poster}" alt="${a.title} poster frame" loading="lazy">
      <div class="catalog-row-text">
        <strong>${a.title}</strong>
        <span class="catalog-meta">${a.trigger} · ${a.appsLine}</span>
      </div>
    </button>
  `).join('');

  catalogEl.querySelectorAll('[data-ad-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdId = btn.dataset.adPick;
      activeBeatIdx = -1;
      renderAdScreeningRoom(activeInspectMode === 'watch');
    });
  });
}

function renderDirectorNotes() {
  const notesEl = document.getElementById('director-notes');
  if (!notesEl) return;

  const ad = getAdById(activeAdId);

  let modePanelHtml = '';
  if (activeInspectMode === 'watch') {
    modePanelHtml = `
      <div class="mode-summary-box">
        <p class="opening-quote-line">${ad.openingLine}</p>
        <dl class="meta-inline-list">
          <div><dt>Payoff</dt><dd>${ad.payoff}</dd></div>
          <div><dt>Applications</dt><dd>${ad.appsLine}</dd></div>
          <div><dt>Archetypes</dt><dd>${ad.archetypes.join(' · ')}</dd></div>
        </dl>
      </div>
    `;
  } else if (activeInspectMode === 'creative') {
    modePanelHtml = `
      <div class="mode-summary-box">
        <span class="inspect-badge">Paused frame inspection active</span>
        <dl class="meta-inline-list">
          <div><dt>Costume &amp; props</dt><dd>${ad.creativeSummary.costume}</dd></div>
          <div><dt>Spatial grammar</dt><dd>${ad.creativeSummary.grammar}</dd></div>
          <div><dt>Visual premise</dt><dd>${ad.creativeSummary.visualPremise}</dd></div>
          <div><dt>Hero moment</dt><dd>${ad.creativeSummary.heroMoment}</dd></div>
        </dl>
      </div>
    `;
  } else {
    const rec = ad.executionSummary.reconciliation;
    const recHtml = rec ? `
      <div class="reconciliation-card">
        <div class="rec-head">
          <span>Verified reconciliation depicted in Tab Ad</span>
          <strong>${rec.annualTotal}</strong>
          <small>${rec.monthlyTotal}</small>
        </div>
        <div class="rec-bar" aria-hidden="true">
          ${rec.segments.map((s) => `<span style="width:${s.pct}%;background:${s.color}"></span>`).join('')}
        </div>
        <ul class="rec-legend">
          ${rec.segments.map((s) => `
            <li>
              <i style="background:${s.color}"></i>
              <span>${s.label}</span>
              <strong>${s.monthly} <small>(${s.annual})</small></strong>
            </li>
          `).join('')}
        </ul>
        <p class="rec-footnote">${rec.oneTime}</p>
      </div>
    ` : '';

    modePanelHtml = `
      <div class="mode-summary-box">
        <span class="inspect-badge">Paused frame inspection active</span>
        <p class="exec-headline">${ad.executionSummary.headline}</p>
        ${recHtml}
        <dl class="exec-ledger">
          ${ad.executionSummary.ledger.map((row) => `
            <div>
              <dt>${row.app}</dt>
              <dd><span>${row.action}</span><strong>${row.result}</strong></dd>
            </div>
          `).join('')}
        </dl>
      </div>
    `;
  }

  notesEl.innerHTML = `
    <div class="director-top-meta">
      <p class="chapter">${ad.collection} · ${ad.trigger} · ${ad.worlds.join(' / ')}</p>
      <h3>${ad.title}</h3>
    </div>

    <div class="inspect-mode-tabs" role="tablist" aria-label="Inspection mode">
      <button type="button" aria-pressed="${activeInspectMode === 'watch'}" data-inspect-mode="watch">Watch</button>
      <button type="button" aria-pressed="${activeInspectMode === 'creative'}" data-inspect-mode="creative">Creative breakdown</button>
      <button type="button" aria-pressed="${activeInspectMode === 'execution'}" data-inspect-mode="execution">Execution breakdown</button>
    </div>

    ${modePanelHtml}

    <div class="beat-list-head">
      <span>Beat-by-beat timeline</span>
      <span>${activeInspectMode === 'watch' ? 'Click beat to jump &amp; play' : 'Click beat to pause &amp; inspect frame'}</span>
    </div>
    <div class="beat-list" id="beat-list">
      ${ad.beats.map((b, i) => `
        <button type="button" data-jump-time="${b.t}" data-beat-idx="${i}" aria-pressed="false">
          <time>${b.range}</time>
          <div>
            <strong>${b.name}</strong>
            <span>${activeInspectMode === 'execution' ? b.execution : b.creative}</span>
          </div>
        </button>
      `).join('')}
    </div>
  `;

  notesEl.querySelectorAll('[data-inspect-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeInspectMode = btn.dataset.inspectMode;
      const video = document.getElementById('ad-video');
      if (video && activeInspectMode !== 'watch' && !video.paused) {
        video.pause();
      }
      renderDirectorNotes();
      syncVideoUi();
    });
  });

  notesEl.querySelectorAll('[data-jump-time]').forEach((row) => {
    row.addEventListener('click', () => {
      const video = document.getElementById('ad-video');
      const targetTime = parseFloat(row.dataset.jumpTime);
      const beatIdx = parseInt(row.dataset.beatIdx, 10);
      if (!video || !Number.isFinite(targetTime)) return;
      activeBeatIdx = beatIdx;

      const applySeek = () => {
        video.currentTime = targetTime;
        if (activeInspectMode === 'watch') {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
        syncVideoUi();
      };

      if (video.readyState >= 1) {
        applySeek();
      } else {
        video.addEventListener('loadedmetadata', applySeek, { once: true });
      }
    });
  });

  syncVideoUi();
}

function renderAdScreeningRoom(autoPlay = false) {
  const video = document.getElementById('ad-video');
  if (!video) return;

  const ad = getAdById(activeAdId);
  renderWorldFilters();
  renderFilmCatalog();

  video.pause();
  video.poster = ad.poster;
  video.src = ad.video;
  video.load();
  if (autoPlay) {
    video.play().catch(() => {});
  }

  renderDirectorNotes();
}

function openFilmInScreeningRoom(filmId) {
  const film = ADS.find((a) => a.id === filmId);
  if (!film) return;
  activeWorldFilter = 'all';
  activeAdId = film.id;
  activeBeatIdx = -1;
  renderAdScreeningRoom(false);
  const section = document.getElementById('screening-room');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindFilmJumpButtons(root = document) {
  root.querySelectorAll('[data-open-film]').forEach((btn) => {
    if (btn.dataset.boundFilm) return;
    btn.dataset.boundFilm = '1';
    btn.addEventListener('click', () => {
      openFilmInScreeningRoom(btn.dataset.openFilm);
    });
  });
}

function initAdControls() {
  const video = document.getElementById('ad-video');
  const playBtn = document.getElementById('ad-play-btn');
  if (!video) return;

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
  }
  ['play', 'pause', 'timeupdate', 'ended', 'loadedmetadata', 'seeked'].forEach((evt) => {
    video.addEventListener(evt, syncVideoUi);
  });
}

// ---- 4. Chapter 05: Expanded Unit Economics Calculator ----
const ECON_PRESETS = [
  { id: 'one', label: 'Family of One (1)', sub: '1 Full seat', full: 1, light: 0, ops: false },
  { id: 'partners', label: 'Partners (2)', sub: '2 Full seats', full: 2, light: 0, ops: false },
  { id: 'household', label: 'Founder Household (3)', sub: '2 Full + 1 Care', full: 2, light: 1, ops: false },
  { id: 'chosen', label: 'Chosen House (4)', sub: '4 Full seats', full: 4, light: 0, ops: false },
  { id: 'multigen', label: 'Multigenerational (5)', sub: '3 Full + 2 Care', full: 3, light: 2, ops: false },
  { id: 'studio', label: 'Studio / Office (6+)', sub: '6 Full + Ops Pool', full: 6, light: 0, ops: true }
];

const econState = {
  full: 2,
  light: 1,
  ops: false,
  includeHw: true,
  usageMult: 1.0
};

function computeEconomics(full, light, ops, includeHw, usageMult) {
  const totalSeats = full + light;
  const extraFull = Math.max(0, full - 1);

  const baseRev = 200;
  const extraFullRev = extraFull * 85;
  const lightRev = light * 35;
  const opsRev = ops ? 100 : 0;
  const totalRev = baseRev + extraFullRev + lightRev + opsRev;
  const perMember = totalRev / totalSeats;

  const llmCogs = (31.0 + extraFull * 21.0 + light * 8.0 + (ops ? 14.0 : 0)) * usageMult;
  const browserCogs = (9.0 + extraFull * 5.5 + light * 1.5 + (ops ? 8.0 : 0)) * usageMult;
  const voiceCogs = (7.5 + extraFull * 5.0 + light * 3.5 + (ops ? 2.5 : 0)) * usageMult;
  const monitorCogs = (4.5 + extraFull * 2.5 + light * 1.0 + (ops ? 3.5 : 0)) * usageMult;
  const directInfra = llmCogs + browserCogs + voiceCogs + monitorCogs;
  const stripeCogs = totalRev * 0.029 + 0.3;
  const hwCogs = includeHw ? totalSeats * 3.5 : 0;
  const totalCogs = directInfra + stripeCogs + hwCogs;
  const grossProfit = totalRev - totalCogs;
  const grossMargin = (grossProfit / totalRev) * 100;

  return {
    totalSeats,
    extraFull,
    baseRev,
    extraFullRev,
    lightRev,
    opsRev,
    totalRev,
    perMember,
    llmCogs,
    browserCogs,
    voiceCogs,
    monitorCogs,
    directInfra,
    stripeCogs,
    hwCogs,
    totalCogs,
    grossProfit,
    grossMargin
  };
}

function renderEconModeler() {
  const presetsEl = document.getElementById('econ-presets');
  const ledgerEl = document.getElementById('econ-ledger');
  const tableBodyEl = document.getElementById('econ-table-body');
  const fullEl = document.getElementById('full-count');
  const lightEl = document.getElementById('light-count');
  const opsBtn = document.getElementById('ops-toggle');
  const hwBtn = document.getElementById('hw-toggle');
  if (!ledgerEl) return;

  const { full, light, ops, includeHw, usageMult } = econState;
  const m = computeEconomics(full, light, ops, includeHw, usageMult);

  if (fullEl) fullEl.textContent = String(full);
  if (lightEl) lightEl.textContent = String(light);
  if (opsBtn) {
    opsBtn.setAttribute('aria-pressed', String(ops));
    opsBtn.textContent = ops ? '+$100/mo Active' : 'Standard';
  }
  if (hwBtn) {
    hwBtn.setAttribute('aria-pressed', String(includeHw));
    hwBtn.textContent = includeHw ? 'Included ($3.50/seat)' : 'Excluded';
  }

  document.querySelectorAll('#usage-pills button').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(parseFloat(btn.dataset.usage) === usageMult));
  });

  if (presetsEl) {
    presetsEl.innerHTML = ECON_PRESETS.map((p) => {
      const active = p.full === full && p.light === light && p.ops === ops;
      return `<button type="button" aria-pressed="${active}" data-econ-preset="${p.id}">${p.label}</button>`;
    }).join('');
    presetsEl.querySelectorAll('[data-econ-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = ECON_PRESETS.find((x) => x.id === btn.dataset.econPreset);
        if (!p) return;
        econState.full = p.full;
        econState.light = p.light;
        econState.ops = p.ops;
        renderEconModeler();
      });
    });
  }

  const fmt = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
  const fmtDec = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const cogsPct = Math.max(0, Math.min(100, (m.totalCogs / m.totalRev) * 100));
  const profitPct = Math.max(0, 100 - cogsPct);
  const estMonths = m.totalSeats === 1 ? 14 : Math.min(30, 18 + m.totalSeats * 2.5);
  const estLtvProfit = m.grossProfit * estMonths;

  ledgerEl.innerHTML = `
    <div class="ledger-top">
      <div>
        <span class="ledger-kicker">Monthly revenue · ${m.totalSeats} ${m.totalSeats === 1 ? 'seat' : 'seats'}</span>
        <strong class="ledger-big">${fmt(m.totalRev)}<small>/mo</small></strong>
        <span class="ledger-sub">${fmt(m.perMember)}/seat effective</span>
      </div>
      <div class="ledger-margin-col">
        <span class="ledger-kicker">Modeled gross margin</span>
        <strong class="ledger-big">${m.grossMargin.toFixed(1)}%</strong>
        <span class="ledger-sub">${fmtDec(m.grossProfit)}/mo modeled gross profit</span>
      </div>
    </div>

    <div class="margin-split-visual">
      <div class="margin-split-bar" role="img" aria-label="Modeled COGS ${cogsPct.toFixed(1)}% versus Gross Profit ${profitPct.toFixed(1)}%">
        <span class="ms-cogs" style="width:${cogsPct.toFixed(2)}%"></span>
        <span class="ms-profit" style="width:${profitPct.toFixed(2)}%"></span>
      </div>
      <div class="margin-split-legend">
        <div><i class="dot-cogs"></i>Modeled COGS <strong>${fmtDec(m.totalCogs)}</strong></div>
        <div><i class="dot-profit"></i>Modeled gross profit <strong>${fmtDec(m.grossProfit)}</strong></div>
      </div>
    </div>

    <div class="ledger-section">
      <p class="ledger-label">Revenue build</p>
      <dl class="ledger-rows">
        <div><dt>Tab Family Base (1st full seat)</dt><dd>${fmtDec(m.baseRev)}</dd></div>
        ${m.extraFull > 0 ? `<div><dt>${m.extraFull} additional full ${m.extraFull === 1 ? 'seat' : 'seats'} × $85</dt><dd>${fmtDec(m.extraFullRev)}</dd></div>` : ''}
        ${light > 0 ? `<div><dt>${light} care / light ${light === 1 ? 'seat' : 'seats'} × $35</dt><dd>${fmtDec(m.lightRev)}</dd></div>` : ''}
        ${ops ? `<div><dt>Dedicated Ops Pool add-on</dt><dd>${fmtDec(m.opsRev)}</dd></div>` : ''}
      </dl>
    </div>

    <div class="ledger-section">
      <p class="ledger-label">Modeled monthly COGS breakdown</p>
      <dl class="ledger-rows">
        <div><dt>Execution infrastructure (LLM, browser, voice, monitors)</dt><dd>${fmtDec(m.directInfra)}</dd></div>
        <div><dt>Payment processing (Stripe 2.9% + $0.30)</dt><dd>${fmtDec(m.stripeCogs)}</dd></div>
        <div><dt>Hardware amortization (${includeHw ? `${m.totalSeats} × $3.50` : 'excluded'})</dt><dd>${fmtDec(m.hwCogs)}</dd></div>
        <div class="ledger-total"><dt>Total modeled COGS</dt><dd>${fmtDec(m.totalCogs)}</dd></div>
      </dl>
    </div>

    <div class="ledger-foot">
      <div><span>Modeled gross profit / mo</span><strong>${fmtDec(m.grossProfit)}</strong></div>
      <div><span>Annualized unit ARR</span><strong>${fmt(m.totalRev * 12)}</strong></div>
      <div><span>Modeled LTV (${Math.round(estMonths)} mo est.)</span><strong>${fmt(estLtvProfit)}</strong></div>
    </div>
  `;

  if (tableBodyEl) {
    tableBodyEl.innerHTML = ECON_PRESETS.map((p) => {
      const row = computeEconomics(p.full, p.light, p.ops, includeHw, usageMult);
      const isSelected = p.full === full && p.light === light && p.ops === ops;
      return `
        <tr class="${isSelected ? 'is-selected' : ''}" data-table-preset="${p.id}" tabindex="0">
          <td><strong>${p.label.replace(/\s*\([^)]*\)/, '')}</strong><span>${p.sub}</span></td>
          <td>${fmt(row.totalRev)}</td>
          <td>${fmt(row.perMember)}</td>
          <td>${fmtDec(row.totalCogs)}</td>
          <td><strong>${row.grossMargin.toFixed(1)}%</strong></td>
        </tr>
      `;
    }).join('');

    tableBodyEl.querySelectorAll('[data-table-preset]').forEach((tr) => {
      const selectRow = () => {
        const p = ECON_PRESETS.find((x) => x.id === tr.dataset.tablePreset);
        if (!p) return;
        econState.full = p.full;
        econState.light = p.light;
        econState.ops = p.ops;
        renderEconModeler();
      };
      tr.addEventListener('click', selectRow);
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRow();
        }
      });
    });
  }
}

function initEconControls() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => { fn(); renderEconModeler(); });
  };
  // Uncapped seat scaling (practical UI range 1–50 / 0–50; no artificial 10/6 household ceiling)
  bind('full-dec', () => { econState.full = Math.max(1, econState.full - 1); });
  bind('full-inc', () => { econState.full = Math.min(50, econState.full + 1); });
  bind('light-dec', () => { econState.light = Math.max(0, econState.light - 1); });
  bind('light-inc', () => { econState.light = Math.min(50, econState.light + 1); });
  bind('ops-toggle', () => { econState.ops = !econState.ops; });
  bind('hw-toggle', () => { econState.includeHw = !econState.includeHw; });

  document.querySelectorAll('#usage-pills button').forEach((btn) => {
    btn.addEventListener('click', () => {
      econState.usageMult = parseFloat(btn.dataset.usage) || 1.0;
      renderEconModeler();
    });
  });

  renderEconModeler();
}

// ---- 5. Living Expressive Tab Family Icons (Dynamic Instance Registry) ----
const TAB_EYE_SPECS = {
  classic: { eyes: [[0.3787, 0.4805], [0.6142, 0.4803]], r: 0.0491, maxGaze: 0.42 },
  founder: { eyes: [[0.3631, 0.4735], [0.6244, 0.4741]], r: 0.0544, maxGaze: 0.26 },
  chef:    { eyes: [[0.3556, 0.6247], [0.5258, 0.6244]], r: 0.0354, maxGaze: 0.42 },
  garden:  { eyes: [[0.3968, 0.5397], [0.5995, 0.5401]], r: 0.0415, maxGaze: 0.40 },
  rain:    { eyes: [[0.3899, 0.5526], [0.5954, 0.5505]], r: 0.0427, maxGaze: 0.40 },
  music:   { eyes: [[0.3904, 0.5247], [0.6010, 0.5246]], r: 0.0423, maxGaze: 0.40 },
  nana:    { eyes: [[0.3569, 0.4595], [0.6342, 0.4602]], r: 0.0500, maxGaze: 0.24 },
  soccer:  { eyes: [[0.3649, 0.4746], [0.6262, 0.4741]], r: 0.0547, maxGaze: 0.36 },
  pajama:  { eyes: [[0.3061, 0.5581], [0.5184, 0.5572]], r: 0.0441, maxGaze: 0.40 }
};

let livingEngine = null;

function initLivingTabs() {
  if (livingEngine) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.38, active: false, lastMove: 0 };
  let attentionTarget = null;
  const spriteCache = new Map();
  const instances = [];

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.lastMove = performance.now();
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();
    }
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    const keyBias = {
      ArrowLeft:  [0.18, 0.42],
      ArrowRight: [0.82, 0.42],
      ArrowUp:    [0.50, 0.14],
      ArrowDown:  [0.50, 0.84],
      Tab:        [0.50, 0.50]
    };
    const b = keyBias[e.key];
    if (b) {
      pointer.x = window.innerWidth * b[0];
      pointer.y = window.innerHeight * b[1];
      pointer.active = true;
      pointer.lastMove = performance.now();
    }
  });

  const smoothstep = (x, a, b) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  function buildSprites(key, img) {
    if (spriteCache.has(key)) return spriteCache.get(key);
    const spec = TAB_EYE_SPECS[key];
    if (!spec || !img.complete || !img.naturalWidth) return null;

    const S = 512;
    const tmp = document.createElement('canvas');
    tmp.width = tmp.height = S;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(img, 0, 0, S, S);

    const eyeRad = spec.r * S;
    const patchR = Math.round(eyeRad * 1.32);
    const box = patchR * 2 + 4;
    const half = box / 2;

    const entries = spec.eyes.map(([nx, ny]) => {
      const cx = nx * S;
      const cy = ny * S;

      const src = document.createElement('canvas');
      src.width = src.height = box;
      const sctx = src.getContext('2d', { willReadFrequently: true });
      sctx.drawImage(tmp, cx - half, cy - half, box, box, 0, 0, box, box);
      const pixels = sctx.getImageData(0, 0, box, box);

      const clean = document.createElement('canvas');
      clean.width = clean.height = box;
      const cctx = clean.getContext('2d');
      const cpix = cctx.createImageData(box, box);

      const ringSamples = [];
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2;
        const sx = Math.max(1, Math.min(box - 2, Math.round(half + Math.cos(ang) * (eyeRad * 1.16))));
        const sy = Math.max(1, Math.min(box - 2, Math.round(half + Math.sin(ang) * (eyeRad * 1.16))));
        const idx = 4 * (sy * box + sx);
        const lum = 0.299 * pixels.data[idx] + 0.587 * pixels.data[idx + 1] + 0.114 * pixels.data[idx + 2];
        if (lum > 185 && pixels.data[idx + 3] > 200) {
          ringSamples.push([pixels.data[idx], pixels.data[idx + 1], pixels.data[idx + 2]]);
        }
      }
      const faceRgb = ringSamples.length
        ? [
            ringSamples.reduce((s, p) => s + p[0], 0) / ringSamples.length,
            ringSamples.reduce((s, p) => s + p[1], 0) / ringSamples.length,
            ringSamples.reduce((s, p) => s + p[2], 0) / ringSamples.length
          ]
        : [242, 241, 238];

      for (let r = 0; r < box; r++) {
        for (let c = 0; c < box; c++) {
          const i = 4 * (r * box + c);
          const rad = Math.hypot(c - half, r - half);
          const alpha = 1 - smoothstep(rad, eyeRad * 1.02, eyeRad * 1.24);
          cpix.data[i]     = faceRgb[0];
          cpix.data[i + 1] = faceRgb[1];
          cpix.data[i + 2] = faceRgb[2];
          cpix.data[i + 3] = Math.round(255 * alpha);
        }
      }
      cctx.putImageData(cpix, 0, 0);

      sctx.globalCompositeOperation = 'destination-in';
      const mask = sctx.createRadialGradient(half, half, eyeRad * 0.88, half, half, eyeRad * 1.06);
      mask.addColorStop(0, '#fff');
      mask.addColorStop(1, '#fff0');
      sctx.fillStyle = mask;
      sctx.fillRect(0, 0, box, box);

      return { cx, cy, box, half, eyeRad, clean, src };
    });

    const pack = { S, maxGaze: spec.maxGaze, entries };
    spriteCache.set(key, pack);
    return pack;
  }

  function registerButtons() {
    // Prune detached instances from dynamic re-renders
    for (let i = instances.length - 1; i >= 0; i--) {
      if (!document.body.contains(instances[i].btn)) {
        instances.splice(i, 1);
      }
    }

    const buttons = [...document.querySelectorAll('[data-living-tab]')];
    buttons.forEach((btn, idx) => {
      if (btn.dataset.livingBound === '1') return;
      btn.dataset.livingBound = '1';

      const key = btn.dataset.livingTab;
      const img = btn.querySelector('img');
      if (!img || !TAB_EYE_SPECS[key]) return;

      const canvas = document.createElement('canvas');
      canvas.className = 'living-eyes-canvas';
      canvas.width = canvas.height = 512;
      btn.appendChild(canvas);

      const cs = getComputedStyle(btn);
      const baseRot = parseFloat(cs.getPropertyValue('--base-rot')) || 0;
      const isHero = btn.classList.contains('world-tab');

      const inst = {
        btn,
        key,
        img,
        canvas,
        ctx: canvas.getContext('2d'),
        baseRot,
        isHero,
        phase: (instances.length + idx) * 1.17 + Math.random() * 2.0,
        gx: 0,
        gy: 0,
        curScale: 1,
        curLift: 0,
        hovered: false,
        happyUntil: 0,
        hopStart: 0,
        nextBlink: performance.now() + 2400 + Math.random() * 7500,
        blinkStart: 0,
        blinkDur: 210,
        doubleBlink: false,
        pack: null
      };

      const loadPack = () => { inst.pack = buildSprites(key, img); };
      if (img.complete && img.naturalWidth) loadPack();
      else img.addEventListener('load', loadPack, { once: true });

      btn.addEventListener('pointerenter', () => { inst.hovered = true; });
      btn.addEventListener('pointerleave', () => { inst.hovered = false; });

      btn.addEventListener('click', () => {
        const now = performance.now();
        inst.happyUntil = now + 1550;
        inst.hopStart = now;
        btn.classList.add('is-happy');
        const rect = btn.getBoundingClientRect();
        attentionTarget = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          until: now + 1200,
          sourceBtn: btn
        };
        setTimeout(() => {
          if (performance.now() >= inst.happyUntil - 40) btn.classList.remove('is-happy');
        }, 1600);
      });

      instances.push(inst);
    });
  }

  function frame(now) {
    const t = now * 0.001;
    const vh = window.innerHeight;

    for (const inst of instances) {
      const rect = inst.btn.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) continue;

      if (!inst.pack && inst.img.complete && inst.img.naturalWidth) {
        inst.pack = buildSprites(inst.key, inst.img);
      }
      const pack = inst.pack;
      if (!pack) continue;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      let tx = 0;
      let ty = 0;
      const hasAttention = attentionTarget && now < attentionTarget.until && attentionTarget.sourceBtn !== inst.btn;
      if (hasAttention) {
        const dx = attentionTarget.x - cx;
        const dy = attentionTarget.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, d / 260);
        tx = (dx / d) * pull;
        ty = (dy / d) * pull;
      } else if (pointer.active && now - pointer.lastMove < 10000) {
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, d / 340);
        tx = (dx / d) * pull;
        ty = (dy / d) * pull;
      } else if (!reducedMotion) {
        tx = Math.sin(t * 0.55 + inst.phase) * 0.45;
        ty = Math.cos(t * 0.42 + inst.phase * 1.3) * 0.25;
      }

      inst.gx += (tx - inst.gx) * 0.08;
      inst.gy += (ty - inst.gy) * 0.08;

      let eyeScaleY = 1;
      if (now >= inst.nextBlink && !inst.blinkStart) {
        inst.blinkStart = now;
        inst.doubleBlink = Math.random() < 0.10;
      }
      if (inst.blinkStart) {
        const bp = (now - inst.blinkStart) / inst.blinkDur;
        if (bp >= 1) {
          inst.blinkStart = 0;
          if (inst.doubleBlink) {
            inst.doubleBlink = false;
            inst.nextBlink = now + 170;
          } else {
            inst.nextBlink = now + 5500 + Math.random() * 6000;
          }
        } else {
          eyeScaleY = 1 - Math.sin(bp * Math.PI) * 0.90;
        }
      }

      const isHappy = now < inst.happyUntil;
      const sparkle = inst.hovered ? 0.85 : (hasAttention ? 0.45 : 0);
      const widen = inst.hovered ? 1.05 : 1.0;

      const floatY = (!reducedMotion && inst.isHero) ? Math.sin(t * 1.15 + inst.phase) * 3.0 : 0;
      const leanX = inst.isHero ? inst.gx * 3.4 : inst.gx * 1.4;
      const leanY = inst.isHero ? inst.gy * 2.6 : inst.gy * 1.0;
      const rot = inst.baseRot + inst.gx * (inst.isHero ? 2.4 : 1.4);

      let hopLift = 0;
      let hopScale = 0;
      if (inst.hopStart && now - inst.hopStart < 820) {
        const hp = (now - inst.hopStart) / 820;
        const arc = Math.pow(Math.sin(hp * Math.PI), 1.5);
        hopLift = arc * (inst.isHero ? -6.5 : -3.5);
        hopScale = arc * 0.045;
      }

      const targetScale = (inst.hovered ? 1.055 : 1.0) + hopScale;
      const targetLift = (inst.hovered ? -2.5 : 0) + hopLift;
      inst.curScale += (targetScale - inst.curScale) * 0.10;
      inst.curLift += (targetLift - inst.curLift) * 0.10;

      inst.btn.style.setProperty('--tx', `${leanX.toFixed(2)}px`);
      inst.btn.style.setProperty('--ty', `${(floatY + leanY + inst.curLift).toFixed(2)}px`);
      inst.btn.style.setProperty('--rot', `${rot.toFixed(2)}deg`);
      inst.btn.style.setProperty('--sx', inst.curScale.toFixed(4));
      inst.btn.style.setProperty('--sy', inst.curScale.toFixed(4));

      const ctx = inst.ctx;
      ctx.clearRect(0, 0, 512, 512);
      for (const e of pack.entries) {
        ctx.drawImage(e.clean, e.cx - e.half, e.cy - e.half);
        const ox = inst.gx * e.eyeRad * pack.maxGaze;
        const oy = inst.gy * e.eyeRad * pack.maxGaze * 0.85;
        const ex = e.cx + ox;
        const ey = e.cy + oy;

        if (isHappy) {
          ctx.save();
          ctx.strokeStyle = '#111216';
          ctx.lineWidth = Math.max(6, e.eyeRad * 0.44);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ex, ey + e.eyeRad * 0.45, e.eyeRad * 0.86, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = Math.max(1.5, e.eyeRad * 0.08);
          ctx.beginPath();
          ctx.arc(ex, ey + e.eyeRad * 0.38, e.eyeRad * 0.86, Math.PI * 1.26, Math.PI * 1.62);
          ctx.stroke();
          ctx.restore();
        } else {
          const w = e.box * widen;
          const h = e.box * widen * eyeScaleY;
          ctx.drawImage(e.src, ex - w / 2, ey - h / 2, w, h);

          if (sparkle > 0.1 && eyeScaleY > 0.5) {
            ctx.save();
            ctx.translate(ex + e.eyeRad * 0.34, ey - e.eyeRad * 0.34);
            const s = e.eyeRad * 0.34 * sparkle;
            ctx.globalAlpha = sparkle;
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s);
            ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }

    requestAnimationFrame(frame);
  }

  livingEngine = { registerButtons };
  registerButtons();
  requestAnimationFrame(frame);
}

function refreshLivingTabs() {
  if (!livingEngine) initLivingTabs();
  else livingEngine.registerButtons();
}

function initStripAdVideo() {
  const video = document.getElementById('strip-ad-video');
  const muteBtn = document.getElementById('strip-ad-mute');
  if (!video) return;

  video.muted = true;
  video.play().catch(() => {});

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (video.paused) video.play().catch(() => {});
      muteBtn.setAttribute('aria-pressed', String(!video.muted));
      muteBtn.textContent = video.muted ? 'Sound on' : 'Mute';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initLivingTabs();
  initStripAdVideo();
  renderFamilies();
  renderPersonaExhibit();
  renderAdScreeningRoom(false);
  initAdControls();
  initEconControls();
  bindFilmJumpButtons(document);
  refreshLivingTabs();
});

// Tab Family — Streamlined Interactive Presentation Engine
// 1. Six Family Structures + Inline Person-Paired Tab Ads (No Stock Photos, No Repetition)
// 2. Clean Tab Ad Reel (Newest Consistent Batch Only)
// 3. Expanded Unit Economics Calculator (Hardware Amortization + Usage Sensitivity + Uncapped Seats)
// 4. Living Expressive Tab Eye-Tracking & Blinking Engine

const ADS = [
  {
    id: 'lost-luggage',
    title: 'Lost Luggage',
    trigger: 'Proactive',
    worlds: ['Travel', 'Business'],
    apps: 'Fly Delta · Nordstrom · Uber · Slack · Apple Wallet',
    video: './assets/videos/08-lost-luggage-preview.mp4',
    poster: './assets/videos/08-lost-luggage-poster.jpg',
    opening: '“Heads up, your suitcase missed the Dallas connection. Want me to file the bag claim and rush a blazer and shoes over?”',
    payoff: 'Keynote ready. Right on cue.'
  },
  {
    id: 'chicago-trip-closeout',
    title: 'Chicago Trip Closeout',
    trigger: 'Reactive',
    worlds: ['Finance', 'Travel', 'Business'],
    apps: 'Expensify · Microsoft Excel · Ramp · Gmail',
    video: './assets/videos/11-chicago-trip-closeout-preview.mp4',
    poster: './assets/videos/11-chicago-trip-closeout-poster.jpg',
    opening: '“Back from Chicago. Scan my receipts, match the budget, submit Expensify, and clear corporate card holds!”',
    payoff: 'Every trip receipt, balanced and closed.'
  },
  {
    id: 'maya-new-hire',
    title: 'Maya New Hire',
    trigger: 'Reactive',
    worlds: ['Business'],
    apps: 'DocuSign · Rippling · GitHub · Slack',
    video: './assets/videos/10-maya-new-hire-preview.mp4',
    poster: './assets/videos/10-maya-new-hire-poster.jpg',
    opening: '“Maya accepted our offer! Send her DocuSign contract, ship her MacBook, open GitHub, and welcome her!”',
    payoff: 'New hire day one ready in seconds.'
  },
  {
    id: 'monthly-bill-audit',
    title: 'Monthly Bill Audit',
    trigger: 'Reactive',
    worlds: ['Finance'],
    apps: 'Rocket Money · Xfinity · Chase · GEICO · Wealthfront',
    video: './assets/videos/09-monthly-bill-audit-preview.mp4',
    poster: './assets/videos/09-monthly-bill-audit-poster.jpg',
    opening: '“My monthly bills are out of control. Cut unused subscriptions, lower my internet bill, and save it!”',
    payoff: 'Bills slashed, $1,440 saved.'
  },
  {
    id: 'concert-drop-rescue',
    title: 'Concert Drop Rescue',
    trigger: 'Proactive',
    worlds: ['Culture'],
    apps: 'DICE · Resy · iMessage',
    video: './assets/videos/07-concert-drop-rescue-preview.mp4',
    poster: './assets/videos/07-concert-drop-rescue-poster.jpg',
    opening: '“Heads up! Parcels just dropped secret Brooklyn Steel tickets for tonight at 8 PM. Want me to grab two?”',
    payoff: 'Front row tonight. Zero scramble.'
  },
  {
    id: 'fashion-emergency',
    title: 'Fashion Emergency',
    trigger: 'Reactive',
    worlds: ['Culture'],
    apps: 'SSENSE · NET-A-PORTER',
    video: './assets/videos/fashion-emergency-preview.mp4',
    poster: './assets/videos/fashion-emergency-poster.jpg',
    opening: '“Tab, someone else is wearing my dress to the gala tonight.”',
    payoff: 'Different dress. Same entrance.'
  },
  {
    id: 'ceramic-mug-restock',
    title: 'Ceramic Mug Restock',
    trigger: 'Reactive',
    worlds: ['Business'],
    apps: 'Shopify · Meta Ads · QuickBooks · Klaviyo',
    video: './assets/videos/12-ceramic-mug-restock-preview.mp4',
    poster: './assets/videos/12-ceramic-mug-restock-poster.jpg',
    opening: '“Ceramic mug drop sold out! Restock Shopify, dial down Meta spend, fire the PO, and email VIPs.”',
    payoff: 'Waitlist notified. Restock ready.'
  },
  {
    id: 'client-sprint-ship',
    title: 'Client Sprint Ship',
    trigger: 'Reactive',
    worlds: ['Business'],
    apps: 'Figma · Stripe · Linear · Dropbox · Slack',
    video: './assets/videos/client-sprint-ship-preview.mp4',
    poster: './assets/videos/client-sprint-ship-poster.jpg',
    opening: '“Just wrapped the Solstice rebrand! Ship the Figma files, send the Stripe invoice, and close the sprint.”',
    payoff: 'Rebrand shipped, $8,500 invoiced.'
  },
  {
    id: 'coat-popup-rescue',
    title: 'Coat Pop-Up Rescue',
    trigger: 'Proactive',
    worlds: ['Business'],
    apps: 'Gmail · Shopify · Faire · FedEx · Slack',
    video: './assets/videos/06-coat-popup-rescue-preview.mp4',
    poster: './assets/videos/06-coat-popup-rescue-poster.jpg',
    opening: '“Your coat factory just emailed: a delay will affect the December pop-up. Redirect stock or lock a backup?”',
    payoff: 'December coat drop back on track.'
  },
  {
    id: 'dinner-party-oven-rescue',
    title: 'Dinner Party Oven Rescue',
    trigger: 'Proactive',
    worlds: ['Home & Life'],
    apps: 'Caviar · Thumbtack · Instacart',
    video: './assets/videos/dinner-party-oven-rescue-preview.mp4',
    poster: './assets/videos/dinner-party-oven-rescue-poster.jpg',
    opening: '“Your oven died 2 hours before your 6-guest dinner. Want me to rescue the menu, rush hot mains, and book a tech?”',
    payoff: 'Dinner is saved. Guests delighted.'
  },
  {
    id: 'snow-day-work-pivot',
    title: 'Snow Day Work Pivot',
    trigger: 'Proactive',
    worlds: ['Home & Life', 'Business'],
    apps: 'Zoom · DoorDash · Thermostat · iMessage',
    video: './assets/videos/snow-day-work-pivot-preview.mp4',
    poster: './assets/videos/snow-day-work-pivot-poster.jpg',
    opening: '“Snow day! School is closed and your train is delayed. Move 9 AM to Zoom, order cocoa, heat the house, and text Maya?”',
    payoff: 'Your snow day just got cozy.'
  },
  {
    id: 'puppy-pickup-rescue',
    title: 'Puppy Pickup Rescue',
    trigger: 'Proactive',
    worlds: ['Home & Life'],
    apps: 'Gmail · Chewy · Petco',
    video: './assets/videos/puppy-pickup-rescue-preview.mp4',
    poster: './assets/videos/puppy-pickup-rescue-poster.jpg',
    opening: '“Big news! Golden Paws Rescue just emailed that Milo is cleared to come home tomorrow at 9 AM. Prep tonight?”',
    payoff: 'Milo comes home already settled.'
  },
  {
    id: 'early-arrival-welcome',
    title: 'Early Arrival Welcome',
    trigger: 'Proactive',
    worlds: ['Travel', 'Home & Life'],
    apps: 'British Airways · Uber · DoorDash · WhatsApp',
    video: './assets/videos/early-arrival-welcome-preview.mp4',
    poster: './assets/videos/early-arrival-welcome-poster.jpg',
    opening: '“Just saw Chloe’s London flight touched down 90 mins early at JFK. Want me to rush the welcome surprise before customs?”',
    payoff: 'Welcome home, before customs.'
  },
  {
    id: 'kyoto-trip-plan',
    title: 'Kyoto Trip Plan',
    trigger: 'Reactive',
    worlds: ['Travel', 'Culture'],
    apps: 'Airbnb · Shinkansen · Maps',
    video: './assets/videos/kyoto-trip-plan-preview.mp4',
    poster: './assets/videos/kyoto-trip-plan-poster.jpg',
    opening: '“Turn my Kyoto bucket list into a real trip. Book the ryokan, Shinkansen, and map day one!”',
    payoff: 'Kyoto booked, autumn awaits.'
  },
  {
    id: 'desert-weekend-rescue',
    title: 'Desert Weekend Rescue',
    trigger: 'Proactive',
    worlds: ['Travel', 'Home & Life'],
    apps: 'Gmail · Airbnb · Turo · Resy',
    video: './assets/videos/desert-weekend-rescue-preview.mp4',
    poster: './assets/videos/desert-weekend-rescue-poster.jpg',
    opening: '“Morning! Your Joshua Tree Airbnb just canceled over a burst pipe. Want me to rescue the whole desert weekend?”',
    payoff: 'Desert weekend, totally saved.'
  }
];

const WORLD_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Business', label: 'Business' },
  { id: 'Finance', label: 'Finance' },
  { id: 'Travel', label: 'Travel' },
  { id: 'Culture', label: 'Culture' },
  { id: 'Home & Life', label: 'Home & Life' }
];

const FAMILIES = [
  {
    id: 'solo-exec',
    tab: 'Family of One',
    title: 'Family of One',
    meta: '30% of U.S. households · Solo operating unit',
    desc: 'Living alone is the natural starting point for Tab Family. One person still balances executive travel, recurring finances, culture, and spontaneous nights out—and Tab adapts to every part of their life.',
    archetypes: [
      {
        id: 'exec-solo',
        name: 'The Executive',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'High-stakes client travel where a missed connection or lost bag cannot derail a morning keynote.',
        coordinates: 'Delayed luggage claims, tailored wardrobe sourcing, local couriers, backstage producer updates, and hotel prep.',
        msgUser: 'Wait, seriously? Yes—file the bag claim and rush a blazer and shoes over!',
        msgTab: 'Locked—Delta courier + $250 credit filed, Nordstrom 40R blazer & derbies dispatched via Uber Courier, Fairmont steamer armed.',
        adId: 'lost-luggage'
      },
      {
        id: 'music-solo',
        name: 'The Music Lover',
        tabKey: 'music',
        tabImg: './assets/cast/tab-music.png',
        summary: 'Tracking secret concert drops, neighborhood dining, and spontaneous nights out with close friends.',
        coordinates: 'Proactive ticket drop alerts, Apple Pay floor tickets, pre-show Resy pacing, and group iMessage coordination.',
        msgUser: 'WAIT WHAT?! Parcels at Brooklyn Steel tonight—grab two right now!',
        msgTab: 'Front row locked—two GA Floor tickets in Wallet, Lilia at 6:15 PM with pre-show pacing, and Alex already replied.',
        adId: 'concert-drop-rescue'
      },
      {
        id: 'style-solo',
        name: 'The Style Insider',
        tabKey: 'classic',
        tabImg: './assets/brand/tab-face.png',
        summary: 'Last-minute wardrobe pivots before major evenings, galleries, and galas.',
        coordinates: 'Same-day luxury sourcing across SSENSE and NET-A-PORTER, stored sizing checks, and rush courier arrival.',
        msgUser: 'Tab, someone else is wearing my dress to the gala tonight.',
        msgTab: 'Handled—curated replacements in your size pulled across SSENSE and NET-A-PORTER with same-day courier locked.',
        adId: 'fashion-emergency'
      }
    ]
  },
  {
    id: 'partners',
    tab: 'Partners & Founders',
    title: 'Partners & Founders',
    meta: '2 members · Shared home, studio, or company',
    desc: 'Two demanding lives sharing a calendar, business, or home. Each partner keeps their own private Tab while sharing studio drops, client deliverables, and life milestones.',
    archetypes: [
      {
        id: 'brand-founder',
        name: 'The Brand Founder',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Running limited-edition drops, managing inventory, supplier purchase orders, and paid media spend.',
        coordinates: 'Shopify Wave 2 restocks, Meta Ads daily spend caps, QuickBooks supplier POs, and Klaviyo VIP campaigns.',
        msgUser: 'Ceramic mug drop sold out! Restock Shopify, dial down Meta spend, fire the PO, and email VIPs.',
        msgTab: 'Wave two live—400 units published, Meta capped at $85/day, QuickBooks PO #4082 dispatched, and 2,480 VIPs notified.',
        adId: 'ceramic-mug-restock'
      },
      {
        id: 'design-partner',
        name: 'The Design Partner',
        tabKey: 'garden',
        tabImg: './assets/cast/tab-garden.png',
        summary: 'Shipping final client rebrands, packaging handoff files, invoicing, and closing studio sprints cleanly.',
        coordinates: 'Figma exports, Dropbox delivery links, Stripe $8,500 invoicing, Linear sprint closeout, and Slack team sign-off.',
        msgUser: 'Just wrapped the Solstice rebrand! Ship the Figma files, send the Stripe invoice, and close the sprint.',
        msgTab: 'Shipped—Figma package live in Dropbox, $8,500 Stripe invoice dispatched, Linear sprint closed, and Slack updated.',
        adId: 'client-sprint-ship'
      },
      {
        id: 'new-home-partners',
        name: 'The New-Dog Partners',
        tabKey: 'rain',
        tabImg: './assets/cast/tab-rain.png',
        summary: 'Coordinating shared home milestones when life moves faster than expected.',
        coordinates: 'Proactive rescue email detection, Chewy & Petco essentials, same-day delivery, and partner calendar sync.',
        msgUser: 'Milo is cleared for 9 AM tomorrow?! Yes—order everything tonight so we’re ready.',
        msgTab: 'All set—crate, food, and leash scheduled across Chewy and Petco ahead of 9 AM pickup.',
        adId: 'puppy-pickup-rescue'
      }
    ]
  },
  {
    id: 'chosen',
    tab: 'Chosen House',
    title: 'Chosen House',
    meta: '4 members · Shared house & creative circle',
    desc: 'Family is formed through the people you choose to share life with. Friends and housemates share hosting, recurring household bills, and group trips without anyone playing bill collector.',
    archetypes: [
      {
        id: 'house-host',
        name: 'The House Host',
        tabKey: 'chef',
        tabImg: './assets/cast/tab-chef.png',
        summary: 'Hosting six friends when the oven breaks two hours before everyone walks through the door.',
        coordinates: 'Menu rescue via Caviar, missing sides via Instacart, and an appliance repair tech booked on Thumbtack.',
        msgUser: 'The oven just died before six people get here—rescue dinner and book a repair tech!',
        msgTab: 'Dinner saved—hot mains locked on Caviar, sides coming via Instacart, and a Thumbtack tech confirmed.',
        adId: 'dinner-party-oven-rescue'
      },
      {
        id: 'house-bills',
        name: 'The Shared-Bills Anchor',
        tabKey: 'rain',
        tabImg: './assets/cast/tab-rain.png',
        summary: 'Keeping shared utilities, forgotten subscriptions, insurance rates, and monthly savings lean.',
        coordinates: 'Rocket Money cancellations ($48/mo), Xfinity fiber match (-$40/mo), GEICO rate drop (-$32/mo), Chase $38 refund, and Wealthfront auto-save.',
        msgUser: 'My monthly bills are out of control. Cut unused subscriptions, lower my internet bill, and save it!',
        msgTab: 'Trimmed—$120/mo ($1,440/yr) routed to Wealthfront auto-save plus a $38 duplicate Chase charge refunded.',
        adId: 'monthly-bill-audit'
      },
      {
        id: 'travel-crew',
        name: 'The Travel Crew',
        tabKey: 'music',
        tabImg: './assets/cast/tab-music.png',
        summary: 'Turning a group bucket-list chat into booked stays, rail passes, and a real itinerary.',
        coordinates: 'Kyoto ryokan booking on Airbnb, Shinkansen seats, and mapped day-one routing shared cleanly.',
        msgUser: 'Turn my Kyoto bucket list into a real trip. Book the ryokan, Shinkansen, and map day one!',
        msgTab: 'Booked—Kyoto ryokan confirmed on Airbnb, Shinkansen locked, and day-one map ready for the crew.',
        adId: 'kyoto-trip-plan'
      }
    ]
  },
  {
    id: 'blended',
    tab: 'Long-Distance',
    title: 'Long-Distance Circle',
    meta: '2+ homes · Cross-city & international ties',
    desc: 'You do not need to share a roof to operate as a Tab Family. Siblings, remote partners, and traveling friends stay synced across flights, arrivals, and weekend reunions.',
    archetypes: [
      {
        id: 'family-connector',
        name: 'The Sibling Connector',
        tabKey: 'nana',
        tabImg: './assets/cast/tab-nana.png',
        summary: 'Tracking international family arrivals and pulling together a welcome before customs clears.',
        coordinates: 'Live British Airways arrival tracking, Uber pickup timing, DoorDash welcome treats, and WhatsApp family updates.',
        msgUser: 'Chloe landed 90 minutes early?! Rush the whole welcome surprise before she clears customs.',
        msgTab: 'On it—Uber timed to JFK customs, DoorDash welcome basket en route, and WhatsApp updated.',
        adId: 'early-arrival-welcome'
      },
      {
        id: 'frequent-traveler',
        name: 'The Frequent Traveler',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Landing from client cities and closing out receipts, budgets, and corporate card holds cleanly.',
        coordinates: 'Expensify OCR scan ($964.40), Excel budget reconciliation, $435 Ramp hold release, and Gmail closeout to Finance.',
        msgUser: 'Back from Chicago. Scan my receipts, match the budget, submit Expensify, and clear corporate card holds!',
        msgTab: 'Books closed—$964.40 Expensify report #408 submitted, budget matched, $435 Ramp holds cleared, Finance emailed.',
        adId: 'chicago-trip-closeout'
      },
      {
        id: 'weekend-crew',
        name: 'The Weekend Crew',
        tabKey: 'soccer',
        tabImg: './assets/cast/tab-soccer.png',
        summary: 'Saving a long-planned desert reunion when an Airbnb cancels at the last minute.',
        coordinates: 'Replacement Joshua Tree Airbnb, Turo SUV shift, and Resy dinner rebooking triggered proactively from Gmail.',
        msgUser: 'Our Joshua Tree Airbnb burst a pipe?! Rescue the whole desert weekend right now.',
        msgTab: 'Saved—replacement house booked, Turo pickup aligned, and Resy dinner locked for the group.',
        adId: 'desert-weekend-rescue'
      }
    ]
  },
  {
    id: 'multigen',
    tab: 'Multigenerational',
    title: 'Multigenerational Circle',
    meta: '3 generations · Zero-app coordination',
    desc: 'Different generations experience Tab at the exact complexity that fits their life—simple voice or text for older relatives, full multi-app orchestration for the family members coordinating around them.',
    archetypes: [
      {
        id: 'care-coordinator',
        name: 'The Family Coordinator',
        tabKey: 'nana',
        tabImg: './assets/cast/tab-nana.png',
        summary: 'Coordinating airport pickups, home arrivals, and family check-ins across generations without app friction.',
        coordinates: 'Flight tracking, trusted car pickups, grocery/meal arrival, and calm group thread updates.',
        msgUser: 'Track Chloe’s early arrival at JFK, shift the car, and keep the whole family thread posted.',
        msgTab: 'Handled—driver synced to her early landing, welcome items arriving, and WhatsApp updated for everyone.',
        adId: 'early-arrival-welcome'
      },
      {
        id: 'family-treasurer',
        name: 'The Household Optimizer',
        tabKey: 'pajama',
        tabImg: './assets/cast/tab-pajama.png',
        summary: 'Auditing overlapping internet, insurance, and recurring subscriptions across a multi-member household.',
        coordinates: 'Recurring bill pruning, provider retention chats, duplicate charge disputes, and automated monthly savings.',
        msgUser: 'Cut unused subscriptions, lower our internet and auto rates, and route the savings automatically.',
        msgTab: 'Locked—$120/mo ($1,440/yr) auto-routing into Wealthfront plus a $38 duplicate charge refunded.',
        adId: 'monthly-bill-audit'
      },
      {
        id: 'sunday-host',
        name: 'The Family Host',
        tabKey: 'chef',
        tabImg: './assets/cast/tab-chef.png',
        summary: 'Keeping Sunday dinner for the whole family on track even when kitchen appliances fail mid-afternoon.',
        coordinates: 'Hot main delivery, missing table staples, and vetted home appliance repair booked in one sequence.',
        msgUser: 'The oven quit two hours before family dinner—save the meal and get a technician scheduled.',
        msgTab: 'Handled—Caviar mains and Instacart sides locked in time for dinner, plus a repair visit confirmed.',
        adId: 'dinner-party-oven-rescue'
      }
    ]
  },
  {
    id: 'founder-kids',
    tab: 'Founder Household',
    title: 'Founder Household',
    meta: 'Work + home + kids · High daily overlap',
    desc: 'One vivid slice of Tab Family—not the whole definition. Households juggling school closures, company hiring, and retail operations keep work private while household coordination runs smoothly.',
    archetypes: [
      {
        id: 'working-parent',
        name: 'The Working Parent',
        tabKey: 'soccer',
        tabImg: './assets/cast/tab-soccer.png',
        summary: 'Pivoting cleanly when a sudden snow day closes school and delays the morning commute.',
        coordinates: 'Proactive Zoom shift for 9 AM meetings, DoorDash hot cocoa for the kids, thermostat prep, and texting Maya.',
        msgUser: 'Snow day and delayed train?! Move 9 AM to Zoom, order cocoa, heat the house, and text Maya.',
        msgTab: 'Handled—9 AM moved to Zoom, DoorDash cocoa on the way, home heated, and Maya already looped in.',
        adId: 'snow-day-work-pivot'
      },
      {
        id: 'hiring-founder',
        name: 'The Hiring Founder',
        tabKey: 'founder',
        tabImg: './assets/cast/tab-founder.png',
        summary: 'Getting a new engineer completely set up for day one without losing an afternoon to admin.',
        coordinates: 'DocuSign offer execution, Rippling Space Black MacBook Pro 14" with Zero-Touch MDM, GitHub repos, and Slack welcome.',
        msgUser: 'Maya accepted our offer! Send her DocuSign contract, ship her MacBook, open GitHub, and welcome her!',
        msgTab: 'Day one ready—DocuSign executed, MacBook Pro MDM armed & shipped, 3 GitHub repos active, Slack welcome live.',
        adId: 'maya-new-hire'
      },
      {
        id: 'retail-operator',
        name: 'The Retail Operator',
        tabKey: 'garden',
        tabImg: './assets/cast/tab-garden.png',
        summary: 'Catching factory delays before they derail a physical pop-up launch.',
        coordinates: 'Gmail delay audit, Shopify 30-coat transfer, Faire rush PO #4821, FedEx First Overnight, and Slack #soho-popup update.',
        msgUser: 'Redirect Soho stock and lock a backup partner so the December coat drop stays on schedule.',
        msgTab: 'Rescued—54 coats secured across Shopify and Porto Loom, FedEx Overnight booked, and #soho-popup updated.',
        adId: 'coat-popup-rescue'
      }
    ]
  }
];

function getAdById(id) {
  return ADS.find((a) => a.id === id) || ADS[0];
}

// ---- 1. Chapter 02: Family Structures + Inline Person-Paired Tab Ads ----
let activeFamilyId = FAMILIES[0].id;
const activeArchetypeByFamily = {};

function renderFamilies() {
  const tabsEl = document.getElementById('family-tabs');
  const showcaseEl = document.getElementById('family-showcase');
  if (!tabsEl || !showcaseEl) return;

  const fam = FAMILIES.find((f) => f.id === activeFamilyId) || FAMILIES[0];
  const archId = activeArchetypeByFamily[fam.id] || fam.archetypes[0].id;
  const arch = fam.archetypes.find((a) => a.id === archId) || fam.archetypes[0];
  const ad = getAdById(arch.adId);

  tabsEl.innerHTML = FAMILIES.map((f) => `
    <button type="button" aria-pressed="${f.id === fam.id}" data-family="${f.id}">${f.tab}</button>
  `).join('');

  showcaseEl.innerHTML = `
    <div class="family-header-band">
      <div class="family-head-inline">
        <h3>${fam.title}</h3>
        <span class="family-meta-pill">${fam.meta}</span>
      </div>
      <p class="family-desc">${fam.desc}</p>

      <div class="archetype-selector-block">
        <span class="sub-kicker">Select a person inside ${fam.tab} to watch their Tab Ad</span>
        <div class="archetype-pills" role="tablist" aria-label="Select a person">
          ${fam.archetypes.map((a) => `
            <button type="button" class="arch-pill" aria-pressed="${a.id === arch.id}" data-arch="${a.id}">
              <span class="arch-dot" aria-hidden="true"></span>
              ${a.name}
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="archetype-detail-card is-contained">
      <div class="arch-card-info">
        <div class="arch-card-head">
          <button type="button" class="arch-living-tab" data-living-tab="${arch.tabKey}" aria-label="${arch.name} Tab">
            <img src="${arch.tabImg}" alt="${arch.name} Tab">
          </button>
          <div>
            <span class="sub-kicker">Personalized Tab · ${ad.title}</span>
            <h4>${arch.name}</h4>
            <p>${arch.summary}</p>
          </div>
        </div>

        <dl class="evidence-notes arch-evidence">
          <div>
            <dt>What Tab handles</dt>
            <dd>${arch.coordinates}</dd>
          </div>
          <div>
            <dt>Apps coordinated</dt>
            <dd>${ad.apps}</dd>
          </div>
        </dl>

        <div class="family-thread">
          <div class="imsg-blue">${arch.msgUser}</div>
          <div class="imsg-gray">${arch.msgTab}</div>
        </div>
      </div>

      <div class="family-ad-col">
        <div class="ad-video-frame family-video-frame">
          <video id="family-ad-video" src="${ad.video}" poster="${ad.poster}" controls playsinline preload="auto"></video>
        </div>
        <div class="player-bar">
          <div class="player-bar-top">
            <button type="button" id="family-ad-play">Play Tab Ad</button>
            <span id="family-ad-time">0.0s / 15.0s</span>
          </div>
          <div class="family-ad-meta">
            <strong>${ad.title}</strong> · <span>${ad.trigger}</span>
          </div>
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

  const fVideo = document.getElementById('family-ad-video');
  const fPlay = document.getElementById('family-ad-play');
  const fTime = document.getElementById('family-ad-time');
  if (fVideo) {
    const syncFamVideo = () => {
      const t = Number.isFinite(fVideo.currentTime) ? fVideo.currentTime : 0;
      const d = Number.isFinite(fVideo.duration) && fVideo.duration > 0 ? fVideo.duration : 15.0;
      if (fTime) fTime.textContent = `${t.toFixed(1)}s / ${d.toFixed(1)}s`;
      if (fPlay) fPlay.textContent = fVideo.paused ? 'Play Tab Ad' : 'Pause';
    };
    if (fPlay) {
      fPlay.addEventListener('click', () => {
        if (fVideo.paused) fVideo.play().catch(() => {});
        else fVideo.pause();
      });
    }
    ['play', 'pause', 'timeupdate', 'ended', 'loadedmetadata'].forEach((evt) => {
      fVideo.addEventListener(evt, syncFamVideo);
    });
    syncFamVideo();
  }

  refreshLivingTabs();
}

// ---- 2. Chapter 03: Clean Tab Ad Reel (Newest Consistent Batch) ----
let activeWorldFilter = 'all';
let activeAdId = ADS[0].id;

function getFilteredAds() {
  if (activeWorldFilter === 'all') return ADS;
  return ADS.filter((a) => a.worlds.includes(activeWorldFilter));
}

function syncReelVideoUi() {
  const video = document.getElementById('ad-video');
  const playBtn = document.getElementById('ad-play-btn');
  const timeEl = document.getElementById('ad-timecode');
  if (!video) return;

  const t = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 15.0;
  if (timeEl) timeEl.textContent = `${t.toFixed(1)}s / ${dur.toFixed(1)}s`;
  if (playBtn) playBtn.textContent = video.paused ? 'Play Tab Ad' : 'Pause';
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
        renderAdReel(false);
      } else {
        renderWorldFilters();
        renderAdGrid();
      }
    });
  });
}

function renderAdGrid() {
  const gridEl = document.getElementById('ad-catalog');
  const countEl = document.getElementById('catalog-count');
  if (!gridEl) return;

  const visible = getFilteredAds();
  if (countEl) countEl.textContent = `${visible.length} ${visible.length === 1 ? 'Tab Ad' : 'Tab Ads'}`;

  gridEl.innerHTML = visible.map((a) => `
    <button type="button" class="reel-tile" aria-pressed="${a.id === activeAdId}" data-ad-pick="${a.id}">
      <div class="reel-tile-thumb">
        <img src="${a.poster}" alt="${a.title}" loading="lazy">
        <span class="reel-tile-badge">${a.trigger}</span>
      </div>
      <div class="reel-tile-body">
        <strong>${a.title}</strong>
        <span>${a.apps}</span>
      </div>
    </button>
  `).join('');

  gridEl.querySelectorAll('[data-ad-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdId = btn.dataset.adPick;
      renderAdReel(true);
    });
  });
}

function renderAdReel(autoPlay = false) {
  const video = document.getElementById('ad-video');
  const capEl = document.getElementById('reel-caption');
  if (!video) return;

  const ad = getAdById(activeAdId);
  renderWorldFilters();
  renderAdGrid();

  video.pause();
  video.poster = ad.poster;
  video.src = ad.video;
  video.load();
  if (autoPlay) {
    video.play().catch(() => {});
  }

  if (capEl) {
    capEl.innerHTML = `
      <span class="reel-cap-kicker">${ad.trigger} · ${ad.worlds.join(' / ')}</span>
      <h4>${ad.title}</h4>
      <p class="reel-cap-quote">${ad.opening}</p>
      <p class="reel-cap-apps">${ad.apps}</p>
      <p class="reel-cap-payoff">${ad.payoff}</p>
    `;
  }

  syncReelVideoUi();
}

function openFilmInScreeningRoom(adId) {
  const ad = ADS.find((a) => a.id === adId);
  if (!ad) return;
  activeWorldFilter = 'all';
  activeAdId = ad.id;
  renderAdReel(false);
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
    video.addEventListener(evt, syncReelVideoUi);
  });
}

// ---- 3. Chapter 05: Expanded Unit Economics Calculator ----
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

// ---- 4. Living Expressive Tab Family Icons (Dynamic Instance Registry) ----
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
  renderAdReel(false);
  initAdControls();
  initEconControls();
  bindFilmJumpButtons(document);
  refreshLivingTabs();
});

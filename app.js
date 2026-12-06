// Tab Family — Clean Editorial Interactive Engine + Real tab-ad-kit Video Screening Room + CFO Unit Economics Modeler

const FAMILIES = [
  {
    id: 'solo-exec',
    tab: 'Family of One',
    title: 'The Family of One (Solo Executive & CEO)',
    census: '30% of U.S. households are solo units · High-output founders, partners & fund principals',
    archetype: 'The Family of One',
    archetypeSub: 'One person. Full chief-of-staff execution.',
    pill: 'Tribeca / Midtown · 1 member',
    photo: './assets/family-solo-exec.jpg',
    desc: 'A hedge fund CEO, solo founder, or partner living alone is still a Tab Family—a single-person operating unit whose work, travel, health, legal paperwork, and personal life collide every morning. One trusted contact keeps tabs on all of it inside a single text thread.',
    problems: [
      { who: 'Work & Deal Flow', text: 'Prepping a 9 AM Tokyo macro brief, moving investor dinners, and chasing vendor signatures before markets open.' },
      { who: 'Travel & Mobility', text: 'Monitoring flight delays, holding Mint/Delta One seats, coordinating black cars, and locking last-minute tables.' },
      { who: 'Life & Health Ops', text: 'Booking preventative labs, contesting billing errors, scheduling tailoring, and managing apartment maintenance.' }
    ],
    msgUser: 'Can you keep tabs on my 9 AM Tokyo brief, move tonight’s Carbone table to 8:30, and hold the 6 PM Mint flight to Miami?',
    msgTab: 'On it—brief summary queued for 8:15, Carbone shifted to 8:30 PM, and JetBlue Mint seat 2A held for your approval.'
  },
  {
    id: 'partners',
    tab: 'Partners & Founders',
    title: 'The Partner & Dual-Career Unit',
    census: 'Dual-income partners & co-founders · Highest discretionary spend & time scarcity',
    archetype: 'The Co-Conspirators',
    archetypeSub: 'Two ambitious calendars. One effortless life.',
    pill: 'Loft + Studio · 2 members',
    photo: './assets/family-dink.jpg',
    desc: 'Two demanding careers sharing a home, travel calendar, finances, and studio life. Keeps Tab’s signature taste and cultural polish—managing weekend getaways, renovations, vet care, shared monthly bills, and hard-to-get tables in one breath.',
    problems: [
      { who: 'Shared Travel', text: 'Coordinating flight upgrades, boutique stays, pet boarding for the dog, and Friday dinner tables together.' },
      { who: 'Home & Studio Ops', text: 'Collecting three contractor quotes, tracking freight deliveries, and handling insurance renewals.' },
      { who: 'Shared Finances', text: 'Splitting recurring bills, disputing overcharges, and keeping track of shared expenses without spreadsheets.' }
    ],
    msgUser: 'Can you keep tabs on Hudson this weekend, Barnaby’s boarding, and two quotes to repaint the loft?',
    msgTab: 'Locked—Troutbeck suite held, Barnaby booked at Wag Club, and two licensed painters confirmed for Tuesday morning.'
  },
  {
    id: 'chosen',
    tab: 'Chosen House',
    title: 'The Chosen Family & Creative House',
    census: 'Rising non-biological support circles, creative studios & shared homes across major cities',
    archetype: 'The House Producers',
    archetypeSub: 'Four collaborators. One courtyard. Zero spreadsheet drama.',
    pill: 'Shared House · 4 members',
    photo: './assets/family-chosen.jpg',
    desc: 'Family isn’t only biological. Close-knit friends, creative collaborators, and roommates share homes, dinners, studio retreats, and recurring bills. Tab acts as the neutral producer handling splits, hosting, and group trips effortlessly.',
    problems: [
      { who: 'Shared Bills', text: 'Auto-splitting utilities, fiber Wi-Fi, and bulk house runs without anyone playing bill collector.' },
      { who: 'Sunday Hosting', text: 'Sourcing fresh pasta, chilled wine, ice, and dietary swaps for eight guests in twenty minutes flat.' },
      { who: 'Group Trips', text: 'Finding one Upstate house that fits six people plus a dog and syncing everyone’s train times.' }
    ],
    msgUser: 'Eight for pasta at 7—keep a tab on Eataly groceries, 3 chilled pet-nats, and the 4-way split?',
    msgTab: 'Done—Eataly arriving 5:15, Parcelle wine at 5:30, and $41.50 split sent cleanly to the house thread.'
  },
  {
    id: 'blended',
    tab: 'Long-Distance',
    title: 'The Long-Distance Circle',
    census: '40M+ Americans coordinate travel, property & care across separate homes and time zones',
    archetype: 'The Long-Distance Anchor',
    archetypeSub: 'Two zip codes. Still showing up on time.',
    pill: 'NYC ↔ Florida · 2 homes',
    photo: './assets/family-blended.jpg',
    desc: 'You don’t need to share a roof to be a Tab Family. Siblings, remote partners, or adult children managing aging parents and second homes across states use Tab to close the distance without forty frantic texts.',
    problems: [
      { who: 'Flight & Airport Ops', text: 'Tracking Dad’s delayed flight live, updating the driver automatically, and texting him his gate and plate.' },
      { who: 'Remote Property Care', text: 'Booking a vetted plumber in Miami from an office in Manhattan with photo proof and approval-gated checkout.' },
      { who: 'Shared Holidays', text: 'Coordinating six siblings’ flights, dietary notes, and one unified itinerary across time zones.' }
    ],
    msgUser: 'Keep tabs on Dad’s delayed flight from Tampa, shift his pickup, and text him his gate?',
    msgTab: 'Updated—driver moved to 6:20 PM at Terminal 4, and I texted your dad the plate number and pickup gate.'
  },
  {
    id: 'multigen',
    tab: 'Multigenerational',
    title: 'The Multigenerational Care Circle',
    census: 'Multigenerational homes have quadrupled since the 1970s (U.S. Census / Pew)',
    archetype: 'The Sunday Anchor',
    archetypeSub: 'Three generations. One calm operating system.',
    pill: '3 generations · 5 members',
    photo: './assets/family-multigen.jpg',
    desc: 'An 80-year-old grandmother, working adults, and younger relatives sharing one Tab Family plan. Zero tech learning curve—older members never download an app while Tab coordinates prescriptions, specialists, rides, and Sunday dinner.',
    problems: [
      { who: 'Elder Care', text: 'Monthly CVS prescription refills, cardiologist calls, and reliable door-to-door rides without wrestling apps.' },
      { who: 'Care Coordination', text: 'Keeping medical notes, insurance calls, and appointment changes synced across working relatives.' },
      { who: 'Shared Gatherings', text: 'Organizing travel, groceries, and recurring household schedules across three generations.' }
    ],
    msgUser: 'Can you keep a tab on Nana’s Tuesday refill, move Dr. Patel to Thursday, and book her ride?',
    msgTab: 'Handled—CVS refill set for 10 AM delivery, Dr. Patel moved to Thu 11:30, and black car confirmed with driver text.'
  },
  {
    id: 'founder-kids',
    tab: 'Founder Household',
    title: 'The Founder Household (Work + Kids)',
    census: '38% of U.S. households include children · Average spend $8,800–$9,780/mo (BLS)',
    archetype: 'The Pitch-Deck Parent',
    archetypeSub: 'Series A at 2 PM. Cleats on the field at 4 PM.',
    pill: 'Malibu / Brooklyn · 4 members',
    photo: './assets/family-founder.jpg',
    desc: 'One vivid slice of the Tab Family spectrum—not the whole definition. Founders and executives raising kids face the sharpest 4 PM collision between board decks, couriers, school portals, and showing up for their partner.',
    problems: [
      { who: 'Work + Admin', text: 'Formatting an investor appendix, checking vendor invoices, and clearing pediatric forms before 3 PM.' },
      { who: '4 PM Logistics', text: 'Stuck in traffic—couriering forgotten soccer cleats to the field and sending anniversary peonies home.' },
      { who: 'Schedule Sync', text: 'Rotating sports schedules, party RSVPs, backup sitters, and weekend travel in one shared thread.' }
    ],
    msgUser: 'Can you keep tabs on the Q4 deck at 3, Leo’s cleats for 4:30 practice, and peonies for Maya?',
    msgTab: 'On it—formatting the appendix, sending a courier for the cleats, and locking peonies from Bloomist for 5 PM.'
  }
];

const ADS = [
  {
    id: 'solo-exec',
    tab: '01 / Family of One',
    kicker: 'Family of One · Solo Executive',
    title: 'The 7:15 AM Deal-Day Reset',
    video: './assets/videos/01-family-of-one-preview.mp4',
    poster: './assets/videos/01-family-of-one-poster.jpg',
    spec: 'Founder Studio 1:1 costume · manhattan-boarding-unfold · Apple Wallet Dual-Pass · Cirkular subHaptic · True-4K rendered',
    whyWorks: 'Opens the reel with a Family of One—a solo executive in Tribeca—proving immediately that Tab Family is an expansive operating unit for any life or institution, never narrowed to kids or domestic chores.',
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Founder Studio hero reveal', desc: '1:1 fitted matte-black architectural glasses & cashmere turtleneck on the Tab canvas.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The 7:15 AM handoff', desc: '“Can you keep tabs on my Tokyo brief, move Carbone to 8:30, and hold the 6 PM flight?”' },
      { t: 4.3, range: '0:04 – 0:05', name: 'Thinking spin-bounce', desc: 'Sparkle catchlights, 3D puff bulb, and orbiting flight & dining tokens.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Tribeca executive workbench', desc: 'Live Manhattan footage, Tokyo brief synthesis, JFK→MIA route draw, and Carbone shift.' },
      { t: 7.5, range: '0:07 – 0:09', name: '3D JetBlue Mint boarding unfold', desc: '30 fps 6 PM clouds above the wing + hinged boarding pass & Carbone card.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Apple Wallet Dual-Pass stack', desc: 'JetBlue Mint Seat 2A + Carbone 8:30 PM + Tokyo Brief Confirmed ✓ with Marcus Cole portrait.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', desc: '“Brief sent. Flight held. Table moved.” rolling into the studio wink lockup.' }
    ]
  },
  {
    id: 'chosen',
    tab: '02 / Sunday for Eight',
    kicker: 'Chosen Family House',
    title: 'Sunday Courtyard for Eight',
    video: './assets/videos/02-sunday-for-eight-preview.mp4',
    poster: './assets/videos/02-sunday-for-eight-poster.jpg',
    spec: 'Sunday Chef 1:1 costume · courtyard-linen-unfold · Apple Pay 4-Way Split · Cirkular organicGel · True-4K rendered',
    whyWorks: 'Preserves Tab’s downtown creative taste while proving Tab Family naturally extends to friends, roommates, and chosen circles sharing a home—ending on an instant Apple Pay 4-way split.',
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Sunday Chef hero reveal', desc: '1:1 fitted pleated French toque & red-and-white gingham neckerchief on Tab.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The hosting text', desc: '“Eight for pasta at 7—keep a tab on Eataly groceries, 3 chilled pet-nats, and the 4-way split?”' },
      { t: 4.3, range: '0:04 – 0:05', name: 'Thinking spin-bounce', desc: 'Sparkling gaze with floating pasta bowl, grocery bag, and chilled bottle charms.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Mercer House hosting desk', desc: 'Live pasta clip, Kai’s dairy-free burrata lock, Parcelle cold-pack route, and pit-crew handoff.' },
      { t: 7.6, range: '0:07 – 0:09', name: '3D Courtyard linen menu unfold', desc: '30 fps sunlit friends toasting wine + textured Sunday Menu unfolding in 3D.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Apple Pay 4-Way House Split', desc: '$166.00 → $41.50 each settled across 4 real housemate portraits.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', desc: '“Dinner for eight. Zero group-chat chaos.” rolling into the studio wink lockup.' }
    ]
  },
  {
    id: 'grandma',
    tab: '03 / Nana’s Tuesday',
    kicker: 'Multigenerational Care Circle',
    title: 'Nana’s Tuesday Refill & Ride',
    video: './assets/videos/03-nanas-tuesday-preview.mp4',
    poster: './assets/videos/03-nanas-tuesday-poster.jpg',
    spec: 'Nana Cozy Knit 1:1 costume · care-triptych-glide · Shared Apple Calendar · Cirkular bioluminescent · True-4K rendered',
    whyWorks: 'Over 53 million Americans coordinate eldercare logistics every week. Nana never touches an app—and every caregiver immediately sees why multi-generation care earns a recurring seat on Tab Family.',
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Nana Cozy Knit hero reveal', desc: '1:1 fitted gold wire-rim round spectacles, cable-knit cardigan & lavender silk scarf.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The caregiver text', desc: '“Can you keep a tab on Nana’s Tuesday meds, move Dr. Patel to Thu, and book her ride?”' },
      { t: 4.3, range: '0:04 – 0:05', name: 'Thinking spin-bounce', desc: 'Sparkle catchlights with orbiting pharmacy, cardiology, and sedan charms.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Family care board', desc: 'CVS $0 copay refill, Dr. Patel Tue→Thu shift, and Driver Marcus route dispatch.' },
      { t: 7.6, range: '0:07 – 0:09', name: '3D Care Triptych glide', desc: '30 fps sunlit living window paired with extruded large-print care & driver cards.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Shared Apple Calendar sync', desc: 'Synced across Elena, Sarah & David with real portraits and Confirmed ✓ badges.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', desc: '“Her meds on time. Her ride waiting. All set.” rolling into the wink lockup.' }
    ]
  },
  {
    id: 'malibu',
    tab: '04 / Malibu 4 PM',
    kicker: 'Founder Household',
    title: 'The Malibu 4 PM Squeeze',
    video: './assets/videos/04-malibu-4pm-preview.mp4',
    poster: './assets/videos/04-malibu-4pm-poster.jpg',
    spec: 'Soccer Field 1:1 costume · coastal-courier-portal · Native iMessage Tapback · Cirkular organicGel · True-4K rendered',
    whyWorks: 'Closes the four-film reel by bridging executive work and home life—ending on the one joyful human iMessage Tapback in the series so all four destinations stay completely distinct.',
    beats: [
      { t: 0.5, range: '0:00 – 0:01', name: 'Active Field hero reveal', desc: '1:1 fitted terrycloth sweatband & striped knit collar on the Tab canvas.' },
      { t: 1.9, range: '0:01 – 0:04', name: 'The 4 PM collision', desc: '“Can you keep tabs on the Q4 deck at 3, Leo’s cleats for 4:30, and peonies for Maya?”' },
      { t: 4.3, range: '0:04 – 0:05', name: 'Thinking spin-bounce', desc: 'Sparkle catchlights with custom 3D Keynote deck, cleat, and peony charms.' },
      { t: 5.5, range: '0:05 – 0:07', name: 'Malibu 4 PM workbench', desc: 'Keynote 14/14 export, Home→Field 2 courier route, Bloomist $148 peonies, and pit-crew toss.' },
      { t: 7.6, range: '0:07 – 0:09', name: 'Golden-hour coastal portal', desc: '30 fps Pacific sunset + hinged Malibu 4 PM Confirmation Pass with foil sheen.' },
      { t: 9.8, range: '0:09 – 0:11', name: 'Maya iMessage + ❤️ Tapback', desc: 'Maya’s candid portrait, Thursday Family Wrap card, springing ❤️ Tapback & ^ ^ smiles.' },
      { t: 11.9, range: '0:11 – 0:15', name: 'Payoff → It’s handled.', desc: '“Board deck sent. Cleats on the field.” rolling into the studio wink lockup.' }
    ]
  }
];

// ---- Family Units ----
let activeFamilyId = FAMILIES[0].id;

function renderFamilies() {
  const tabsEl = document.getElementById('family-tabs');
  const showcaseEl = document.getElementById('family-showcase');
  if (!tabsEl || !showcaseEl) return;

  const fam = FAMILIES.find((f) => f.id === activeFamilyId) || FAMILIES[0];

  tabsEl.innerHTML = FAMILIES.map((f) => `
    <button type="button" aria-pressed="${f.id === fam.id}" data-family="${f.id}">${f.tab}</button>
  `).join('');

  showcaseEl.innerHTML = `
    <figure class="family-figure">
      <img src="${fam.photo}" alt="${fam.title}">
      <figcaption>
        <span><strong>${fam.archetype}</strong> — ${fam.archetypeSub}</span>
        <span>${fam.pill}</span>
      </figcaption>
    </figure>
    <div>
      <h3>${fam.title}</h3>
      <p class="family-meta-line">${fam.census}</p>
      <p style="margin-top:0.9rem">${fam.desc}</p>
      <dl class="evidence-notes">
        ${fam.problems.map((p) => `
          <div><dt>${p.who}</dt><dd>${p.text}</dd></div>
        `).join('')}
      </dl>
      <div class="family-thread">
        <div class="imsg-blue">${fam.msgUser}</div>
        <div class="imsg-gray">${fam.msgTab}</div>
      </div>
    </div>
  `;

  tabsEl.querySelectorAll('[data-family]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFamilyId = btn.dataset.family;
      renderFamilies();
    });
  });
}

// ---- Real tab-ad-kit Video Screening Room ----
let activeAdId = ADS[0].id;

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
  if (!video) return;

  const ad = ADS.find((a) => a.id === activeAdId) || ADS[0];
  const t = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 15.0;

  if (timeEl) timeEl.textContent = `${t.toFixed(1)}s / ${dur.toFixed(1)}s`;
  if (playBtn) playBtn.textContent = video.paused ? 'Play 15s film' : 'Pause';

  const beatIdx = getBeatIndexForVideo(t, ad.beats);
  document.querySelectorAll('#beat-list button').forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === beatIdx && (t > 0.05 || !video.paused)));
  });
}

function renderAdScreeningRoom(autoPlay = false) {
  const tabsEl = document.getElementById('ad-tabs');
  const video = document.getElementById('ad-video');
  const notesEl = document.getElementById('director-notes');
  if (!tabsEl || !video || !notesEl) return;

  const ad = ADS.find((a) => a.id === activeAdId) || ADS[0];

  tabsEl.innerHTML = ADS.map((a) => `
    <button type="button" aria-pressed="${a.id === ad.id}" data-ad-pick="${a.id}">${a.tab}</button>
  `).join('');

  video.pause();
  video.poster = ad.poster;
  video.src = ad.video;
  video.load();
  if (autoPlay) {
    video.play().catch(() => {});
  }

  notesEl.innerHTML = `
    <p class="chapter">${ad.kicker}</p>
    <h3>${ad.title}</h3>
    <p class="director-sub">${ad.spec}</p>
    <p class="director-why">${ad.whyWorks}</p>
    <div class="beat-list" id="beat-list">
      ${ad.beats.map((b, i) => `
        <button type="button" data-jump-time="${b.t}" data-beat-idx="${i}" aria-pressed="false">
          <time>${b.range}</time>
          <div><strong>${b.name}</strong><span>${b.desc}</span></div>
        </button>
      `).join('')}
    </div>
  `;

  tabsEl.querySelectorAll('[data-ad-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAdId = btn.dataset.adPick;
      renderAdScreeningRoom(true);
    });
  });

  notesEl.querySelectorAll('[data-jump-time]').forEach((row) => {
    row.addEventListener('click', () => {
      const targetTime = parseFloat(row.dataset.jumpTime);
      if (Number.isFinite(targetTime)) {
        video.currentTime = targetTime;
        video.play().catch(() => {});
        syncVideoUi();
      }
    });
  });

  syncVideoUi();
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

// ---- Interactive CFO Unit Economics & Seat Modeler ----
const ECON_PRESETS = [
  { id: 'one', label: 'Family of One (1)', full: 1, light: 0, ops: false },
  { id: 'partners', label: 'Partners (2)', full: 2, light: 0, ops: false },
  { id: 'household', label: 'Founder Home (3)', full: 2, light: 1, ops: false },
  { id: 'multigen', label: 'Multigen (5)', full: 3, light: 2, ops: false },
  { id: 'chosen', label: 'Chosen House (4)', full: 4, light: 0, ops: false },
  { id: 'studio', label: 'Studio Office (6+)', full: 6, light: 0, ops: true }
];

const econState = { full: 2, light: 0, ops: false };

function renderEconModeler() {
  const presetsEl = document.getElementById('econ-presets');
  const ledgerEl = document.getElementById('econ-ledger');
  const fullEl = document.getElementById('full-count');
  const lightEl = document.getElementById('light-count');
  const opsBtn = document.getElementById('ops-toggle');
  if (!ledgerEl) return;

  const { full, light, ops } = econState;
  const totalSeats = full + light;
  const extraFull = Math.max(0, full - 1);

  const baseRev = 200;
  const extraFullRev = extraFull * 85;
  const lightRev = light * 35;
  const opsRev = ops ? 100 : 0;
  const totalRev = baseRev + extraFullRev + lightRev + opsRev;
  const perMember = totalRev / totalSeats;

  const llmCogs = 31.0 + extraFull * 21.0 + light * 8.0 + (ops ? 14.0 : 0);
  const browserCogs = 9.0 + extraFull * 5.5 + light * 1.5 + (ops ? 8.0 : 0);
  const voiceCogs = 7.5 + extraFull * 5.0 + light * 3.5 + (ops ? 2.5 : 0);
  const monitorCogs = 4.5 + extraFull * 2.5 + light * 1.0 + (ops ? 3.5 : 0);
  const directInfra = llmCogs + browserCogs + voiceCogs + monitorCogs;
  const stripeCogs = totalRev * 0.029 + 0.3;
  const totalCogs = directInfra + stripeCogs;
  const grossProfit = totalRev - totalCogs;
  const grossMargin = (grossProfit / totalRev) * 100;

  const estMonths = totalSeats === 1 ? 14 : Math.min(30, 18 + totalSeats * 2.5);
  const estLtvProfit = grossProfit * estMonths;
  const pctVsEa = Math.max(1, Math.round((1 - totalRev / 3200) * 100));

  if (fullEl) fullEl.textContent = String(full);
  if (lightEl) lightEl.textContent = String(light);
  if (opsBtn) {
    opsBtn.setAttribute('aria-pressed', String(ops));
    opsBtn.textContent = ops ? '+$100 Ops Pool active' : 'Standard Express Pool';
  }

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

  ledgerEl.innerHTML = `
    <div class="ledger-top">
      <div>
        <span class="ledger-kicker">Monthly bill · ${totalSeats} ${totalSeats === 1 ? 'member' : 'members'}</span>
        <strong class="ledger-big">${fmt(totalRev)}<small>/mo</small></strong>
        <span class="ledger-sub">${fmt(perMember)}/member effective · ${pctVsEa}% less than a $3,200/mo human EA</span>
      </div>
      <div class="ledger-margin-col">
        <span class="ledger-kicker">Gross margin</span>
        <strong class="ledger-big">${grossMargin.toFixed(1)}%</strong>
        <span class="ledger-sub">${fmt(grossProfit)}/mo gross profit</span>
      </div>
    </div>

    <div class="ledger-section">
      <p class="ledger-label">Revenue build</p>
      <dl class="ledger-rows">
        <div><dt>Tab Family Base (1st primary seat)</dt><dd>${fmtDec(baseRev)}</dd></div>
        ${extraFull > 0 ? `<div><dt>${extraFull} additional full ${extraFull === 1 ? 'seat' : 'seats'} × $85</dt><dd>${fmtDec(extraFullRev)}</dd></div>` : ''}
        ${light > 0 ? `<div><dt>${light} care / light ${light === 1 ? 'seat' : 'seats'} × $35</dt><dd>${fmtDec(lightRev)}</dd></div>` : ''}
        ${ops ? `<div><dt>Dedicated High-Volume Ops Pool</dt><dd>${fmtDec(opsRev)}</dd></div>` : ''}
      </dl>
    </div>

    <div class="ledger-section">
      <p class="ledger-label">Bottom-up monthly COGS</p>
      <dl class="ledger-rows">
        <div><dt>Routed LLM reasoning (net of 75–90% prompt cache)</dt><dd>${fmtDec(llmCogs)}</dd></div>
        <div><dt>Dedicated cloud browser &amp; sandbox runtime</dt><dd>${fmtDec(browserCogs)}</dd></div>
        <div><dt>Voice calling &amp; hold-time telephony (~$0.06/min)</dt><dd>${fmtDec(voiceCogs)}</dd></div>
        <div><dt>Continuous background monitors &amp; vault infra</dt><dd>${fmtDec(monitorCogs)}</dd></div>
        <div><dt>Stripe payment processing (2.9% + $0.30)</dt><dd>${fmtDec(stripeCogs)}</dd></div>
        <div class="ledger-total"><dt>Total landed COGS</dt><dd>${fmtDec(totalCogs)}</dd></div>
      </dl>
    </div>

    <div class="ledger-foot">
      <div><span>Est. gross profit / mo</span><strong>${fmtDec(grossProfit)}</strong></div>
      <div><span>Annualized unit ARR</span><strong>${fmt(totalRev * 12)}</strong></div>
      <div><span>Projected gross LTV (${Math.round(estMonths)} mo)</span><strong>${fmt(estLtvProfit)}</strong></div>
    </div>
  `;
}

function initEconControls() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => { fn(); renderEconModeler(); });
  };
  bind('full-dec', () => { econState.full = Math.max(1, econState.full - 1); });
  bind('full-inc', () => { econState.full = Math.min(10, econState.full + 1); });
  bind('light-dec', () => { econState.light = Math.max(0, econState.light - 1); });
  bind('light-inc', () => { econState.light = Math.min(6, econState.light + 1); });
  bind('ops-toggle', () => { econState.ops = !econState.ops; });
  renderEconModeler();
}

// ---- Living Expressive Tab Family Icons (Gaze Tracking, Natural Blinking, Idle Float & Touch Delight) ----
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

function initLivingTabs() {
  const buttons = [...document.querySelectorAll('[data-living-tab]')];
  if (!buttons.length) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.38, active: false, lastMove: 0 };
  let attentionTarget = null; // { x, y, until, sourceBtn }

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
    } else if (e.key.length === 1) {
      // Typing / keypad activity shifts subtle curious gaze across the row
      const code = e.key.toLowerCase().charCodeAt(0);
      const frac = Math.max(0.15, Math.min(0.85, ((code - 97) / 25)));
      pointer.x = window.innerWidth * (Number.isFinite(frac) ? frac : 0.5);
      pointer.y = window.innerHeight * 0.62;
      pointer.active = true;
      pointer.lastMove = performance.now();
    }
  });

  const smoothstep = (x, a, b) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  // Share extracted eye sprites per character key so 18 instances reuse 9 textures cleanly
  const spriteCache = new Map();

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

      // Interpolate clean white marshmallow face patch from perimeter ring (staying strictly inside glasses rims)
      const clean = document.createElement('canvas');
      clean.width = clean.height = box;
      const cctx = clean.getContext('2d');
      const cpix = cctx.createImageData(box, box);

      // Sample bright face-color ring just outside the black eye pupil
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

      // Soft circular mask for moving eye sprite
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

  const instances = buttons.map((btn, idx) => {
    const key = btn.dataset.livingTab;
    const img = btn.querySelector('img');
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
      phase: idx * 1.17 + Math.random() * 2.0,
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

    const triggerDelight = () => {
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
    };

    btn.addEventListener('click', triggerDelight);
    return inst;
  });

  function frame(now) {
    const t = now * 0.001;
    const vh = window.innerHeight;

    for (const inst of instances) {
      const rect = inst.btn.getBoundingClientRect();
      // Skip off-screen instances to stay silky 60fps
      if (rect.bottom < -120 || rect.top > vh + 120) continue;

      if (!inst.pack && inst.img.complete && inst.img.naturalWidth) {
        inst.pack = buildSprites(inst.key, inst.img);
      }
      const pack = inst.pack;
      if (!pack) continue;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Determine target gaze point: neighbor tap attention -> active pointer -> gentle organic glance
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

      // Silky fluid gaze damping
      inst.gx += (tx - inst.gx) * 0.08;
      inst.gy += (ty - inst.gy) * 0.08;

      // Calm, natural staggered blinking (every 5.5–11.5s)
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

      // Fluid body physics: pillowy hover & tap buoyancy with zero jarring snap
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

      // Draw live expressive eyes onto 512x512 canvas
      const ctx = inst.ctx;
      ctx.clearRect(0, 0, 512, 512);
      for (const e of pack.entries) {
        ctx.drawImage(e.clean, e.cx - e.half, e.cy - e.half);
        const ox = inst.gx * e.eyeRad * pack.maxGaze;
        const oy = inst.gy * e.eyeRad * pack.maxGaze * 0.85;
        const ex = e.cx + ox;
        const ey = e.cy + oy;

        if (isHappy) {
          // Joyful glossy crescent eye-smile (^ ^)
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

  requestAnimationFrame(frame);
}

document.addEventListener('DOMContentLoaded', () => {
  renderFamilies();
  renderAdScreeningRoom(false);
  initAdControls();
  initEconControls();
  initLivingTabs();
});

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
    apps: 'Fly Delta · Nordstrom · Uber · Slack · Apple Wallet',
    video: './assets/videos/08-lost-luggage-preview.mp4',
    poster: './assets/videos/08-lost-luggage-poster.jpg'
  },
  {
    id: 'concert-drop-rescue',
    title: 'Concert Drop Rescue',
    trigger: 'Proactive',
    apps: 'DICE · Resy · iMessage',
    video: './assets/videos/07-concert-drop-rescue-preview.mp4',
    poster: './assets/videos/07-concert-drop-rescue-poster.jpg'
  },
  {
    id: 'fashion-emergency',
    title: 'Fashion Emergency',
    trigger: 'Reactive',
    apps: 'SSENSE · NET-A-PORTER',
    video: './assets/videos/fashion-emergency-preview.mp4',
    poster: './assets/videos/fashion-emergency-poster.jpg'
  },
  {
    id: 'ceramic-mug-restock',
    title: 'Ceramic Mug Restock',
    trigger: 'Reactive',
    apps: 'Shopify · Meta Ads · QuickBooks · Klaviyo',
    video: './assets/videos/12-ceramic-mug-restock-preview.mp4',
    poster: './assets/videos/12-ceramic-mug-restock-poster.jpg'
  },
  {
    id: 'studio-brand-handoff',
    title: 'Studio Brand Handoff',
    trigger: 'Reactive',
    apps: 'Figma · Stripe · Resy · Slack',
    video: './assets/videos/studio-brand-handoff-preview.mp4',
    poster: './assets/videos/studio-brand-handoff-poster.jpg'
  },
  {
    id: 'hudson-co-conspirators',
    title: 'The Anniversary Weekend',
    trigger: 'Proactive',
    apps: 'Airbnb · Shared Calendar · Rover · Resy',
    video: './assets/videos/hudson-co-conspirators-preview.mp4?v=20261207c',
    poster: './assets/videos/hudson-co-conspirators-poster.jpg?v=20261207c'
  },
  {
    id: 'sunday-vinyl-pasta-night',
    title: 'Sunday Vinyl & Pasta Night',
    trigger: 'Reactive',
    apps: 'Spotify · Instacart · Uber Eats · Messages',
    video: './assets/videos/sunday-vinyl-pasta-night-preview.mp4',
    poster: './assets/videos/sunday-vinyl-pasta-night-poster.jpg'
  },
  {
    id: 'house-that-runs-itself',
    title: 'The House That Runs Itself',
    trigger: 'Shared',
    apps: 'Xfinity · Instacart · Con Edison · Splitwise · Messages',
    video: './assets/videos/house-that-runs-itself-preview.mp4?v=20261207c',
    poster: './assets/videos/house-that-runs-itself-poster.jpg?v=20261207c'
  },
  {
    id: 'kyoto-trip-plan',
    title: 'Kyoto Trip Plan',
    trigger: 'Reactive',
    apps: 'Airbnb · Shinkansen · Maps',
    video: './assets/videos/kyoto-trip-plan-preview.mp4',
    poster: './assets/videos/kyoto-trip-plan-poster.jpg'
  },
  {
    id: 'cross-country-birthday-box',
    title: 'Cross-Country Birthday Box',
    trigger: 'Reactive',
    apps: 'Goldbelly · FedEx · Apple Calendar · Messages',
    video: './assets/videos/cross-country-birthday-box-preview.mp4',
    poster: './assets/videos/cross-country-birthday-box-poster.jpg'
  },
  {
    id: 'lagos-birthday-across-borders',
    title: 'A Birthday Across Borders',
    trigger: 'Proactive',
    apps: 'Interflora Lagos · Glovo Bakery · Wise · WhatsApp Video',
    video: './assets/videos/lagos-birthday-across-borders-preview.mp4?v=20261207c',
    poster: './assets/videos/lagos-birthday-across-borders-poster.jpg?v=20261207c'
  },
  {
    id: 'big-sur-coast-roadtrip',
    title: 'Big Sur Coast Road Trip',
    trigger: 'Reactive',
    apps: 'Airbnb · Turo · Resy · Apple Maps',
    video: './assets/videos/big-sur-coast-roadtrip-preview.mp4',
    poster: './assets/videos/big-sur-coast-roadtrip-poster.jpg'
  },
  {
    id: 'nana-thursday-phone-care',
    title: 'Nana’s Thursday',
    trigger: 'Voice call',
    apps: 'Phone Call · Zocdoc · CVS Pharmacy · Uber Reserve · Family Calendar',
    video: './assets/videos/nana-thursday-phone-care-preview.mp4?v=20261207c',
    poster: './assets/videos/nana-thursday-phone-care-poster.jpg?v=20261207c'
  },
  {
    id: 'family-plan-rate-audit',
    title: 'Family Plan Rate Audit',
    trigger: 'Reactive',
    apps: 'T-Mobile · GEICO · Chase · Wealthfront',
    video: './assets/videos/family-plan-rate-audit-preview.mp4',
    poster: './assets/videos/family-plan-rate-audit-poster.jpg'
  },
  {
    id: 'three-gen-sunday-brunch',
    title: 'Three-Gen Sunday Brunch',
    trigger: 'Reactive',
    apps: 'OpenTable · Whole Foods Market · Uber XL · Apple Calendar',
    video: './assets/videos/three-gen-sunday-brunch-preview.mp4',
    poster: './assets/videos/three-gen-sunday-brunch-poster.jpg'
  },
  {
    id: 'snow-day-collision',
    title: 'The Snow Day Collision',
    trigger: 'Proactive',
    apps: 'Brightwheel · Care.com · Zoom · DoorDash · iMessage',
    video: './assets/videos/snow-day-collision-preview.mp4?v=20261207c',
    poster: './assets/videos/snow-day-collision-poster.jpg?v=20261207c'
  },
  {
    id: 'maya-new-hire',
    title: 'Maya New Hire',
    trigger: 'Reactive',
    apps: 'DocuSign · Rippling · GitHub · Slack',
    video: './assets/videos/10-maya-new-hire-preview.mp4',
    poster: './assets/videos/10-maya-new-hire-poster.jpg'
  },
  {
    id: 'soho-popup-drop-rescue',
    title: 'SoHo Pop-Up Drop Rescue',
    trigger: 'Proactive',
    apps: 'Shopify · Faire · FedEx · Slack',
    video: './assets/videos/soho-popup-drop-rescue-preview.mp4',
    poster: './assets/videos/soho-popup-drop-rescue-poster.jpg'
  }
];

const FAMILIES = [
  {
    id: 'solo-exec',
    tab: 'Family of One',
    title: 'Family of One',
    meta: 'Independence · 30% of U.S. households',
    desc: 'Independence starts here. Living alone is the natural starting point for Tab Family—one person still balances executive travel, recurring finances, culture, and spontaneous nights out, and Tab carries the operational weight without slowing you down.',
    archetypes: [
      {
        id: 'exec-solo',
        name: 'The Executive',
        proposition: 'Independence',
        propositionLine: 'Tab protects your autonomy so solo life stays effortless even when travel or logistics go sideways.',
        tabKey: 'ad-lost-luggage',
        tabImg: './assets/cast/ad-lost-luggage.png',
        summary: 'High-stakes client travel where a missed connection or lost bag cannot derail a morning keynote.',
        coordinates: 'Delayed luggage claims, tailored wardrobe sourcing, local couriers, backstage producer updates, and hotel prep.',
        msgUser: 'Wait, seriously? Yes—file the bag claim and rush a blazer and shoes over!',
        msgTab: 'Locked—Delta courier + $250 credit filed, Nordstrom 40R blazer & derbies dispatched via Uber Courier, Fairmont steamer armed.',
        adId: 'lost-luggage'
      }
    ]
  },
  {
    id: 'partners',
    tab: 'Partners',
    title: 'Partners',
    meta: 'Intimacy · 2 members · Shared home & calendar',
    desc: 'Intimacy needs protected time. Two demanding lives share a home, a calendar, and the plans between them—each partner keeps their own private Tab while coordinating getaways, pets, dinners, and milestones together.',
    archetypes: [
      {
        id: 'co-conspirators',
        name: 'The Co-Conspirators',
        proposition: 'Intimacy',
        propositionLine: 'Tab protects the time two people have for each other.',
        proactive: true,
        tabKey: 'ad-hudson-weekend',
        tabImg: './assets/cast/ad-hudson-weekend.png?v=20261207c',
        summary: 'Two busy lives. One weekend together—Tab spots an open Friday afternoon across both calendars and locks the saved getaway.',
        coordinates: 'Saved Catskills Cedar A-Frame on Airbnb, Shared Calendar block + work alerts muted, Rover house-sitting with Chloe R. for Mochi, and Le Barn Bistro corner table on Resy.',
        msgTab: 'You both have Friday afternoon free. Should I finally book that cabin you’ve been saving?',
        msgUser: 'Yes! Grab it before Friday fills up.',
        adId: 'hudson-co-conspirators'
      }
    ]
  },
  {
    id: 'chosen',
    tab: 'Chosen Family',
    title: 'Chosen Family',
    meta: 'Collective responsibility · 4 members · Shared house',
    desc: 'Collective responsibility without an unpaid house manager. Friends and housemates share a roof, utilities, and supplies—each roommate messages Tab directly while the whole house stays synced.',
    archetypes: [
      {
        id: 'house-producers',
        name: 'The House Producers',
        proposition: 'Collective responsibility',
        propositionLine: 'Tab distributes responsibility without burdening one person.',
        tabKey: 'ad-house-bills',
        tabImg: './assets/cast/ad-house-bills.png?v=20261207c',
        summary: 'Four roommates. Nobody’s the house manager—Kai, Alex, and Jordan each ping Tab and the whole house runs itself.',
        coordinates: 'Xfinity fiber reboot (980 Mbps + $25 outage credit), Instacart house supplies via Apple Pay, Con Edison AutoPay ($148.40), 4-way Splitwise settle ($49 each), and Oak St. House group thread.',
        msgUser: 'Kai says Wi-Fi died, Alex asked about Con Ed, and Jordan needs paper towels and dish soap.',
        msgTab: 'Got the whole house covered—Wi-Fi live (+$25 credit), Con Ed paid, Instacart en route, $49 each settled on Splitwise.',
        adId: 'house-that-runs-itself'
      }
    ]
  },
  {
    id: 'blended',
    tab: 'Long-Distance',
    title: 'Long-Distance Circle',
    meta: 'Connection · 2+ homes · Across time zones & borders',
    desc: 'Connection shouldn’t depend on a shared zip code. Siblings, parents, and loved ones stay present across borders and time zones—coordinating real local services and calls wherever family lives.',
    archetypes: [
      {
        id: 'long-distance-connector',
        name: 'The Long-Distance Connector',
        proposition: 'Connection',
        propositionLine: 'Tab helps people show up for each other despite geographical distance.',
        proactive: true,
        tabKey: 'ad-lagos-birthday',
        tabImg: './assets/cast/ad-lagos-birthday.png?v=20261207c',
        summary: 'Miles apart. Still together—Tab catches Mum’s birthday in Lagos and coordinates local flowers, cake, Naira transfer, and the family call.',
        coordinates: 'Interflora Lagos bouquet along a live Victoria Island courier route, Glovo Bakery Red Velvet cake + gift note, Wise GBP → NGN transfer, and noon WhatsApp video call with Mum & sister Tola.',
        msgTab: 'It’s already Mum’s birthday in Lagos. Your sister’s available at noon. Want me to organize something?',
        msgUser: 'Yes please! Flowers, cake, and call Tola.',
        adId: 'lagos-birthday-across-borders'
      }
    ]
  },
  {
    id: 'multigen',
    tab: 'Multigenerational',
    title: 'Multigenerational Circle',
    meta: 'Care · 3 generations · Zero-app coordination',
    desc: 'Care across generations without forcing everyone onto the same apps. Older relatives speak to Tab through a simple phone call while authorized family members receive structured updates automatically.',
    archetypes: [
      {
        id: 'care-coordinator',
        name: 'The Family Care Coordinator',
        proposition: 'Care',
        propositionLine: 'Tab accommodates different generations without requiring everyone to use technology in the same way.',
        proactive: true,
        tabKey: 'ad-nana-care',
        tabImg: './assets/cast/ad-nana-care.png?v=20261207c',
        summary: 'Her independence. Everyone’s peace of mind—Nana calls Tab directly by voice while Elena, David, and the shared family calendar stay effortlessly updated.',
        coordinates: 'Direct voice phone call with Nana Ruth, Zocdoc Dr. Priya Patel Thu 2:00 PM check-in, CVS doorstep prescription delivery, Uber Reserve Black Sedan with Marcus, and authorized family calendar sync.',
        msgTab: 'Nana just called me about her Thursday checkup. Want me to confirm Dr. Patel, refill CVS, book her Uber, and update the family?',
        msgUser: 'Yes please, keep David and me posted.',
        adId: 'nana-thursday-phone-care'
      }
    ]
  },
  {
    id: 'founder-kids',
    tab: 'Founder Household',
    title: 'Founder Household',
    meta: 'Work-life balance · Work + home + kids',
    desc: 'Work-life balance when both collide at 7 AM. Households juggling high-stakes careers, school closures, and partners in motion keep work private while household coordination adapts in real time.',
    archetypes: [
      {
        id: 'pitch-deck-parent',
        name: 'The Pitch-Deck Parent',
        proposition: 'Work-life balance',
        propositionLine: 'Tab understands where professional and personal responsibilities intersect.',
        proactive: true,
        tabKey: 'ad-snow-day',
        tabImg: './assets/cast/ad-snow-day.png?v=20261207c',
        summary: 'The world changed. Your day didn’t have to fall apart—Tab coordinates backup care, shifts the investor call, orders breakfast, and keeps both parents synced.',
        coordinates: 'Brightwheel snow-day alert, verified Care.com sitter Clara M. at 8:30 AM, Series A Investor Zoom shifted to 9:30 AM with Deck v8 loaded, DoorDash Tartine breakfast via Apple Pay, and iMessage sync with Maya.',
        msgTab: 'School’s closed. You have an investor call at 9, and Maya is already on her way to the office.',
        msgUser: 'Please cover Leo, Zoom, and Maya.',
        adId: 'snow-day-collision'
      }
    ]
  }
];

function getAdById(id) {
  return ADS.find((a) => a.id === id) || ADS[0];
}

const OUTFIT_GALLERY = [
  { key: 'founder', img: './assets/cast/tab-founder.png', classic: true, who: 'Daniel · Midtown partner', voice: '“You’re about to say yes to another 7 PM dinner you’ll hate. Want me to be the bad guy?”' },
  { key: 'chef', img: './assets/cast/tab-chef.png', classic: true, who: 'Mateo · Private chef, Brooklyn', voice: '“If you buy grocery-store basil one more time I’m locking your card. The good stuff’s on the way.”' },
  { key: 'garden', img: './assets/cast/tab-garden.png', classic: true, who: 'Claire · Landscape designer, Hudson', voice: '“The figs are sulking again and it’s hitting 31 tonight. Bring them in before they make it my problem.”' },
  { key: 'music', img: './assets/cast/tab-music.png', classic: true, who: 'Toby · Vinyl obsessive, Bushwick', voice: '“Don’t tell anyone I found this, okay? Mint Japanese pressing of Sade just popped up for thirty-eight bucks.”' },
  { key: 'nana', img: './assets/cast/tab-nana.png', classic: true, who: 'Ruth · 78, lives in Queens', voice: '“Good morning, lovely. Take your time with the tea—Marcus isn’t downstairs for another hour.”' },
  { key: 'pajama', img: './assets/cast/tab-pajama.png', classic: true, who: 'Sasha · Pediatric ER nurse', voice: '“Hey. Put the phone down. Everybody can wait till four, I’ve got the door.”' },
  { key: 'rain', img: './assets/cast/tab-rain.png', classic: true, who: 'Owen · Florist on a cargo bike', voice: '“Yeah no, you’re not biking through sideways rain with eighty peonies. I got you a van.”' },
  { key: 'soccer', img: './assets/cast/tab-soccer.png', classic: true, who: 'Leo · High school track coach', voice: '“Up. 5:40. Wet track builds character and you promised the sophomores you wouldn’t bail.”' },
  { key: 'ad-lost-luggage', img: './assets/cast/ad-lost-luggage.png', who: 'Marcus · Always on a flight', voice: '“Delta lost your bag again. Relax—you’re not doing a keynote in sweatpants on my watch.”' },
  { key: 'ad-concert-drop', img: './assets/cast/ad-concert-drop.png', who: 'Jules · Lives for live sets', voice: '“STOP EVERYTHING. Parcels secret show at Brooklyn Steel tonight. Tell me I’m grabbing two.”' },
  { key: 'ad-fashion-emergency', img: './assets/cast/ad-fashion-emergency.png', who: 'Camille · Art advisor, Tribeca', voice: '“Tragedy averted—yes, she’s wearing your dress, and no, you will not be caught dead in a twin moment.”' },
  { key: 'ad-ceramic-mug', img: './assets/cast/ad-ceramic-mug.png', who: 'Sora · Ceramicist, Greenpoint', voice: '“Your mugs vanished in twelve minutes, you weird genius. Stay muddy—I’ll handle the internet.”' },
  { key: 'ad-studio-handoff', img: './assets/cast/ad-studio-handoff.png', who: 'Elena · Brand director, SoHo', voice: '“You survived another rebrand without crying in a cab. Corner booth at Balthazar is yours at eight.”' },
  { key: 'ad-hudson-weekend', img: './assets/cast/ad-hudson-weekend.png', who: 'Sam & Ari · Five years Friday', voice: '“Cabin’s booked, dog’s covered, and my lips are sealed about dinner. Try to act normal till Friday.”' },
  { key: 'ad-sunday-vinyl', img: './assets/cast/ad-sunday-vinyl.png', who: 'Nico · Sunday dinner host', voice: '“Eight people, zero chill, three bottles of pet-nat. Tell me we’re starting with Italian disco.”' },
  { key: 'ad-house-bills', img: './assets/cast/ad-house-bills.png', who: 'Ben · Bed-Stuy brownstone', voice: '“Relax, I already shook down your roommates for electric so you don’t have to send the passive-aggressive text.”' },
  { key: 'ad-kyoto-trip', img: './assets/cast/ad-kyoto-trip.png', who: 'Mina · Group chat general', voice: '“Three years of ‘we should totally go to Japan’ and I finally made them put cards down. You’re welcome.”' },
  { key: 'ad-birthday-box', img: './assets/cast/ad-birthday-box.png', who: 'Hannah · Sister lives in Austin', voice: '“Bagels are great and all, but actually pick up the phone at nine—she misses your voice.”' },
  { key: 'ad-chicago-closeout', img: './assets/cast/ad-chicago-closeout.png', who: 'David · 40 flights a year', voice: '“I know you were gonna lose that steakhouse receipt in your blazer pocket forever. Already handled it.”' },
  { key: 'ad-big-sur', img: './assets/cast/ad-big-sur.png', who: 'Rory · Escapes every Friday', voice: '“Forget the 101. Take the coast road, drop the top past Carmel, and don’t look at Slack till Monday.”' },
  { key: 'ad-family-audit', img: './assets/cast/ad-family-audit.png', who: 'Priya · Five-line family CFO', voice: '“T-Mobile thought they could sneak another $65 past us. Cute. I already moved the savings.”' },
  { key: 'ad-sunday-brunch', img: './assets/cast/ad-sunday-brunch.png', who: 'Grace · Three generations, one table', voice: '“Highchair for Leo, sunny spot for Nana, cake nobody had to bake at midnight. Breathe—you’re good.”' },
  { key: 'ad-snow-day', img: './assets/cast/ad-snow-day.png', who: 'Rachel · Working mom, Montclair', voice: '“Snow day. Your 9 AM can deal with a toddler cameo, and yes, I already ordered the extra marshmallows.”' },
  { key: 'ad-maya-hire', img: './assets/cast/ad-maya-hire.png', who: 'Kenji · Seed-stage founder', voice: '“She signed!! Let’s actually look like a real company by Monday—laptop’s already on a truck.”' },
  { key: 'ad-coat-popup', img: './assets/cast/ad-coat-popup.png', who: 'Noemi · Independent coat label', voice: '“Milan customs is being dramatic again. Don’t panic—I already raided SoHo stock and found us a backup mill.”' },
  { key: 'ad-malibu-surf', img: './assets/cast/ad-malibu-surf.png', who: 'Kai · Dawn patrol before work', voice: '“Clean four-foot sets at Surfrider and zero wind. Tell your 9 AM you’re ‘in transit.’”' },
  { key: 'ad-camera-gear', img: './assets/cast/ad-camera-gear.png', who: 'Tomas · Shoots 35mm on weekends', voice: '“Guy buying your 35mm lens actually shoots Portra and didn’t lowball you. Miracle. Ship it before he ghosts.”' },
  { key: 'ad-lagos-birthday', img: './assets/cast/ad-lagos-birthday.png?v=20261207a', who: 'Tobi · NYC to Lagos', voice: '“It’s already Mum’s birthday in Lagos—flowers and cake are locked and your sister’s free at noon.”' }
];

// ---- 1. Chapter 02: Family Structures + Inline Person-Paired Tab Ads ----
let activeFamilyId = FAMILIES[0].id;
const activeArchetypeByFamily = {};
let familyAudioUnmuted = false;

const ICON_MUTED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
const ICON_UNMUTED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';

function syncMuteButton(btn, video) {
  if (!btn || !video) return;
  const unmuted = !video.muted;
  btn.classList.toggle('is-unmuted', unmuted);
  btn.setAttribute('aria-pressed', String(unmuted));
  btn.setAttribute('aria-label', unmuted ? 'Mute video' : 'Unmute video');
  btn.setAttribute('title', unmuted ? 'Mute' : 'Unmute');
  btn.innerHTML = unmuted ? ICON_UNMUTED : ICON_MUTED;
}

function muteOtherVideos(activeVideo) {
  document.querySelectorAll('video').forEach((v) => {
    if (v !== activeVideo && !v.muted) {
      v.muted = true;
      const otherBtn = document.querySelector(`.video-mute-btn[data-mute-for="${v.id}"]`);
      syncMuteButton(otherBtn, v);
      if (v.id === 'family-ad-video') familyAudioUnmuted = false;
    }
  });
}

function bindAlwaysPlayingVideo(video, btn, { isFamily = false, wantUnmuted = false } = {}) {
  if (!video || !btn) return;
  video.loop = true;
  video.playsInline = true;
  video.muted = !wantUnmuted;

  const ensurePlaying = () => {
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // If browser blocks unmuted autoplay, stay playing muted
        if (!video.muted) {
          video.muted = true;
          if (isFamily) familyAudioUnmuted = false;
          syncMuteButton(btn, video);
          video.play().catch(() => {});
        }
      });
    }
  };

  syncMuteButton(btn, video);
  ensurePlaying();

  btn.addEventListener('click', () => {
    const nextUnmuted = video.muted;
    if (nextUnmuted) muteOtherVideos(video);
    video.muted = !nextUnmuted;
    if (isFamily) familyAudioUnmuted = nextUnmuted;
    syncMuteButton(btn, video);
    if (video.paused) ensurePlaying();
  });

  video.addEventListener('volumechange', () => syncMuteButton(btn, video));
}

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
      ${fam.archetypes.length > 1 ? `
      <div class="archetype-selector-block">
        <span class="sub-kicker">Select a person inside ${fam.tab} to watch their Tab Ad</span>
        <div class="archetype-pills" role="tablist" aria-label="Select a person">
          ${fam.archetypes.map((a) => `
            <button type="button" class="arch-pill" aria-pressed="${a.id === arch.id}" data-arch="${a.id}">${a.name}</button>
          `).join('')}
        </div>
      </div>` : ''}
    </div>

    <div class="archetype-detail-card is-contained">
      <div class="arch-card-info">
        <div class="arch-card-head">
          <button type="button" class="arch-living-tab" data-living-tab="${arch.tabKey}" aria-label="${arch.name} Tab">
            <img src="${arch.tabImg}" alt="${arch.name} Tab">
          </button>
          <div>
            <span class="sub-kicker">${arch.proposition ? `${arch.proposition} · ` : ''}${ad.title}</span>
            <h4>${arch.name}</h4>
            <p>${arch.summary}</p>
          </div>
        </div>

        <dl class="evidence-notes arch-evidence">
          ${arch.propositionLine ? `
          <div>
            <dt>Human proposition</dt>
            <dd><strong>${arch.proposition}</strong> — ${arch.propositionLine}</dd>
          </div>` : ''}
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
          ${arch.proactive ? `
            <div class="imsg-gray">${arch.msgTab}</div>
            <div class="imsg-blue">${arch.msgUser}</div>
          ` : `
            <div class="imsg-blue">${arch.msgUser}</div>
            <div class="imsg-gray">${arch.msgTab}</div>
          `}
        </div>
      </div>

      <div class="family-ad-col">
        <div class="ad-video-frame family-video-frame">
          <video id="family-ad-video" src="${ad.video}" poster="${ad.poster}" autoplay muted loop playsinline preload="auto"></video>
        </div>
        <div class="family-ad-meta">
          <span><strong>${ad.title}</strong> · ${ad.trigger}</span>
          <button type="button" class="video-mute-btn" data-mute-for="family-ad-video" aria-pressed="false" aria-label="Unmute ${ad.title} Tab Ad" title="Unmute"></button>
        </div>
      </div>
    </div>
  `;

  const famVideo = showcaseEl.querySelector('#family-ad-video');
  const famMuteBtn = showcaseEl.querySelector('.video-mute-btn[data-mute-for="family-ad-video"]');
  bindAlwaysPlayingVideo(famVideo, famMuteBtn, { isFamily: true, wantUnmuted: familyAudioUnmuted });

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

  refreshLivingTabs();
}

// ---- 1b. Chapter 02: Identity & Personalization Outfit Visualizer ----
function renderPersonaExhibit() {
  const el = document.getElementById('persona-exhibit');
  if (!el) return;

  el.innerHTML = `
    <div class="outfit-gallery" role="list" aria-label="Tab outfits">
      ${OUTFIT_GALLERY.map((item, idx) => `
        <div class="outfit-item" role="listitem">
          <button
            type="button"
            class="outfit-tab${item.classic ? ' is-classic' : ''}"
            data-living-tab="${item.key}"
            data-outfit-idx="${idx}"
            aria-label="${item.who}"
            aria-expanded="false"
          >
            <img src="${item.img}" alt="${item.who}">
          </button>
        </div>
      `).join('')}
    </div>
    <div class="outfit-popover" id="outfit-popover" role="tooltip" aria-hidden="true">
      <span class="outfit-popover-who"></span>
      <p class="outfit-popover-voice"></p>
      <span class="outfit-popover-arrow" aria-hidden="true"></span>
    </div>
  `;

  const popover = el.querySelector('#outfit-popover');
  const whoEl = popover.querySelector('.outfit-popover-who');
  const voiceEl = popover.querySelector('.outfit-popover-voice');
  const arrowEl = popover.querySelector('.outfit-popover-arrow');
  const buttons = [...el.querySelectorAll('.outfit-tab')];
  let pinnedIdx = null;
  let activeIdx = null;

  function showFor(btn, idx) {
    const item = OUTFIT_GALLERY[idx];
    if (!item) return;
    activeIdx = idx;
    whoEl.textContent = item.who;
    voiceEl.textContent = item.voice;
    buttons.forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-expanded', String(i === idx));
    });

    popover.classList.add('is-visible');
    popover.setAttribute('aria-hidden', 'false');

    const hostRect = el.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const pad = 12;

    const btnCenterX = btnRect.left - hostRect.left + btnRect.width / 2;
    let left = btnCenterX - popRect.width / 2;
    left = Math.max(pad, Math.min(hostRect.width - popRect.width - pad, left));

    const placeBelow = (btnRect.top - hostRect.top) < (popRect.height + 18) && (btnRect.top < popRect.height + 84);
    const top = placeBelow
      ? (btnRect.bottom - hostRect.top + 10)
      : (btnRect.top - hostRect.top - popRect.height - 10);

    const arrowX = Math.max(18, Math.min(popRect.width - 18, btnCenterX - left));
    popover.classList.toggle('is-below', placeBelow);
    popover.style.left = `${left.toFixed(1)}px`;
    popover.style.top = `${top.toFixed(1)}px`;
    arrowEl.style.left = `${arrowX.toFixed(1)}px`;
  }

  function hide() {
    activeIdx = null;
    pinnedIdx = null;
    popover.classList.remove('is-visible');
    popover.setAttribute('aria-hidden', 'true');
    buttons.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-expanded', 'false');
    });
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      showFor(btn, idx);
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      if (pinnedIdx === null) hide();
      else if (pinnedIdx !== idx) showFor(buttons[pinnedIdx], pinnedIdx);
    });
    btn.addEventListener('focus', () => showFor(btn, idx));
    btn.addEventListener('blur', () => {
      if (pinnedIdx === null) hide();
    });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (pinnedIdx === idx) {
        hide();
      } else {
        pinnedIdx = idx;
        showFor(btn, idx);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (pinnedIdx !== null && !el.contains(e.target)) hide();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeIdx !== null) hide();
  });
  window.addEventListener('resize', () => {
    if (activeIdx !== null) showFor(buttons[activeIdx], activeIdx);
  }, { passive: true });

  refreshLivingTabs();
}

// ---- 2. Chapter 03: Head-to-Head Side-by-Side Comparison Player ----
function initComparisonPlayer() {
  const refVid = document.getElementById('compare-ref-video');
  const tabVid = document.getElementById('compare-tab-video');
  const refMuteBtn = document.querySelector('.video-mute-btn[data-mute-for="compare-ref-video"]');
  const tabMuteBtn = document.querySelector('.video-mute-btn[data-mute-for="compare-tab-video"]');
  const resetBtn = document.getElementById('compare-reset-btn');
  if (!refVid || !tabVid) return;

  bindAlwaysPlayingVideo(refVid, refMuteBtn, { wantUnmuted: false });
  bindAlwaysPlayingVideo(tabVid, tabMuteBtn, { wantUnmuted: false });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      refVid.currentTime = 0;
      tabVid.currentTime = 0;
      refVid.play().catch(() => {});
      tabVid.play().catch(() => {});
    });
  }
}

// ---- 3. Chapter 05: Expanded Unit Economics Calculator ----
const ECON_PRESETS = [
  { id: 'one', label: 'Family of One (1)', sub: '1 Full seat', full: 1, light: 0, ops: false },
  { id: 'partners', label: 'Partners (2)', sub: '2 Full seats', full: 2, light: 0, ops: false },
  { id: 'household', label: 'Founder Household (3)', sub: '2 Full + 1 Care', full: 2, light: 1, ops: false },
  { id: 'chosen', label: 'Chosen Family (4)', sub: '4 Full seats', full: 4, light: 0, ops: false },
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
  pajama:  { eyes: [[0.3061, 0.5581], [0.5184, 0.5572]], r: 0.0441, maxGaze: 0.40 },
  'ad-lost-luggage':      { eyes: [[0.4102, 0.4775], [0.5811, 0.4775]], r: 0.0345, maxGaze: 0.38 },
  'ad-concert-drop':      { eyes: [[0.4107, 0.4811], [0.5819, 0.4808]], r: 0.0326, maxGaze: 0.38 },
  'ad-fashion-emergency': { eyes: [[0.4102, 0.4820], [0.5820, 0.4820]], r: 0.0336, maxGaze: 0.38 },
  'ad-ceramic-mug':       { eyes: [[0.4108, 0.4810], [0.5822, 0.4810]], r: 0.0325, maxGaze: 0.38 },
  'ad-kyoto-trip':        { eyes: [[0.4104, 0.4806], [0.5816, 0.4805]], r: 0.0344, maxGaze: 0.38 },
  'ad-chicago-closeout':  { eyes: [[0.4102, 0.4775], [0.5811, 0.4775]], r: 0.0345, maxGaze: 0.38 },
  'ad-snow-day':          { eyes: [[0.4102, 0.4785], [0.5811, 0.4775]], r: 0.0347, maxGaze: 0.38 },
  'ad-maya-hire':         { eyes: [[0.4102, 0.4862], [0.5837, 0.4862]], r: 0.0329, maxGaze: 0.38 },
  'ad-coat-popup':        { eyes: [[0.4092, 0.4775], [0.5811, 0.4775]], r: 0.0342, maxGaze: 0.38 },
  'ad-studio-handoff':    { eyes: [[0.4102, 0.4805], [0.5820, 0.4805]], r: 0.0335, maxGaze: 0.30 },
  'ad-hudson-weekend':    { eyes: [[0.4092, 0.4785], [0.5811, 0.4785]], r: 0.0347, maxGaze: 0.38 },
  'ad-sunday-vinyl':      { eyes: [[0.4102, 0.4795], [0.5820, 0.4795]], r: 0.0347, maxGaze: 0.38 },
  'ad-house-bills':       { eyes: [[0.4150, 0.4805], [0.5830, 0.4805]], r: 0.0347, maxGaze: 0.38 },
  'ad-birthday-box':      { eyes: [[0.4107, 0.4839], [0.5843, 0.4852]], r: 0.0325, maxGaze: 0.38 },
  'ad-big-sur':           { eyes: [[0.4108, 0.4811], [0.5821, 0.4811]], r: 0.0325, maxGaze: 0.38 },
  'ad-nana-care':         { eyes: [[0.4102, 0.4854], [0.5811, 0.4854]], r: 0.0354, maxGaze: 0.38 },
  'ad-family-audit':      { eyes: [[0.4102, 0.4795], [0.5820, 0.4805]], r: 0.0349, maxGaze: 0.38 },
  'ad-sunday-brunch':     { eyes: [[0.4124, 0.4860], [0.5823, 0.4843]], r: 0.0327, maxGaze: 0.38 },
  'ad-malibu-surf':       { eyes: [[0.4105, 0.4802], [0.5819, 0.4807]], r: 0.0352, maxGaze: 0.38 },
  'ad-camera-gear':       { eyes: [[0.4105, 0.4810], [0.5819, 0.4805]], r: 0.0352, maxGaze: 0.38 },
  'ad-lagos-birthday':    { eyes: [[0.4102, 0.4775], [0.5811, 0.4775]], r: 0.0354, maxGaze: 0.38 }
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

function initSilentLoopVideos() {
  document.querySelectorAll('video[data-silent-loop]').forEach((v) => {
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;
    const play = () => v.play().catch(() => {});
    play();
    v.addEventListener('loadeddata', play, { once: true });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLivingTabs();
  initStripAdVideo();
  initSilentLoopVideos();
  renderFamilies();
  renderPersonaExhibit();
  initComparisonPlayer();
  refreshLivingTabs();
});

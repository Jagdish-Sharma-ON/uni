// ═══════════════════════════════════════════════
//  COSMOS EXPLORER — script.js
// ═══════════════════════════════════════════════

// ── STARFIELD ──────────────────────────────────
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    stars = Array.from({ length: 420 }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.4 + 0.15,
      alpha: Math.random() * 0.8 + 0.1,
      speed: Math.random() * 0.0025 + 0.0008,
      phase: Math.random() * Math.PI * 2,
      hue:   Math.random() > 0.85 ? (Math.random() > 0.5 ? 200 : 30) : null
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.hue
        ? `hsla(${s.hue}, 80%, 85%, ${a})`
        : `rgba(255,255,255,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
})();


// ── ACTIVE NAV LINK ────────────────────────────
(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();


// ══════════════════════════════════════════════════════
//  DATA STORE
// ══════════════════════════════════════════════════════

const PLANETS = [
  {
    id: 'mercury', name: 'Mercury', emoji: '🪨', type: 'Terrestrial Planet',
    desc: 'Mercury is the smallest and innermost planet in the Solar System. Its surface is heavily cratered and looks similar to Earth\'s Moon. Without a significant atmosphere to retain heat, temperatures swing wildly between -180°C at night to 430°C during the day.',
    stats: [
      { label: 'Diameter', value: '4,879 km' },
      { label: 'Day Length', value: '59 Earth days' },
      { label: 'Year Length', value: '88 Earth days' },
      { label: 'Moons', value: '0' },
      { label: 'Avg Temp', value: '167°C' },
      { label: 'Gravity', value: '3.7 m/s²' },
      { label: 'Distance from Sun', value: '0.39 AU' },
      { label: 'Atmosphere', value: 'Minimal exosphere' }
    ]
  },
  {
    id: 'venus', name: 'Venus', emoji: '🌕', type: 'Terrestrial Planet',
    desc: 'Often called Earth\'s twin, Venus is nearly identical in size but utterly inhospitable. A runaway greenhouse effect keeps surface temperatures above 464°C — hot enough to melt lead. Its thick sulfuric acid clouds make it the brightest object in the night sky after the Moon.',
    stats: [
      { label: 'Diameter', value: '12,104 km' },
      { label: 'Day Length', value: '243 Earth days' },
      { label: 'Year Length', value: '225 Earth days' },
      { label: 'Moons', value: '0' },
      { label: 'Avg Temp', value: '464°C' },
      { label: 'Gravity', value: '8.87 m/s²' },
      { label: 'Distance from Sun', value: '0.72 AU' },
      { label: 'Atmosphere', value: '96% CO₂' }
    ]
  },
  {
    id: 'earth', name: 'Earth', emoji: '🌍', type: 'Terrestrial Planet',
    desc: 'Our home — the only known world to harbor life. With 71% of its surface covered by liquid water and a nitrogen-oxygen atmosphere maintained by living organisms, Earth exists in the precise habitable zone of the Sun. Its magnetic field shields life from harmful solar radiation.',
    stats: [
      { label: 'Diameter', value: '12,742 km' },
      { label: 'Day Length', value: '24 hours' },
      { label: 'Year Length', value: '365.25 days' },
      { label: 'Moons', value: '1' },
      { label: 'Avg Temp', value: '15°C' },
      { label: 'Gravity', value: '9.81 m/s²' },
      { label: 'Distance from Sun', value: '1.00 AU' },
      { label: 'Atmosphere', value: '78% N₂, 21% O₂' }
    ]
  },
  {
    id: 'mars', name: 'Mars', emoji: '🔴', type: 'Terrestrial Planet',
    desc: 'The Red Planet. Mars has the tallest volcano (Olympus Mons, 21 km) and deepest canyon (Valles Marineris, 4,000 km) in the Solar System. Evidence suggests Mars was once warm and wet, with rivers and possibly an ocean covering much of its northern hemisphere.',
    stats: [
      { label: 'Diameter', value: '6,779 km' },
      { label: 'Day Length', value: '24.6 hours' },
      { label: 'Year Length', value: '687 Earth days' },
      { label: 'Moons', value: '2 (Phobos, Deimos)' },
      { label: 'Avg Temp', value: '−65°C' },
      { label: 'Gravity', value: '3.72 m/s²' },
      { label: 'Distance from Sun', value: '1.52 AU' },
      { label: 'Atmosphere', value: '95% CO₂' }
    ]
  },
  {
    id: 'jupiter', name: 'Jupiter', emoji: '🟤', type: 'Gas Giant',
    desc: 'The largest planet in the Solar System — all others could fit inside it. Jupiter\'s Great Red Spot is a storm larger than Earth that has persisted for over 350 years. With 95 known moons and a powerful magnetic field, Jupiter is almost a miniature solar system.',
    stats: [
      { label: 'Diameter', value: '139,820 km' },
      { label: 'Day Length', value: '9.9 hours' },
      { label: 'Year Length', value: '11.9 Earth yrs' },
      { label: 'Moons', value: '95' },
      { label: 'Avg Temp', value: '−110°C' },
      { label: 'Gravity', value: '24.79 m/s²' },
      { label: 'Distance from Sun', value: '5.20 AU' },
      { label: 'Composition', value: 'H₂ & He' }
    ]
  },
  {
    id: 'saturn', name: 'Saturn', emoji: '🪐', type: 'Gas Giant',
    desc: 'Saturn\'s breathtaking ring system — made of ice and rock — spans 282,000 km but is less than 1 km thick. It\'s the least dense planet in the Solar System; it would float on water. Its moon Titan has a thick atmosphere and liquid methane lakes on its surface.',
    stats: [
      { label: 'Diameter', value: '116,460 km' },
      { label: 'Day Length', value: '10.7 hours' },
      { label: 'Year Length', value: '29.5 Earth yrs' },
      { label: 'Moons', value: '146' },
      { label: 'Avg Temp', value: '−140°C' },
      { label: 'Gravity', value: '10.44 m/s²' },
      { label: 'Distance from Sun', value: '9.58 AU' },
      { label: 'Density', value: '0.687 g/cm³' }
    ]
  },
  {
    id: 'uranus', name: 'Uranus', emoji: '🔵', type: 'Ice Giant',
    desc: 'Uranus rotates on its side with an axial tilt of 97.8° — it essentially rolls around the Sun. This creates 42-year seasons of continuous sunlight or darkness. Its blue-green color comes from methane in its atmosphere absorbing red light.',
    stats: [
      { label: 'Diameter', value: '50,724 km' },
      { label: 'Day Length', value: '17.2 hours' },
      { label: 'Year Length', value: '84 Earth yrs' },
      { label: 'Moons', value: '28' },
      { label: 'Avg Temp', value: '−195°C' },
      { label: 'Gravity', value: '8.87 m/s²' },
      { label: 'Distance from Sun', value: '19.2 AU' },
      { label: 'Axial Tilt', value: '97.8°' }
    ]
  },
  {
    id: 'neptune', name: 'Neptune', emoji: '💙', type: 'Ice Giant',
    desc: 'The windiest planet — supersonic storms reach 2,100 km/h. Neptune was the first planet discovered through mathematical prediction. Its moon Triton orbits backwards and is slowly spiraling inward, destined to be torn apart into a ring system in about 3.6 billion years.',
    stats: [
      { label: 'Diameter', value: '49,244 km' },
      { label: 'Day Length', value: '16.1 hours' },
      { label: 'Year Length', value: '164.8 Earth yrs' },
      { label: 'Moons', value: '16' },
      { label: 'Avg Temp', value: '−200°C' },
      { label: 'Gravity', value: '11.15 m/s²' },
      { label: 'Distance from Sun', value: '30.1 AU' },
      { label: 'Wind Speed', value: '2,100 km/h' }
    ]
  }
];

const STARS = [
  {
    id: 'sun', name: 'The Sun', emoji: '☀️', type: 'G-Type Main-Sequence Star',
    desc: 'Our nearest star — a vast sphere of hot plasma generating energy through nuclear fusion. It contains 99.86% of all mass in the Solar System. Its light reaches Earth in 8 minutes and 20 seconds and drives all weather, ocean currents, and life on Earth.',
    stats: [
      { label: 'Type', value: 'G2V' },
      { label: 'Age', value: '4.6 billion yrs' },
      { label: 'Diameter', value: '1,392,700 km' },
      { label: 'Surface Temp', value: '5,778 K' },
      { label: 'Core Temp', value: '15,000,000 K' },
      { label: 'Mass', value: '1.989 × 10³⁰ kg' },
      { label: 'Rotation Period', value: '25–35 days' },
      { label: 'Luminosity', value: '3.828 × 10²⁶ W' }
    ]
  },
  {
    id: 'sirius', name: 'Sirius', emoji: '⭐', type: 'A-Type Main-Sequence Star',
    desc: 'The brightest star in Earth\'s night sky, Sirius burns twice as hot as the Sun and is 25 times more luminous. It\'s actually a binary system — Sirius A is accompanied by a white dwarf companion, Sirius B, which was the first white dwarf ever discovered.',
    stats: [
      { label: 'Type', value: 'A1V binary' },
      { label: 'Distance', value: '8.6 light-years' },
      { label: 'Diameter', value: '~1.7× Sun' },
      { label: 'Surface Temp', value: '9,940 K' },
      { label: 'Luminosity', value: '25× Sun' },
      { label: 'Mass', value: '2.02× Sun' },
      { label: 'Age', value: '~200–300 million yrs' },
      { label: 'Apparent Magnitude', value: '−1.46' }
    ]
  },
  {
    id: 'betelgeuse', name: 'Betelgeuse', emoji: '🔶', type: 'Red Supergiant Star',
    desc: 'A dying giant star in Orion\'s shoulder, Betelgeuse is so enormous that if placed at the center of our Solar System it would engulf Jupiter\'s orbit. It\'s expected to explode as a supernova within the next 100,000 years — an event that will briefly outshine the full Moon.',
    stats: [
      { label: 'Type', value: 'M2Iab Supergiant' },
      { label: 'Distance', value: '700 light-years' },
      { label: 'Diameter', value: '~1,200× Sun' },
      { label: 'Surface Temp', value: '3,600 K' },
      { label: 'Luminosity', value: '100,000× Sun' },
      { label: 'Mass', value: '~16–19× Sun' },
      { label: 'Age', value: '~8–8.5 million yrs' },
      { label: 'Fate', value: 'Future supernova' }
    ]
  },
  {
    id: 'proxima-centauri', name: 'Proxima Centauri', emoji: '🌟', type: 'Red Dwarf Star',
    desc: 'Our closest stellar neighbor at just 4.24 light-years away, Proxima Centauri is a small, cool red dwarf. It hosts at least three known planets, including Proxima b, which sits in the star\'s habitable zone and may harbor liquid water on its surface.',
    stats: [
      { label: 'Type', value: 'M5.5Ve Red Dwarf' },
      { label: 'Distance', value: '4.24 light-years' },
      { label: 'Diameter', value: '0.15× Sun' },
      { label: 'Surface Temp', value: '3,042 K' },
      { label: 'Luminosity', value: '0.0017× Sun' },
      { label: 'Mass', value: '0.12× Sun' },
      { label: 'Known Planets', value: '3' },
      { label: 'Lifespan', value: '~4 trillion yrs' }
    ]
  },
  {
    id: 'vega', name: 'Vega', emoji: '💫', type: 'A-Type Main-Sequence Star',
    desc: 'Vega served as the standard reference star for astronomical brightness measurements for over a century. It rotates so rapidly — about every 12.5 hours — that it bulges noticeably at its equator. In 13,000 years, Vega will become Earth\'s North Star due to axial precession.',
    stats: [
      { label: 'Type', value: 'A0Va' },
      { label: 'Distance', value: '25.04 light-years' },
      { label: 'Diameter', value: '2.36× Sun' },
      { label: 'Surface Temp', value: '9,602 K' },
      { label: 'Luminosity', value: '40.12× Sun' },
      { label: 'Mass', value: '2.135× Sun' },
      { label: 'Rotation Period', value: '~12.5 hours' },
      { label: 'Apparent Magnitude', value: '+0.03' }
    ]
  },
  {
    id: 'rigel', name: 'Rigel', emoji: '🔷', type: 'Blue Supergiant Star',
    desc: 'The brightest star in Orion and one of the most luminous known stars, Rigel burns a brilliant blue-white. Despite appearing as a single star to the naked eye, it\'s a multi-star system. Rigel is massive enough to eventually collapse into a neutron star or black hole.',
    stats: [
      { label: 'Type', value: 'B8Ia Supergiant' },
      { label: 'Distance', value: '~860 light-years' },
      { label: 'Diameter', value: '~74× Sun' },
      { label: 'Surface Temp', value: '12,100 K' },
      { label: 'Luminosity', value: '120,000× Sun' },
      { label: 'Mass', value: '~21× Sun' },
      { label: 'Apparent Magnitude', value: '+0.12' },
      { label: 'Fate', value: 'Neutron star / Black hole' }
    ]
  },
  {
    id: 'polaris', name: 'Polaris', emoji: '🌠', type: 'Cepheid Variable Star',
    desc: 'The North Star has guided navigators for millennia. Polaris is a Cepheid variable — a star that pulsates in brightness on a precise 3.97-day cycle. This predictable pulsation makes Cepheids invaluable as "standard candles" for measuring cosmic distances.',
    stats: [
      { label: 'Type', value: 'F7Ib Cepheid' },
      { label: 'Distance', value: '433 light-years' },
      { label: 'Diameter', value: '~46× Sun' },
      { label: 'Surface Temp', value: '~6,015 K' },
      { label: 'Luminosity', value: '~2,500× Sun' },
      { label: 'Mass', value: '~5.4× Sun' },
      { label: 'Pulsation Period', value: '3.97 days' },
      { label: 'Apparent Magnitude', value: '+1.98' }
    ]
  },
  {
    id: 'antares', name: 'Antares', emoji: '🟠', type: 'Red Supergiant Star',
    desc: 'Antares, "rival of Mars" in Greek, glows a distinctive red-orange rivaling the red planet in the night sky. This aging supergiant has expanded to roughly 700 times the Sun\'s diameter. Like Betelgeuse, Antares is expected to explode as a spectacular supernova.',
    stats: [
      { label: 'Type', value: 'M1.5Iab Supergiant' },
      { label: 'Distance', value: '~550 light-years' },
      { label: 'Diameter', value: '~700× Sun' },
      { label: 'Surface Temp', value: '3,570 K' },
      { label: 'Luminosity', value: '75,900× Sun' },
      { label: 'Mass', value: '~12× Sun' },
      { label: 'Age', value: '~12 million yrs' },
      { label: 'Apparent Magnitude', value: '+0.96' }
    ]
  }
];

const GALAXIES = [
  {
    id: 'milky-way', name: 'Milky Way', emoji: '🌌', type: 'Barred Spiral Galaxy',
    desc: 'Our home galaxy — a majestic barred spiral containing an estimated 100–400 billion stars, spanning 100,000 light-years across. At its center lies Sagittarius A*, a supermassive black hole with the mass of 4 million Suns. Our Solar System orbits the galactic center once every 225–250 million years.',
    stats: [
      { label: 'Type', value: 'Barred Spiral (SBbc)' },
      { label: 'Diameter', value: '~100,000 ly' },
      { label: 'Thickness', value: '~1,000 ly' },
      { label: 'Stars', value: '100–400 billion' },
      { label: 'Age', value: '~13.6 billion yrs' },
      { label: 'Central BH', value: 'Sgr A* (4M☉)' },
      { label: 'Satellite Galaxies', value: '~50' },
      { label: 'Galactic Year', value: '225–250 million yrs' }
    ]
  },
  {
    id: 'andromeda', name: 'Andromeda', emoji: '🔭', type: 'Spiral Galaxy',
    desc: 'The Andromeda Galaxy (M31) is our nearest large galactic neighbor and the most distant object visible to the naked eye at 2.537 million light-years away. It contains roughly 1 trillion stars — about twice the Milky Way. In 4.5 billion years, Andromeda will collide and merge with our galaxy.',
    stats: [
      { label: 'Type', value: 'Spiral (SA(s)b)' },
      { label: 'Distance', value: '2.537 million ly' },
      { label: 'Diameter', value: '~220,000 ly' },
      { label: 'Stars', value: '~1 trillion' },
      { label: 'Age', value: '~10 billion yrs' },
      { label: 'Collision', value: 'In ~4.5 billion yrs' },
      { label: 'Satellite Galaxies', value: '~20' },
      { label: 'Apparent Magnitude', value: '3.44' }
    ]
  },
  {
    id: 'triangulum', name: 'Triangulum', emoji: '🔺', type: 'Spiral Galaxy',
    desc: 'The Triangulum Galaxy (M33) is the third-largest member of our Local Group and one of the most distant objects visible to the naked eye under ideal conditions. It has a notably active star-forming region, NGC 604, which is one of the largest known HII regions in the Local Group.',
    stats: [
      { label: 'Type', value: 'Spiral (SA(s)cd)' },
      { label: 'Distance', value: '~2.73 million ly' },
      { label: 'Diameter', value: '~60,000 ly' },
      { label: 'Stars', value: '~40 billion' },
      { label: 'Age', value: '~10 billion yrs' },
      { label: 'Star Formation', value: 'Very active' },
      { label: 'Dark Matter', value: 'Low halo' },
      { label: 'Apparent Magnitude', value: '5.72' }
    ]
  },
  {
    id: 'large-magellanic-cloud', name: 'Large Magellanic Cloud', emoji: '☁️', type: 'Irregular / Satellite Galaxy',
    desc: 'A satellite galaxy of the Milky Way visible from the Southern Hemisphere as a hazy cloud. In 1987, the LMC hosted the closest observed supernova in modern history — SN 1987A — giving astronomers an unprecedented close-up of a stellar explosion.',
    stats: [
      { label: 'Type', value: 'Magellanic Spiral' },
      { label: 'Distance', value: '~163,000 ly' },
      { label: 'Diameter', value: '~14,000 ly' },
      { label: 'Stars', value: '~30 billion' },
      { label: 'Age', value: '~13 billion yrs' },
      { label: 'Notable Event', value: 'SN 1987A' },
      { label: 'Mass', value: '~1/100 Milky Way' },
      { label: 'Apparent Magnitude', value: '0.9' }
    ]
  },
  {
    id: 'whirlpool', name: 'Whirlpool Galaxy', emoji: '🌀', type: 'Spiral Galaxy',
    desc: 'One of the most photographed galaxies in the sky, the Whirlpool (M51) is a grand design spiral galaxy engaged in a gravitational tidal interaction with its companion NGC 5195. This interaction is thought to be responsible for triggering waves of active star formation throughout its spiral arms.',
    stats: [
      { label: 'Type', value: 'Spiral (SA(s)bc)' },
      { label: 'Distance', value: '~23 million ly' },
      { label: 'Diameter', value: '~60,000 ly' },
      { label: 'Stars', value: 'Hundreds of billions' },
      { label: 'Companion', value: 'NGC 5195' },
      { label: 'Messier Number', value: 'M51' },
      { label: 'Supermassive BH', value: 'Present' },
      { label: 'Apparent Magnitude', value: '8.4' }
    ]
  },
  {
    id: 'sombrero', name: 'Sombrero Galaxy', emoji: '🎩', type: 'Lenticular Galaxy',
    desc: 'The Sombrero Galaxy (M104) is named for its distinctive broad, bright bulge and a dust lane that gives it the appearance of a sombrero hat. It hosts one of the most massive black holes ever measured in a nearby galaxy, with an estimated mass of 1 billion solar masses.',
    stats: [
      { label: 'Type', value: 'SA(s)a Lenticular' },
      { label: 'Distance', value: '~29 million ly' },
      { label: 'Diameter', value: '~50,000 ly' },
      { label: 'Stars', value: '~100 billion' },
      { label: 'Central BH', value: '~1 billion M☉' },
      { label: 'Messier Number', value: 'M104' },
      { label: 'Globular Clusters', value: '~2,000' },
      { label: 'Apparent Magnitude', value: '8.98' }
    ]
  },
  {
    id: 'centaurus-a', name: 'Centaurus A', emoji: '📡', type: 'Radio Galaxy',
    desc: 'Centaurus A is the nearest radio galaxy to Earth and one of the most studied objects in the sky. At its core lies a supermassive black hole actively consuming material and blasting two massive jets of plasma thousands of light-years into space, making it an extremely powerful radio source.',
    stats: [
      { label: 'Type', value: 'Elliptical / Peculiar' },
      { label: 'Distance', value: '~12 million ly' },
      { label: 'Diameter', value: '~60,000 ly' },
      { label: 'Stars', value: '~100 billion' },
      { label: 'Central BH', value: '55 million M☉' },
      { label: 'Jet Length', value: '~13,000 ly' },
      { label: 'Radio Source', value: 'Cen A' },
      { label: 'Apparent Magnitude', value: '6.84' }
    ]
  },
  {
    id: 'ic1101', name: 'IC 1101', emoji: '🏛️', type: 'Elliptical Galaxy',
    desc: 'IC 1101 is one of the largest known galaxies in the observable universe, dwarfing our Milky Way by a factor of 50. It sits at the center of the Abell 2029 galaxy cluster. Unlike spiral galaxies with active star formation, IC 1101 is a "dead" elliptical galaxy of mostly old, red stars.',
    stats: [
      { label: 'Type', value: 'Supergiant Elliptical' },
      { label: 'Distance', value: '~1.04 billion ly' },
      { label: 'Diameter', value: '~5.5 million ly' },
      { label: 'Stars', value: '~100 trillion' },
      { label: 'Mass', value: '~100 trillion M☉' },
      { label: 'Size vs Milky Way', value: '~50× wider' },
      { label: 'Cluster', value: 'Abell 2029' },
      { label: 'Star Formation', value: 'Mostly quiescent' }
    ]
  }
];

// ══════════════════════════════════════════════════════
//  SEARCH + AUTOCOMPLETE ENGINE
// ══════════════════════════════════════════════════════

function initSearch(dataset) {
  const input   = document.getElementById('search-input');
  const acList  = document.getElementById('autocomplete-list');
  const clearBtn = document.getElementById('search-clear');
  const resultCard = document.getElementById('result-card');

  if (!input || !acList) return;

  let highlighted = -1;
  let filtered    = [];

  function highlight(text, query) {
    if (!query) return text;
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(re, '<mark>$1</mark>');
  }

  function renderList(items, query) {
    if (items.length === 0) {
      acList.innerHTML = `<div class="ac-no-results">No results found for "<strong>${query}</strong>"</div>`;
    } else {
      acList.innerHTML = items.map((item, i) => `
        <div class="ac-item" data-id="${item.id}" data-index="${i}">
          <div class="ac-item-emoji">${item.emoji}</div>
          <div class="ac-item-info">
            <div class="ac-item-name">${highlight(item.name, query)}</div>
            <div class="ac-item-type">${item.type}</div>
          </div>
        </div>
      `).join('');

      acList.querySelectorAll('.ac-item').forEach(el => {
        el.addEventListener('click', () => {
          const id = el.dataset.id;
          const found = dataset.find(d => d.id === id);
          if (found) selectItem(found);
        });
      });
    }
    highlighted = -1;
    acList.classList.add('open');
  }

  function selectItem(item) {
    input.value = item.name;
    acList.classList.remove('open');
    clearBtn.classList.add('visible');
    showResult(item);
    // Scroll to result
    if (resultCard) setTimeout(() => resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }

  function showResult(item) {
    if (!resultCard) return;
    resultCard.innerHTML = `
      <div class="result-header">
        <div class="result-emoji">${item.emoji}</div>
        <div class="result-title-group">
          <div class="result-name">${item.name}</div>
          <span class="result-type-badge">${item.type}</span>
        </div>
      </div>
      <p class="result-desc">${item.desc}</p>
      <div class="result-stats">
        ${item.stats.map(s => `
          <div class="rs-card">
            <div class="rs-label">${s.label}</div>
            <div class="rs-value">${s.value}</div>
          </div>
        `).join('')}
      </div>
    `;
    resultCard.classList.add('visible');
  }

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearBtn.classList.toggle('visible', q.length > 0);

    if (!q) {
      acList.classList.remove('open');
      if (resultCard) resultCard.classList.remove('visible');
      return;
    }

    filtered = dataset.filter(item =>
      item.name.toLowerCase().includes(q.toLowerCase()) ||
      item.type.toLowerCase().includes(q.toLowerCase())
    );
    renderList(filtered, q);
  });

  input.addEventListener('keydown', e => {
    const items = acList.querySelectorAll('.ac-item');
    if (!acList.classList.contains('open') || items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      highlighted = Math.min(highlighted + 1, items.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      highlighted = Math.max(highlighted - 1, 0);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlighted >= 0) {
        const id = items[highlighted].dataset.id;
        const found = dataset.find(d => d.id === id);
        if (found) selectItem(found);
      }
    } else if (e.key === 'Escape') {
      acList.classList.remove('open');
    }

    items.forEach((el, i) => {
      el.classList.toggle('highlighted', i === highlighted);
      if (i === highlighted) el.scrollIntoView({ block: 'nearest' });
    });
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.classList.remove('visible');
    acList.classList.remove('open');
    if (resultCard) resultCard.classList.remove('visible');
    input.focus();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-container')) {
      acList.classList.remove('open');
    }
  });
}

// ── RENDER ALL ITEMS GRID ──────────────────────
function renderItemGrid(dataset, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = dataset.map(item => `
    <div class="item-card" data-id="${item.id}">
      <div class="item-card-top">
        <span class="item-emoji">${item.emoji}</span>
        <div>
          <div class="item-name">${item.name}</div>
          <div class="item-subtype">${item.type}</div>
        </div>
      </div>
      <p class="item-snippet">${item.desc}</p>
      <span class="item-tag">${item.stats[0].label}: ${item.stats[0].value}</span>
    </div>
  `).join('');

  container.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      const item = dataset.find(d => d.id === id);
      if (item) {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.value = item.name;
          document.getElementById('search-clear')?.classList.add('visible');
        }
        const resultCard = document.getElementById('result-card');
        if (resultCard) {
          resultCard.innerHTML = `
            <div class="result-header">
              <div class="result-emoji">${item.emoji}</div>
              <div class="result-title-group">
                <div class="result-name">${item.name}</div>
                <span class="result-type-badge">${item.type}</span>
              </div>
            </div>
            <p class="result-desc">${item.desc}</p>
            <div class="result-stats">
              ${item.stats.map(s => `
                <div class="rs-card">
                  <div class="rs-label">${s.label}</div>
                  <div class="rs-value">${s.value}</div>
                </div>
              `).join('')}
            </div>
          `;
          resultCard.classList.add('visible');
          setTimeout(() => resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
        }
      }
    });
  });
}

// ── PAGE INIT ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'planets') {
    initSearch(PLANETS);
    renderItemGrid(PLANETS, 'items-grid');
  } else if (page === 'stars') {
    initSearch(STARS);
    renderItemGrid(STARS, 'items-grid');
  } else if (page === 'galaxies') {
    initSearch(GALAXIES);
    renderItemGrid(GALAXIES, 'items-grid');
  }
});

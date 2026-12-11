/* NCERT Class XI, Fundamentals of Physical Geography, Chapter 7: Composition and Structure of Atmosphere */
(function () {
  var T = function (x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'tx') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; };
  /* arrow from (x1,y1) to (x2,y2); c = stroke class, h = head fill class */
  var A = function (x1, y1, x2, y2, c, h) {
    var an = Math.atan2(y2 - y1, x2 - x1), s = 9, p = function (d) { return (x2 - s * Math.cos(an + d)).toFixed(1) + ',' + (y2 - s * Math.sin(an + d)).toFixed(1); };
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (c || 's-ink') + '"/><polygon points="' + x2 + ',' + y2 + ' ' + p(0.45) + ' ' + p(-0.45) + '" class="' + (h || 'f-ink') + '"/>';
  };
  var band = function (k, y, h, cls, name, note) {
    return '<g data-k="' + k + '"><rect x="150" y="' + y + '" width="270" height="' + h + '" rx="4" class="' + cls + '"/>' + T(285, y + h / 2 + 5, name, 'tb', 'middle') + T(432, y + h / 2 + 5, note, 'ts') + '</g>';
  };

  var figs = {};

  figs.layers = '<svg viewBox="0 0 640 320" role="img" aria-label="Layers of the atmosphere">' +
    band('exo', 16, 40, 'f-neu', 'Exosphere', 'Merges with outer space') +
    band('thermo', 56, 60, 'f-warm', 'Thermosphere', 'Ionosphere: radio waves') +
    band('meso', 116, 52, 'f-cool', 'Mesosphere', 'Minus 100°C at the top') +
    band('strato', 168, 60, 'f-warm', 'Stratosphere', 'Ozone layer, absorbs UV') +
    band('tropo', 228, 52, 'f-cool', 'Troposphere', 'Weather, 1°C per 165 m') +
    T(140, 61, '400 km', 'ts', 'end') + T(140, 121, '80 km', 'ts', 'end') + T(140, 173, '50 km', 'ts', 'end') + T(140, 233, '13 km (avg)', 'ts', 'end') + T(140, 284, 'Surface', 'ts', 'end') +
    '<rect x="150" y="296" width="14" height="14" rx="2" class="f-cool"/>' + T(170, 308, 'Temperature falls with height', 'ts') +
    '<rect x="390" y="296" width="14" height="14" rx="2" class="f-warm"/>' + T(410, 308, 'Rises with height', 'ts') + '</svg>';

  figs.heights = '<svg viewBox="0 0 600 300" role="img" aria-label="Key heights in the atmosphere">' +
    '<rect x="110" y="30" width="22" height="240" rx="3" class="f-neu"/><rect x="110" y="211" width="22" height="59" class="f-cool"/>' +
    '<rect x="60" y="270" width="480" height="12" class="f-land"/>' + T(100, 266, '0', 'ts', 'end') +
    '<g data-k="m120"><line x1="98" y1="48" x2="160" y2="48" class="s-mark"/>' + T(170, 53, '120 km', 'tb') + T(236, 53, 'oxygen almost negligible') + '</g>' +
    '<g data-k="m90"><line x1="98" y1="104" x2="160" y2="104" class="s-mark"/>' + T(170, 109, '90 km', 'tb') + T(228, 109, 'CO2 and water vapour end') + '</g>' +
    '<g data-k="m32"><line x1="98" y1="211" x2="160" y2="211" class="s-mark"/>' + T(170, 216, '32 km', 'tb') + T(228, 216, '99% of the mass lies below') + '</g></svg>';

  figs.co2 = '<svg viewBox="0 0 600 270" role="img" aria-label="Carbon dioxide and radiation">' +
    '<circle cx="70" cy="46" r="24" class="f-warm"/>' + T(70, 51, 'Sun', 'ts', 'middle') +
    '<rect x="40" y="118" width="520" height="38" rx="4" class="f-neu"/>' + T(300, 142, 'CO2 in the atmosphere', 'tb', 'middle') +
    '<rect x="40" y="236" width="520" height="14" class="f-land"/>' + T(300, 266, 'Earth surface', 'ts', 'middle') +
    '<g data-k="in">' + A(150, 30, 150, 232, 's-warm', 'f-warm-s') + T(164, 92, 'Solar radiation:') + T(164, 110, 'passes through', 'tb') + '</g>' +
    '<g data-k="out">' + A(430, 234, 430, 162, 's-mark', 'f-mark') + A(468, 160, 468, 232, 's-mark', 'f-mark') + T(418, 196, 'Terrestrial radiation:', 'tx', 'end') + T(418, 214, 'absorbed, part sent back', 'tb', 'end') + '</g></svg>';

  figs.ozone = '<svg viewBox="0 0 600 250" role="img" aria-label="Ozone absorbing ultraviolet rays">' +
    '<rect x="40" y="70" width="520" height="80" rx="4" class="f-warm"/>' + T(300, 106, 'Ozone', 'tb', 'middle') + T(300, 126, '10 to 50 km above the surface', 'ts', 'middle') +
    A(110, 12, 110, 66, 's-mark', 'f-mark') + A(170, 12, 170, 66, 's-mark', 'f-mark') + A(230, 12, 230, 66, 's-mark', 'f-mark') + T(256, 42, 'Ultra-violet rays absorbed here') +
    '<rect x="40" y="206" width="520" height="14" class="f-land"/>' + T(300, 240, 'Surface stays shielded', 'ts', 'middle') + '</svg>';

  figs.vapour = '<svg viewBox="0 0 600 230" role="img" aria-label="Water vapour share of air">' +
    '<line x1="100" y1="190" x2="500" y2="190" class="s-ink"/>' +
    '<rect x="150" y="50" width="110" height="140" class="f-cool"/>' + T(205, 40, 'up to 4%', 'tb', 'middle') + T(205, 212, 'Warm, wet tropics', 'ts', 'middle') +
    '<rect x="340" y="160" width="110" height="30" class="f-cool"/>' + T(395, 150, 'under 1%', 'tb', 'middle') + T(395, 212, 'Deserts and polar regions', 'ts', 'middle') + '</svg>';

  figs.dust = '<svg viewBox="0 0 600 190" role="img" aria-label="Dust concentration by region">' +
    T(50, 44, 'Equator', 'ts') + T(550, 44, 'Pole', 'ts', 'end') +
    '<rect x="50" y="56" width="125" height="64" class="f-neu"/>' + T(112, 93, 'Equatorial', 'tx', 'middle') +
    '<rect x="175" y="56" width="125" height="64" class="f-warm"/>' + T(237, 93, 'Subtropical', 'tb', 'middle') +
    '<rect x="300" y="56" width="125" height="64" class="f-warm"/>' + T(362, 93, 'Temperate', 'tb', 'middle') +
    '<rect x="425" y="56" width="125" height="64" class="f-neu"/>' + T(487, 93, 'Polar', 'tx', 'middle') +
    '<path d="M175 132 V140 H425 V132" class="s-ink"/>' + T(300, 164, 'More dust here: dry winds', 'tb', 'middle') + '</svg>';

  figs.nuclei = '<svg viewBox="0 0 600 240" role="img" aria-label="Hygroscopic nucleus">' +
    '<circle cx="300" cy="110" r="22" class="f-warm"/>' +
    [[380, 110], [340, 41], [260, 41], [220, 110], [260, 179], [340, 179]].map(function (p) {
      var dx = 300 - p[0], dy = 110 - p[1], d = Math.sqrt(dx * dx + dy * dy);
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" class="f-cool"/>' + A(Math.round(p[0] + dx / d * 12), Math.round(p[1] + dy / d * 12), Math.round(300 - dx / d * 28), Math.round(110 - dy / d * 28), 's-dash', 'f-cool-s');
    }).join('') +
    T(40, 62, 'Dust or salt', 'tb') + '<line x1="128" y1="64" x2="280" y2="102" class="s-dash"/>' + T(398, 115, 'Water vapour') +
    T(300, 226, 'Vapour condenses around the particle: clouds form', 'ts', 'middle') + '</svg>';

  figs.tropo = '<svg viewBox="0 0 600 300" role="img" aria-label="Troposphere thickness from pole to equator">' +
    '<path d="M40 250 L40 190 Q300 40 560 190 L560 250 Z" class="f-cool"/><rect x="40" y="250" width="520" height="14" class="f-land"/>' +
    T(40, 286, 'Pole', 'ts') + T(300, 286, 'Equator', 'ts', 'middle') + T(560, 286, 'Pole', 'ts', 'end') + T(300, 226, 'Troposphere', 'ts', 'middle') +
    '<g data-k="h"><line x1="300" y1="250" x2="300" y2="236" class="s-dash"/><line x1="300" y1="206" x2="300" y2="117" class="s-dash"/><line x1="70" y1="250" x2="70" y2="176" class="s-dash"/>' + T(310, 170, '18 km', 'tb') + T(80, 222, '8 km', 'tb') + '</g>' +
    '<g data-k="t">' + T(300, 100, 'minus 80°C', 'tb', 'middle') + T(44, 128, 'minus 45°C', 'tb') + T(556, 128, 'minus 45°C', 'tb', 'end') + '</g>' +
    T(300, 30, 'Tropopause (top edge)', 'ts', 'middle') + '</svg>';

  figs.radio = '<svg viewBox="0 0 600 260" role="img" aria-label="Ionosphere reflecting radio waves">' +
    '<rect x="40" y="36" width="520" height="52" rx="4" class="f-warm"/>' + T(300, 58, 'Ionosphere', 'tb', 'middle') + T(300, 78, '80 to 400 km, electrically charged ions', 'ts', 'middle') +
    '<rect x="40" y="222" width="520" height="14" class="f-land"/>' +
    A(120, 220, 296, 94, 's-mark', 'f-mark') + A(304, 94, 480, 216, 's-mark', 'f-mark') +
    T(120, 254, 'Sent', 'ts', 'middle') + T(480, 254, 'Received', 'ts', 'middle') + T(300, 176, 'Radio waves', 'tx', 'middle') + T(300, 196, 'reflected back', 'tb', 'middle') + '</svg>';

  figs.profile = '<svg viewBox="0 0 640 330" role="img" aria-label="Temperature profile of the atmosphere">' +
    '<line x1="100" y1="20" x2="100" y2="290" class="s-ink"/><line x1="100" y1="290" x2="530" y2="290" class="s-ink"/>' +
    '<line x1="100" y1="240" x2="530" y2="240" class="s-dash"/><line x1="100" y1="170" x2="530" y2="170" class="s-dash"/><line x1="100" y1="100" x2="530" y2="100" class="s-dash"/>' +
    T(92, 245, '13 km', 'ts', 'end') + T(92, 175, '50 km', 'ts', 'end') + T(92, 105, '80 km', 'ts', 'end') + T(92, 35, '400 km', 'ts', 'end') +
    T(100, 312, 'minus 100°C', 'ts', 'middle') + T(450, 312, '0°C', 'ts', 'middle') + T(300, 312, 'Temperature', 'ts', 'middle') +
    '<g data-k="tropo"><line x1="502" y1="290" x2="250" y2="240" class="s-cool"/>' + T(538, 270, 'Troposphere', 'tx') + '</g>' +
    '<g data-k="strato"><line x1="250" y1="240" x2="443" y2="170" class="s-warm"/>' + T(538, 210, 'Stratosphere', 'tx') + '</g>' +
    '<g data-k="meso"><line x1="443" y1="170" x2="118" y2="100" class="s-cool"/>' + T(538, 140, 'Mesosphere', 'tx') + '</g>' +
    '<g data-k="thermo"><line x1="118" y1="100" x2="520" y2="30" class="s-warm"/>' + T(538, 70, 'Ionosphere', 'tx') + '</g></svg>';

  var C = 'Composition', G = 'Gases', W = 'Water vapour', D = 'Dust', S = 'Structure', E = 'Elements';

  FC.deck({
    id: 'ncert11-geo-ch07',
    title: 'Ch 7: Composition and Structure of Atmosphere',
    group: 'NCERT XI · Fundamentals of Physical Geography',
    figs: figs,
    cards: [
      { id: 'c01', t: C, q: 'What is the atmosphere made of? (3)', a: '<b>Gases, water vapour, dust particles</b>' },
      { id: 'c02', t: C, q: '99% of the atmosphere\'s mass lies within what height?', a: '<b>32 km</b> of the surface', fig: 'heights', hl: 'm32' },
      { id: 'c03', t: C, q: 'At what height is oxygen almost negligible?', a: '<b>120 km</b>', fig: 'heights', hl: 'm120' },
      { id: 'c04', t: C, q: 'Up to what height are CO2 and water vapour found?', a: '<b>90 km</b>', fig: 'heights', hl: 'm90' },
      { id: 'c05', t: C, q: 'Most abundant gas in the atmosphere?', a: '<b>Nitrogen</b>, about 78%', n: 'Asked in the chapter exercise. The percentage table was dropped from the rationalised text; oxygen is about 21%.' },

      { id: 'g01', t: G, q: 'CO2 is transparent to which radiation? Opaque to which?', a: 'Transparent to <b>incoming solar</b> radiation, opaque to <b>outgoing terrestrial</b> radiation', fig: 'co2' },
      { id: 'g02', t: G, q: 'Which gas is behind the greenhouse effect?', a: '<b>Carbon dioxide</b>: absorbs terrestrial radiation and sends part back to the surface', fig: 'co2', hl: 'out' },
      { id: 'g03', t: G, q: 'Which gas is rising in volume? Why?', a: '<b>CO2</b>, from burning of fossil fuels', n: 'The volume of the other gases is constant.' },
      { id: 'g04', t: G, q: 'At what height is ozone found?', a: '<b>10 to 50 km</b>', fig: 'ozone' },
      { id: 'g05', t: G, q: 'What does ozone absorb?', a: '<b>Ultra-violet rays</b> from the sun', fig: 'ozone' },

      { id: 'w01', t: W, q: 'How does water vapour change with altitude?', a: '<b>Decreases</b>' },
      { id: 'w02', t: W, q: 'Water vapour share of air: tropics vs deserts and poles?', a: 'Up to <b>4%</b> of air by volume vs <b>under 1%</b>', fig: 'vapour' },
      { id: 'w03', t: W, q: 'How does water vapour change from equator to poles?', a: '<b>Decreases</b>' },
      { id: 'w04', t: W, q: 'Why is water vapour called a blanket?', a: 'Absorbs part of insolation and <b>holds the earth\'s radiated heat</b>, so the earth is neither too cold nor too hot' },

      { id: 'd01', t: D, q: 'Sources of dust particles?', a: 'Sea salts, fine soil, smoke-soot, ash, pollen, dust, <b>disintegrated meteor particles</b>' },
      { id: 'd02', t: D, q: 'Dust is concentrated in which layers?', a: '<b>Lower layers</b>', n: 'Convectional air currents can carry it to great heights.' },
      { id: 'd03', t: D, q: 'Which regions have more dust? Why?', a: '<b>Subtropical and temperate</b>, because of dry winds', fig: 'dust' },
      { id: 'd04', t: D, q: 'What are hygroscopic nuclei?', a: '<b>Dust and salt particles</b> around which water vapour condenses to form clouds', fig: 'nuclei' },

      { id: 's01', t: S, q: 'On what basis is the atmosphere divided into layers?', a: '<b>Temperature</b> condition' },
      { id: 's02', t: S, q: 'Five layers of the atmosphere, bottom up?', a: 'Troposphere, stratosphere, mesosphere, thermosphere, exosphere', fig: 'layers' },
      { id: 's03', t: S, q: 'How does air density change with altitude?', a: 'Highest near the surface, <b>decreases</b> upward' },
      { id: 's04', t: S, q: 'Average height of the troposphere?', a: '<b>13 km</b>', fig: 'layers', hl: 'tropo' },
      { id: 's05', t: S, q: 'Troposphere height: poles vs equator?', a: '<b>8 km</b> vs <b>18 km</b>', fig: 'tropo', hl: 'h' },
      { id: 's06', t: S, q: 'Why is the troposphere thickest at the equator?', a: 'Strong <b>convectional currents</b> carry heat to great heights', fig: 'tropo', hl: 'h' },
      { id: 's07', t: S, q: 'In which layer does weather happen?', a: '<b>Troposphere</b>', n: 'It holds the dust and water vapour, and is the most important layer for biological activity.', fig: 'layers', hl: 'tropo' },
      { id: 's08', t: S, q: 'Lapse rate in the troposphere?', a: '<b>1°C per 165 m</b> of height', n: 'This works out to roughly 6°C per km.', fig: 'profile', hl: 'tropo' },
      { id: 's09', t: S, q: 'What is the tropopause?', a: 'Zone separating <b>troposphere and stratosphere</b>', n: 'Temperature is nearly constant here, hence the name.' },
      { id: 's10', t: S, q: 'Tropopause temperature: equator vs poles?', a: '<b>Minus 80°C</b> vs <b>minus 45°C</b>', n: 'Colder over the equator, because the tropopause sits much higher there.', fig: 'tropo', hl: 't' },
      { id: 's11', t: S, q: 'Stratosphere extends up to what height?', a: '<b>50 km</b>', fig: 'layers', hl: 'strato' },
      { id: 's12', t: S, q: 'Which layer holds the ozone layer?', a: '<b>Stratosphere</b>', fig: 'layers', hl: 'strato' },
      { id: 's13', t: S, q: 'Mesosphere extends up to what height?', a: '<b>80 km</b>', fig: 'layers', hl: 'meso' },
      { id: 's14', t: S, q: 'Temperature trend in the mesosphere?', a: '<b>Falls</b> with altitude, to <b>minus 100°C</b> at 80 km', fig: 'profile', hl: 'meso' },
      { id: 's15', t: S, q: 'What is the mesopause?', a: '<b>Upper limit of the mesosphere</b>' },
      { id: 's16', t: S, q: 'Height of the ionosphere?', a: '<b>80 to 400 km</b>, above the mesopause', fig: 'layers', hl: 'thermo' },
      { id: 's17', t: S, q: 'Why is it called the ionosphere?', a: 'Contains electrically charged particles, <b>ions</b>' },
      { id: 's18', t: S, q: 'Which layer reflects radio waves?', a: '<b>Ionosphere</b>', fig: 'radio' },
      { id: 's19', t: S, q: 'How does temperature change with height in the ionosphere?', a: '<b>Increases</b>', fig: 'profile', hl: 'thermo' },
      { id: 's20', t: S, q: 'What is the exosphere?', a: '<b>Uppermost layer</b>, above the thermosphere', n: 'Contents are extremely rarefied and it gradually merges with outer space. Very little is known about it.', fig: 'layers', hl: 'exo' },
      { id: 's21', t: S, q: 'Which layers do geographers focus on?', a: 'The <b>first two</b>: troposphere and stratosphere', fig: 'layers', hl: 'tropo strato' },

      { id: 'e01', t: E, q: 'Elements of weather and climate? (6)', a: '<b>Temperature, pressure, winds, humidity, clouds, precipitation</b>' },

      {"id": "p01", "t": "PYQ", "q": "True or false: dust is more in subtropical and temperate areas than in equatorial and polar regions, because they have less dry winds.", "a": "<b>First part true, reason false.</b> They have more dust because of <b>dry</b> winds.", "n": "UPSC 2025. Answer (c).", "fig": "dust"},
      {"id": "p02", "t": "PYQ", "q": "True or false: the troposphere is thickest at the equator, because strong convection carries heat to great heights there.", "a": "<b>Both true, and the reason explains it.</b>", "n": "UPSC 2024. Answer (a).", "fig": "tropo", "hl": "h"},
      {"id": "p03", "t": "PYQ", "q": "Does water vapour decrease with altitude? Is it at its maximum at the poles?", "a": "Decreases with altitude: <b>yes</b>. Maximum at the poles: <b>no</b>, it decreases from the equator to the poles.", "n": "UPSC 2024. Answer (a), 1 only."},
      {"id": "p04", "t": "PYQ", "q": "True or false: the atmosphere is thickest over the equator, because of high insolation and strong convection there.", "a": "<b>Assertion false, reason true.</b> It is the <b>troposphere</b>, not the whole atmosphere, that is thickest at the equator.", "n": "UPSC 2004. Answer (d). Watch for \"atmosphere\" swapped in for \"troposphere\"."},
      {"id": "p05", "t": "PYQ", "q": "Put these in order from the surface up: ionosphere, mesosphere, stratosphere, troposphere.", "a": "<b>Troposphere, stratosphere, mesosphere, ionosphere</b>", "n": "UPSC 1998. Answer (c).", "fig": "layers"},
      {"id": "p06", "t": "PYQ", "q": "Why does the ionosphere help radio communication? Is ozone the reason?", "a": "It reflects radio waves because of its <b>electrically charged ions</b>. Ozone is not the reason.", "n": "UPSC 1996 asked which layer deflects radio waves. UPSC 2011 offered ozone as the reason, which is false.", "fig": "radio"}
    ]
  });
})();

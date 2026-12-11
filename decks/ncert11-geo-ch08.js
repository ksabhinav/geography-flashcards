/* NCERT Class XI, Fundamentals of Physical Geography, Chapter 8: Solar Radiation, Heat Balance and Temperature */
(function () {
  var T = function (x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'tx') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; };
  var A = function (x1, y1, x2, y2, c, h) {
    var an = Math.atan2(y2 - y1, x2 - x1), s = 9, p = function (d) { return (x2 - s * Math.cos(an + d)).toFixed(1) + ',' + (y2 - s * Math.sin(an + d)).toFixed(1); };
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (c || 's-ink') + '"/><polygon points="' + x2 + ',' + y2 + ' ' + p(0.45) + ' ' + p(-0.45) + '" class="' + (h || 'f-ink') + '"/>';
  };
  var R = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + c + '"/>'; };

  var figs = {};

  figs.orbit = '<svg viewBox="0 0 600 260" role="img" aria-label="Aphelion and perihelion">' +
    '<ellipse cx="300" cy="150" rx="230" ry="85" class="s-dash"/><circle cx="250" cy="150" r="22" class="f-warm"/>' + T(250, 155, 'Sun', 'ts', 'middle') +
    '<g data-k="pe"><line x1="82" y1="150" x2="226" y2="150" class="s-dash"/><circle cx="70" cy="150" r="10" class="f-cool"/>' + T(40, 24, 'Perihelion: 3 January', 'tb') + T(40, 43, '147 million km, nearest', 'ts') + '</g>' +
    '<g data-k="ap"><line x1="274" y1="150" x2="518" y2="150" class="s-dash"/><circle cx="530" cy="150" r="10" class="f-cool"/>' + T(560, 24, 'Aphelion: 4 July', 'tb', 'end') + T(560, 43, '152 million km, farthest', 'ts', 'end') + '</g></svg>';

  figs.tilt = '<svg viewBox="0 0 600 262" role="img" aria-label="Tilt of the axis of the earth">' +
    '<line x1="60" y1="130" x2="540" y2="130" class="s-dash"/>' + T(60, 122, 'Plane of orbit', 'ts') +
    '<circle cx="300" cy="130" r="80" class="f-cool"/><line x1="227" y1="98" x2="373" y2="162" class="s-dash"/>' +
    '<line x1="256" y1="231" x2="344" y2="29" class="s-mark"/>' + T(354, 34, 'Axis', 'tb') + T(396, 120, '66½°', 'tb') +
    T(300, 256, 'The axis makes 66½° with the plane of the orbit', 'ts', 'middle') + '</svg>';

  figs.angle = '<svg viewBox="0 0 640 256" role="img" aria-label="Vertical and slant rays">' +
    R(40, 210, 560, 12, 'f-land') +
    '<polygon points="110,30 170,30 170,210 110,210" class="f-warm"/><line x1="110" y1="210" x2="170" y2="210" class="s-mark"/>' + T(140, 22, 'Vertical rays', 'tb', 'middle') + T(140, 244, 'Small area: more heat', 'ts', 'middle') +
    '<polygon points="330,210 450,210 589,130 469,130" class="f-warm"/><line x1="330" y1="210" x2="450" y2="210" class="s-mark"/>' + T(529, 120, 'Slant rays', 'tb', 'middle') + T(390, 244, 'Same rays, larger area: less heat', 'ts', 'middle') + '</svg>';

  figs.insol = '<svg viewBox="0 0 600 240" role="img" aria-label="Insolation in the tropics and at the poles">' +
    '<line x1="100" y1="200" x2="500" y2="200" class="s-ink"/>' +
    R(150, 40, 110, 160, 'f-warm') + T(205, 30, '320 W/m²', 'tb', 'middle') + T(205, 222, 'Tropics', 'ts', 'middle') +
    R(340, 165, 110, 35, 'f-warm') + T(395, 155, '70 W/m²', 'tb', 'middle') + T(395, 222, 'Poles', 'ts', 'middle') + '</svg>';

  figs.transfer = '<svg viewBox="0 0 640 250" role="img" aria-label="Conduction, convection and advection">' +
    '<g data-k="cond"><rect x="20" y="40" width="190" height="150" rx="6" class="f-neu"/>' + R(20, 166, 190, 24, 'f-warm') + A(75, 162, 75, 130, 's-mark', 'f-mark') + A(115, 162, 115, 130, 's-mark', 'f-mark') + A(155, 162, 155, 130, 's-mark', 'f-mark') + T(115, 28, 'Conduction', 'tb', 'middle') + T(115, 212, 'Air touching warm ground', 'ts', 'middle') + T(115, 230, 'lower layers only', 'ts', 'middle') + '</g>' +
    '<g data-k="conv"><rect x="225" y="40" width="190" height="150" rx="6" class="f-neu"/>' + R(225, 166, 190, 24, 'f-warm') + A(320, 162, 320, 62, 's-mark', 'f-mark') + '<path d="M332 66 Q385 70 385 115 Q385 150 345 156" class="s-dash"/><path d="M308 66 Q255 70 255 115 Q255 150 295 156" class="s-dash"/>' + T(320, 28, 'Convection', 'tb', 'middle') + T(320, 212, 'Heated air rises vertically', 'ts', 'middle') + T(320, 230, 'troposphere only', 'ts', 'middle') + '</g>' +
    '<g data-k="adv"><rect x="430" y="40" width="190" height="150" rx="6" class="f-neu"/>' + R(430, 166, 190, 24, 'f-land') + A(455, 90, 595, 90, 's-mark', 'f-mark') + A(455, 125, 595, 125, 's-mark', 'f-mark') + T(525, 28, 'Advection', 'tb', 'middle') + T(525, 212, 'Air moves horizontally', 'ts', 'middle') + T(525, 230, 'example: loo', 'ts', 'middle') + '</g></svg>';

  figs.budget = '<svg viewBox="0 0 640 300" role="img" aria-label="Heat budget of the earth">' +
    T(50, 20, '100 units arrive at the top of the atmosphere', 'ts') +
    '<g data-k="alb">' + R(50, 30, 30, 36, 'f-neu') + R(80, 30, 135, 36, 'f-neu') + R(215, 30, 10, 36, 'f-neu') + T(65, 53, '6', 'tb', 'middle') + T(147, 53, '27', 'tb', 'middle') + T(50, 84, 'Reflected: 35 = albedo', 'tb') + T(50, 101, '6 scattered, 27 clouds, 2 snow and ice', 'ts') + '</g>' +
    '<g data-k="abs">' + R(225, 30, 70, 36, 'f-cool') + R(295, 30, 255, 36, 'f-warm') + T(260, 53, '14', 'tb', 'middle') + T(422, 53, '51', 'tb', 'middle') + T(550, 84, 'Absorbed: 65', 'tb', 'end') + T(550, 101, '14 by atmosphere, 51 by surface', 'ts', 'end') + '</g>' +
    '<g data-k="terr">' + T(50, 136, 'The surface radiates its 51 back as long waves', 'ts') + R(50, 146, 85, 36, 'f-neu') + R(135, 146, 30, 36, 'f-cool') + R(165, 146, 45, 36, 'f-cool') + R(210, 146, 95, 36, 'f-cool') +
    T(92, 169, '17', 'tb', 'middle') + T(150, 169, '6', 'tb', 'middle') + T(187, 169, '9', 'tb', 'middle') + T(257, 169, '19', 'tb', 'middle') +
    T(320, 162, '17 straight to space', 'ts') + T(320, 180, '34 to atmosphere: 6 absorbed,', 'ts') + T(320, 198, '9 convection, 19 latent heat', 'ts') + '</g>' +
    '<g data-k="out">' + T(50, 232, 'What leaves for space', 'ts') + R(50, 242, 85, 36, 'f-neu') + R(135, 242, 240, 36, 'f-cool') + T(92, 265, '17', 'tb', 'middle') + T(255, 265, '48 from atmosphere (14 + 34)', 'tb', 'middle') + T(390, 265, '= 65, equal to absorbed', 'tb') + '</g></svg>';

  figs.balance = '<svg viewBox="0 0 600 200" role="img" aria-label="Latitudinal variation in net radiation balance">' +
    T(50, 58, '90°N', 'ts') + T(189, 58, '40°N', 'ts', 'middle') + T(300, 58, 'Equator', 'ts', 'middle') + T(411, 58, '40°S', 'ts', 'middle') + T(550, 58, '90°S', 'ts', 'end') +
    R(50, 68, 139, 56, 'f-cool') + R(189, 68, 222, 56, 'f-warm') + R(411, 68, 139, 56, 'f-cool') +
    T(119, 101, 'Deficit', 'tb', 'middle') + T(300, 101, 'Surplus', 'tb', 'middle') + T(480, 101, 'Deficit', 'tb', 'middle') +
    '<g data-k="move">' + A(250, 148, 110, 148, 's-mark', 'f-mark') + A(350, 148, 490, 148, 's-mark', 'f-mark') + T(300, 184, 'Surplus heat is carried towards the poles', 'tb', 'middle') + '</g></svg>';

  figs.isobend = '<svg viewBox="0 0 600 240" role="img" aria-label="January isotherms over land and ocean">' +
    T(40, 20, 'January, northern hemisphere. North is at the top.', 'ts') +
    R(40, 30, 170, 170, 'f-land') + R(210, 30, 180, 170, 'f-cool') + R(390, 30, 170, 170, 'f-land') +
    T(125, 60, 'Continent', 'tx', 'middle') + T(300, 180, 'Ocean', 'tx', 'middle') + T(475, 60, 'Continent', 'tx', 'middle') +
    '<path d="M40 130 Q125 178 210 120 Q300 46 390 120 Q475 178 560 130" class="s-mark"/>' +
    T(300, 226, 'The isotherm bends north over the warmer ocean, south over the colder land', 'ts', 'middle') + '</svg>';

  figs.range = '<svg viewBox="0 0 600 240" role="img" aria-label="Annual range of temperature">' +
    '<line x1="100" y1="200" x2="500" y2="200" class="s-ink"/>' +
    R(150, 45, 110, 155, 'f-warm') + T(205, 35, 'over 60°C', 'tb', 'middle') + T(205, 222, 'North-east Eurasia', 'ts', 'middle') +
    R(340, 192, 110, 8, 'f-warm') + T(395, 182, '3°C', 'tb', 'middle') + T(395, 222, 'Between 20°S and 15°N', 'ts', 'middle') + '</svg>';

  figs.inversion = '<svg viewBox="0 0 600 250" role="img" aria-label="Normal lapse rate and temperature inversion">' +
    T(170, 26, 'Normal', 'tb', 'middle') + R(90, 38, 160, 80, 'f-cool') + R(90, 118, 160, 80, 'f-warm') + T(170, 83, 'Colder air', 'tx', 'middle') + T(170, 163, 'Warmer air', 'tx', 'middle') + R(70, 198, 200, 10, 'f-land') +
    '<g data-k="inv">' + T(430, 26, 'Inversion', 'tb', 'middle') + R(350, 38, 160, 80, 'f-warm') + R(350, 118, 160, 80, 'f-cool') + T(430, 83, 'Warmer air', 'tx', 'middle') + T(430, 163, 'Colder air', 'tx', 'middle') + R(330, 198, 200, 10, 'f-land') + '</g>' +
    T(300, 236, 'In an inversion, temperature rises with height', 'ts', 'middle') + '</svg>';

  figs.drainage = '<svg viewBox="0 0 600 240" role="img" aria-label="Air drainage in a valley">' +
    T(300, 24, 'Night: cold air flows down the slopes', 'ts', 'middle') +
    '<path d="M40 60 L260 200 L340 200 L560 60 L560 230 L40 230 Z" class="f-land"/><polygon points="181,150 419,150 340,200 260,200" class="f-cool"/>' +
    T(300, 182, 'Cold, dense air', 'tb', 'middle') + T(300, 120, 'Warmer air above', 'tx', 'middle') +
    A(84, 58, 168, 112, 's-cool', 'f-cool-s') + A(516, 58, 432, 112, 's-cool', 'f-cool-s') + '</svg>';

  var I = 'Insolation', H = 'Heating and cooling', B = 'Heat budget', M = 'Temperature', V = 'Inversion';

  FC.deck({
    id: 'ncert11-geo-ch08',
    title: 'Ch 8: Solar Radiation, Heat Balance and Temperature',
    group: 'NCERT XI · Fundamentals of Physical Geography',
    figs: figs,
    cards: [
      { id: 'i01', t: I, q: 'What is insolation?', a: '<b>Incoming solar radiation</b> received by the earth', n: 'The earth receives most of this energy in short wavelengths.' },
      { id: 'i02', t: I, q: 'How much energy does the earth receive at the top of its atmosphere?', a: '<b>1.94 calories</b> per sq. cm per minute, on average' },
      { id: 'i03', t: I, q: 'What is aphelion? When, and how far?', a: 'Earth <b>farthest</b> from the sun: <b>4 July</b>, 152 million km', fig: 'orbit', hl: 'ap' },
      { id: 'i04', t: I, q: 'What is perihelion? When, and how far?', a: 'Earth <b>nearest</b> to the sun: <b>3 January</b>, 147 million km', fig: 'orbit', hl: 'pe' },
      { id: 'i05', t: I, q: 'Does the earth receive more insolation on 3 January or 4 July?', a: '<b>3 January</b>, slightly more', n: 'The effect on weather is masked by the distribution of land and sea and by atmospheric circulation.', fig: 'orbit' },
      { id: 'i06', t: I, q: 'Which factors make insolation vary? (5)', a: 'Rotation of the earth on its axis, <b>angle of the sun\'s rays</b>, <b>length of the day</b>, transparency of the atmosphere, configuration of land (aspect)', n: 'The last two have less influence.' },
      { id: 'i07', t: I, q: 'What angle does the earth\'s axis make with the plane of its orbit?', a: '<b>66½°</b>', fig: 'tilt' },
      { id: 'i08', t: I, q: 'How does the angle of the sun\'s rays change with latitude?', a: 'The higher the latitude, the <b>smaller the angle</b>: the rays become slant', fig: 'angle' },
      { id: 'i09', t: I, q: 'Why do slant rays heat the surface less? (2)', a: 'They <b>spread over a larger area</b>, and they pass through a <b>greater depth of atmosphere</b>', n: 'More depth means more absorption, scattering and diffusion.', fig: 'angle' },
      { id: 'i10', t: I, q: 'The atmosphere is largely transparent to which radiation?', a: '<b>Short wave solar</b> radiation' },
      { id: 'i11', t: I, q: 'What absorbs near infrared radiation in the troposphere?', a: '<b>Water vapour, ozone</b> and other gases' },
      { id: 'i12', t: I, q: 'Why is the sky blue and the rising sun red?', a: '<b>Scattering</b> of light by very small suspended particles in the troposphere' },
      { id: 'i13', t: I, q: 'Insolation at the surface: tropics vs poles?', a: 'About <b>320 W/m²</b> vs about <b>70 W/m²</b>', fig: 'insol' },
      { id: 'i14', t: I, q: 'Where is insolation at its maximum? Why?', a: '<b>Subtropical deserts</b>, where cloudiness is least' },
      { id: 'i15', t: I, q: 'Does the equator receive more or less insolation than the tropics?', a: '<b>Less</b>', n: 'The exercise gives the reason: subtropical areas have less cloud cover than equatorial areas.' },
      { id: 'i16', t: I, q: 'At the same latitude, is insolation more over the continent or the ocean?', a: 'More over the <b>continent</b>' },
      { id: 'i17', t: I, q: 'Where is the sun overhead at noon on 21 June?', a: '<b>23½°N</b>, the Tropic of Cancer', n: 'From the chapter exercise.' },

      { id: 'h01', t: H, q: 'What is conduction?', a: 'Heat flowing from a <b>warmer to a cooler body in contact</b>', n: 'It is important in heating the lower layers of the atmosphere.', fig: 'transfer', hl: 'cond' },
      { id: 'h02', t: H, q: 'What is convection?', a: '<b>Vertical</b> heating: air in contact with the earth rises as currents', n: 'Convective transfer of energy is confined to the troposphere.', fig: 'transfer', hl: 'conv' },
      { id: 'h03', t: H, q: 'What is advection?', a: 'Transfer of heat through <b>horizontal</b> movement of air', fig: 'transfer', hl: 'adv' },
      { id: 'h04', t: H, q: 'Which matters more: horizontal or vertical movement of air?', a: '<b>Horizontal</b>', n: 'In the middle latitudes, most of the day and night variation in weather is caused by advection alone.' },
      { id: 'h05', t: H, q: 'The loo is the result of which process?', a: '<b>Advection</b>', n: 'A local wind of northern India in summer.', fig: 'transfer', hl: 'adv' },
      { id: 'h06', t: H, q: 'What is terrestrial radiation?', a: 'Energy radiated by the heated earth in <b>long wave</b> form' },
      { id: 'h07', t: H, q: 'How is the atmosphere mainly heated?', a: '<b>Indirectly, from below</b>, by long wave terrestrial radiation', n: 'It is absorbed by carbon dioxide and other greenhouse gases.' },
      { id: 'h08', t: H, q: 'What does Plank\'s law state?', a: 'The hotter a body, the <b>more energy</b> it radiates and the <b>shorter the wavelength</b>' },
      { id: 'h09', t: H, q: 'What is specific heat?', a: 'Energy needed to raise the temperature of <b>one gram</b> of a substance by <b>one Celsius</b>' },

      { id: 'b01', t: B, q: 'What is the albedo of the earth?', a: 'The <b>reflected</b> amount of radiation: 35 units out of 100', fig: 'budget', hl: 'alb' },
      { id: 'b02', t: B, q: 'How do the 35 reflected units break up?', a: '<b>27</b> from clouds, <b>2</b> from snow and ice, <b>6</b> scattered to space', fig: 'budget', hl: 'alb' },
      { id: 'b03', t: B, q: 'Of 100 units of insolation, how many are absorbed, and by what?', a: '<b>65</b>: 14 by the atmosphere, 51 by the earth\'s surface', fig: 'budget', hl: 'abs' },
      { id: 'b04', t: B, q: 'The earth radiates back 51 units. Where do they go?', a: '<b>17</b> directly to space, <b>34</b> absorbed by the atmosphere', fig: 'budget', hl: 'terr' },
      { id: 'b05', t: B, q: 'How do the 34 units absorbed by the atmosphere break up?', a: '<b>6</b> absorbed directly, <b>9</b> by convection and turbulence, <b>19</b> by latent heat of condensation', fig: 'budget', hl: 'terr' },
      { id: 'b06', t: B, q: 'How many units does the atmosphere radiate back to space?', a: '<b>48</b>: 14 from insolation plus 34 from terrestrial radiation', fig: 'budget', hl: 'out' },
      { id: 'b07', t: B, q: 'How does the heat budget balance?', a: '17 + 48 = <b>65 units out</b>, equal to the 65 absorbed', fig: 'budget', hl: 'out' },
      { id: 'b08', t: B, q: 'Between which latitudes is there a surplus of net radiation?', a: 'Between <b>40°N and 40°S</b>', n: 'Regions near the poles have a deficit.', fig: 'balance' },
      { id: 'b09', t: B, q: 'Why do the tropics not keep getting hotter?', a: 'The surplus heat is <b>redistributed towards the poles</b>', fig: 'balance', hl: 'move' },

      { id: 't01', t: M, q: 'Heat vs temperature?', a: 'Heat is the <b>molecular movement</b> of particles. Temperature is the <b>measure in degrees</b> of how hot or cold something is.' },
      { id: 't02', t: M, q: 'Which factors control temperature distribution? (5)', a: '<b>Latitude, altitude, distance from the sea</b>, air-mass circulation and ocean currents, local aspects' },
      { id: 't03', t: M, q: 'What is the normal lapse rate?', a: '<b>6.5°C per 1,000 m</b>', n: 'Chapter 7 states the same thing as 1°C per 165 m.' },
      { id: 't04', t: M, q: 'Why are places near sea level warmer than places higher up?', a: 'The atmosphere is heated <b>from below</b>, by terrestrial radiation' },
      { id: 't05', t: M, q: 'Land vs sea: which heats up and cools down faster?', a: '<b>Land</b>', n: 'So temperature varies less over the sea, and places near the sea have moderate temperatures.' },
      { id: 't06', t: M, q: 'What are isotherms?', a: 'Lines joining places of <b>equal temperature</b>' },
      { id: 't07', t: M, q: 'In January, how do isotherms bend in the northern hemisphere?', a: '<b>North over the ocean</b>, <b>south over the continent</b>', fig: 'isobend' },
      { id: 't08', t: M, q: 'Which currents keep the North Atlantic warm in January?', a: '<b>Gulf Stream</b> and <b>North Atlantic Drift</b>' },
      { id: 't09', t: M, q: 'Why are isotherms more regular in the southern hemisphere?', a: 'The <b>ocean dominates</b>, so they run nearly parallel to the latitudes', n: 'The land surface area is much larger in the northern hemisphere.' },
      { id: 't10', t: M, q: 'In January, along which southern latitudes do the 20°C, 10°C and 0°C isotherms run?', a: '<b>35°S, 45°S and 60°S</b>' },
      { id: 't11', t: M, q: 'Mean January temperature in the Eurasian continental interior?', a: '<b>Minus 18°C to minus 48°C</b>', n: 'Along 60°E it is minus 20°C at both 80°N and 50°N.' },
      { id: 't12', t: M, q: 'In July, where over land does temperature exceed 30°C?', a: '<b>Subtropical continental Asia</b>, along 30°N' },
      { id: 't13', t: M, q: 'What is the annual range of temperature?', a: 'Difference between the mean temperatures of the <b>warmest and coldest months</b>', n: 'From the chapter exercise.' },
      { id: 't14', t: M, q: 'Where is the annual range of temperature highest? How much?', a: 'Over <b>60°C</b>, in <b>north-eastern Eurasia</b>, due to continentality', fig: 'range' },
      { id: 't15', t: M, q: 'Where is the annual range of temperature least? How much?', a: '<b>3°C</b>, between <b>20°S and 15°N</b>', fig: 'range' },

      { id: 'v01', t: V, q: 'What is inversion of temperature?', a: 'The normal lapse rate is reversed: <b>temperature rises with height</b>', fig: 'inversion', hl: 'inv' },
      { id: 'v02', t: V, q: 'What conditions are ideal for an inversion? (3)', a: '<b>Long winter night, clear skies, still air</b>' },
      { id: 'v03', t: V, q: 'Where is temperature inversion normal throughout the year?', a: '<b>Polar areas</b>' },
      { id: 'v04', t: V, q: 'What does a surface inversion do to the lower atmosphere?', a: 'Promotes <b>stability</b>: smoke and dust collect beneath it, with dense morning fog in winter', n: 'It usually lasts a few hours, until the sun warms the earth.' },
      { id: 'v05', t: V, q: 'What is air drainage?', a: 'Cold, dense night air <b>flowing down slopes</b> and pooling in valley bottoms, with warm air above', fig: 'drainage' },
      { id: 'v06', t: V, q: 'How does air drainage help plants?', a: 'It protects them from <b>frost damage</b>', fig: 'drainage' },

      {"id": "p01", "t": "PYQ", "q": "True or false: in January in the northern hemisphere, isotherms bend equatorward over land and poleward over oceans, because the air over the oceans is warmer.", "a": "<b>Both true, and the reason explains it.</b>", "n": "UPSC 2025. Answer (a). Equatorward means south here, poleward means north.", "fig": "isobend"},
      {"id": "p02", "t": "PYQ", "q": "True or false: the atmosphere is heated more by incoming solar radiation than by terrestrial radiation.", "a": "<b>False.</b> It is heated mainly from below, by <b>terrestrial</b> radiation, which CO2 and other greenhouse gases absorb well.", "n": "UPSC 2024. Answer (d): this statement false, the greenhouse gas statement true."},
      {"id": "p03", "t": "PYQ", "q": "True or false: cold currents, the Gulf Stream and the North Atlantic Drift, make the North Atlantic colder in January.", "a": "<b>False.</b> Both are <b>warm</b> currents. They make the North Atlantic warmer, so the isotherms bend north.", "n": "UPSC 2024. Answer (a): only the statement on isotherms bending was correct.", "fig": "isobend"},
      {"id": "p04", "t": "PYQ", "q": "Is insolation at the equator about 10 times that at the poles? What largely absorbs infrared rays?", "a": "<b>No</b>: about 320 vs 70 W/m², roughly 4½ times. Infrared is absorbed largely by <b>water vapour</b> in the lower atmosphere.", "n": "UPSC 2023. Answer (c).", "fig": "insol"},
      {"id": "p05", "t": "PYQ", "q": "Why is the annual range of temperature higher in continental interiors than on coasts?", "a": "The <b>thermal difference between land and water</b>: land heats up and cools down faster.", "n": "UPSC 2013. Answer (a). The wrong options were altitude, strong winds and heavy rain in the interior.", "fig": "range"},
      {"id": "p06", "t": "PYQ", "q": "Why does temperature normally fall with height? (2)", "a": "The atmosphere is <b>heated from below</b>, by the earth’s surface, and the air is <b>less dense</b> higher up.", "n": "UPSC 2012. Answer (c). The wrong option claimed more moisture higher up; there is less."}
    ]
  });
})();

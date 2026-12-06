// Add a new project by adding one object here — nothing else needs to change.
// images: put files in /public/projects/<project-id>/ and list their paths here
//   starting with a forward slash, e.g. '/projects/mayrong/render.png'.
//   Do NOT use a local filesystem path (like C:\Users\...\image.png) — the
//   browser can't load that. The first image is used as the card preview.
//   All images appear in the click-through gallery. Leave the array empty
//   to show a placeholder.
// size: how many grid tiles this card takes up. A 1x1 tile is a fixed
//   27rem x 18rem (3:2 landscape ratio), sized so 3 tiles fill the
//   corkboard's width edge-to-edge on a normal 16:9 monitor. Options:
//   '1x1' (image-first — mostly image, just title + year below), '1x2'
//   (default — tall), '2x1' (wide), '2x2' (large), '2x3' (tall + wide).
//   '3x2' and '3x1' are wider than tall, so the image sits beside the
//   text instead of on top of it. The grid caps at 5 columns on wider
//   monitors — same fixed tile size, more of them per row.
// attachment: 'pin' (default — a pushpin) or 'tape' (a washi-tape strip
//   instead). Purely visual, doesn't affect layout.
export const projects = [
  {
    id: 'radar-display',
    title: 'Person-Detection Radar Display',
    tag: 'Embedded / Firmware',
    date: '2026',
    images: [], // e.g. ['/projects/radar-display/1.jpg', '/projects/radar-display/2.jpg']
    tools: ['Pico SDK', 'C', 'mmWave Radar', 'SPI TFT'],
    size: '1x2',
    summary:
      "A real-time radar display built on a Raspberry Pi Pico, pairing an HLK-LD2460 mmWave sensor with a 3.5\" ILI9486 SPI screen. Reverse-engineered the sensor's UART protocol from raw hex captures, wrote an interrupt-driven ring buffer to keep up with fast sweeps, and hand-rolled a no-framebuffer rendering pipeline (the Pico's 264KB RAM can't hold a full 480x320 buffer) that reblits from a background image to erase old target blips.",
    details:
      "The LD2460 talks over UART at 115200 baud in a custom framed protocol — 4-byte header, 4-byte footer, 2-byte little-endian length, then 4-byte per-target blocks (X/Y in 0.1m units). I captured raw traffic and reverse-engineered the framing by hand before writing a parser for it. \n\nOn the display side, the Pico's 264KB of RAM rules out a full 480x320 RGB565 framebuffer, so rendering works by tracking each target's last position and reblitting just the background at that spot to erase it, then drawing the new position — all through scanline-batched SPI writes rather than per-pixel transactions, which cut out visible tearing during fast sweeps. Getting the ILI9486 driver right also meant finding the correct power/VCOM/gamma register values by hand, since the panel was mislabeled online and generic init sequences produced washed-out colors.",
    links: [
      // { label: 'GitHub', href: 'https://github.com/yourusername/radar-display' },
    ],
    pinColor: 'var(--pin-red)',
    rotate: -1.5,
  },
  {
    id: 'fusion-360-project',
    title: '[Fusion 360 Project Name]',
    tag: 'Mechanical Design',
    date: '2026',
    images: [], // TODO: point at your own image, e.g. '/projects/fusion-360-project/render.png'
    tools: ['Fusion 360'],
    size: '1x2',
    summary:
      'Placeholder — drop in a couple sentences on what this part/assembly does, the design constraints you were working within, and any interesting manufacturing or fit considerations. A render or photo goes a long way here.',
    details:
      "Placeholder — this is the longer write-up shown in the click-through detail view. Talk through your design process: what problem you were solving, constraints (tolerances, material, print/machining method), iterations you went through, and what you'd do differently next time.",
    links: [],
    pinColor: 'var(--pin-blue)',
    rotate: 1,
  },
  {
    id: 'onshape-project',
    title: '[Onshape Project Name]',
    tag: 'CAD / Assembly',
    date: '2026',
    images: [],
    tools: ['Onshape'],
    size: '2x2',
    summary:
      'Placeholder — same idea: what it is, what problem it solves, and what was tricky about it. If it is part of a larger assembly, a quick exploded view screenshot works well as the pinned image.',
    details:
      'Placeholder — longer write-up for the detail view. If this is part of an assembly, explain how the pieces fit together, any interference/fit issues you solved, and link out to the public Onshape document if you have one.',
    links: [],
    pinColor: 'var(--trace-green)',
    rotate: -0.75,
  },
  {
    id: 'mayrong',
    title: "MAYRONG 'Nerf' Blaster",
    tag: 'CAD / Assembly',
    date: '2026',
    images: ['/projects/mayrong/render.png'],
    tools: ['Fusion 360'],
    size: '1x2',
    summary:
      "The smallest currently availible 'Nerf' compatible blaster capible of firing over 200 Feet Per Second, running on off-the-shelf components. This was purpose built to replace my preexsisting blaster designs as the culmination of everything I've learned about compact layout planning from my previous projects.",
    details:
      "One of my biggest struggles with this design was the inital layout of the blaster. There have been several iterations to get the form factor just right, with some of the iterations being their own fully-fledged designs. However, when it came to this project, I was foucused on shinking the form factor to the smallest possible size. This results in an unconventional layout, with the wires running along the outer surfaces of the blaster, rather than inside. I also used this oppurtunity to implement new features not typically seen in blasters of this size, such as a two stage trigger, and a modular accessory rail for batteries/ lights/ sensors/ etc. Overall, this project was a great learning experience, and I am proud of the final result.",
    links: [],
    pinColor: 'var(--trace-green)',
    rotate: -0.75,
  },
  {
    id: 'cameraball',
    title: 'Throwable Survey Camera',
    tag: 'CAD / Assembly',
    date: '2026',
    images: ['/projects/cameraball/render.png'], // put render.png in public/projects/cameraball/
    tools: ['Fusion 360'],
    size: '1x2',
    summary:
      'A compact, throwable camera designed for surveying. Utilizes a combination of technical materials and a compliant design for durability when thrown.',
    details:
      'The Throwable Survey Camera was developed to provide a reliable and portable solution for capturing aerial footage in challenging environments. The design focuses on durability and ease of use, with a robust build that can withstand harsh conditions. The camera features a high-resolution sensor and advanced stabilization technology to ensure crisp, stable video output.',
    links: [],
    pinColor: 'var(--trace-green)',
    rotate: -0.75,
  },
  {
    id: 'backrig',
    title: 'Back-Mounted Alert Rig',
    tag: 'CAD / Assembly',
    date: '2026',
    images: ['/projects/backrig/render.png'], // put render.png in public/projects/backrig/
    tools: ['Fusion 360'],
    size: '1x2',
    summary:
      'A compact, throwable camera designed for surveying. Utilizes a combination of technical materials and a compliant design for durability when thrown.',
    details:
      'The Throwable Survey Camera was developed to provide a reliable and portable solution for capturing aerial footage in challenging environments. The design focuses on durability and ease of use, with a robust build that can withstand harsh conditions. The camera features a high-resolution sensor and advanced stabilization technology to ensure crisp, stable video output.',
    links: [],
    pinColor: 'var(--trace-green)',
    rotate: -0.75,
  },
];

export const skills = [
  'C / C++',
  'Embedded Systems',
  'Firmware',
  'Fusion 360',
  'Onshape',
  'SPI / UART / I2C',
  'PCB Bring-up',
  'Python',
  'Git',
];

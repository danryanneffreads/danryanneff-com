export const artwork = {
  lake: { title: 'Mist on the lake', image: '/images/lake-mist.webp', alt: 'A band of mist floats between a dark tree line and its reflection in peach-colored water', width: 1800, height: 2400 },
  lily: { title: 'Water lily', image: '/images/water-lily.webp', alt: 'Peach petals radiate from the yellow center of a water lily among overlapping green pads', width: 1200, height: 1600 },
  path: { title: 'Woodland path', image: '/images/woodland-path.webp', alt: 'A path curves through sunlit woods carpeted with pale blue flowers', width: 900, height: 1200 },
  loops: { title: 'Orange Loops', image: '/images/orange-loops.webp', alt: 'Intricate orange and gold loops woven through a rectangular design of deep green, red, and turquoise geometric patterns', width: 1600, height: 900 },
  cosmic: { title: 'Cosmic Knotwork Door', image: '/images/cosmic-knotwork-door.webp', alt: 'A glowing orange knotwork door standing in a meadow under a sunset sky', width: 1024, height: 1024 },
  desert: { title: 'Knotwork Door in Desert', image: '/images/knotwork-door-in-desert.webp', alt: 'An ornate door with bright orange interlacing and a turquoise center set against a dramatic desert sky', width: 1024, height: 1024 },
  breath: { title: 'Breath Mandala Door', image: '/images/breath-mandala-door.webp', alt: 'A pale blue mandala door emerging from soft mist on a white background', width: 1024, height: 1024 },
  circles: { title: 'Subtle Circles', image: '/images/SubtleCircles.webp', alt: 'Delicate geometrical circles, finely drawn lines and small dots on a warm ivory ground', width: 1600, height: 842 },
  planets: { title: 'Blue & Orange Dot Planets', image: '/images/blue-orange-dot-planets.webp', alt: 'Blue and gold circles suspended in a network of fine golden lines against deep teal', width: 1000, height: 526 },
  brilliant: { title: 'Square Brilliant', image: '/images/square-brilliant.webp', alt: 'Woven, vivid orange and turquoise floral-like knotwork framed with gold on a dark ground', width: 1000, height: 1000 },
  golden: { title: 'Square Golden', image: '/images/square-golden.webp', alt: 'An opulent square of golden interlacing in red, orange and dark green', width: 1000, height: 1000 },
  marble: { title: 'Blue Marble Texture', image: '/images/BlueMarbleTexture.webp', alt: 'Dark blue and turquoise organic marbling interrupted by veins of orange and gold', width: 1000, height: 526 },
  rose: { title: 'Saffron Rose Window', image: '/images/mandala-saffron-rose-window-660.webp', alt: 'A stained-glass-like geometric mandala of yellow, orange, deep blue and black', width: 660, height: 660 },
};
export type Artwork = typeof artwork[keyof typeof artwork];

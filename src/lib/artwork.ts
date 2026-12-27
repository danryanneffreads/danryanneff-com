export const artwork = {
  loops: { title: 'Orange Loops', image: '/images/orange-loops.webp', alt: 'Intricate orange and gold loops woven through a rectangular design of deep green, red, and turquoise geometric patterns', width: 1600, height: 900 },
  cosmic: { title: 'Cosmic Knotwork Door', image: '/images/cosmic-knotwork-door.webp', alt: 'A glowing orange knotwork door standing in a meadow under a sunset sky', width: 1024, height: 1024 },
  desert: { title: 'Knotwork Door in Desert', image: '/images/knotwork-door-in-desert.webp', alt: 'An ornate door with bright orange interlacing and a turquoise center set against a dramatic desert sky', width: 1024, height: 1024 },
  breath: { title: 'Breath Mandala Door', image: '/images/breath-mandala-door.webp', alt: 'A pale blue mandala door emerging from soft mist on a white background', width: 1024, height: 1024 },
  circles: { title: 'Subtle Circles', image: '/images/SubtleCircles.webp', alt: 'Delicate geometrical circles, finely drawn lines and small dots on a warm ivory ground', width: 1600, height: 842 },
  planets: { title: 'Blue & Orange Dot Planets', image: '/images/blue-orange-dot-planets.webp', alt: 'Blue and gold circles suspended in a network of fine golden lines against deep teal', width: 1000, height: 526 },
};
export type Artwork = typeof artwork[keyof typeof artwork];

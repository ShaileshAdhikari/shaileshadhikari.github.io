// Crops the original photos in src/assets/ (git-ignored) to 4:5 copies in src/assets/portraits/.
// The copies carry no metadata, so camera and GPS data never reach the public repository.
import sharp from 'sharp';

const crops = [
  ['portrait1.jpg', '1-temple.jpg', { left: 0, top: 0, width: 1520, height: 1900 }],
  ['portrait2.jpg', '2-suit.jpg', { left: 930, top: 430, width: 2160, height: 2700 }],
  ['portrait3.jpg', '3-pond.jpg', { left: 920, top: 470, width: 1612, height: 2015 }],
  ['portrait4.jpg', '4-hillside.jpg', { left: 403, top: 1300, width: 1792, height: 2240 }],
  ['protrait5.jpg', '5-sky.jpg', { left: 0, top: 60, width: 720, height: 900 }],
];

for (const [from, to, area] of crops) {
  await sharp(`src/assets/${from}`)
    .extract(area)
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`src/assets/portraits/${to}`);
}

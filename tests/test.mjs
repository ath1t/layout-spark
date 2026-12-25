// Layout Spark tests: SVG text-fit bounds + escaping. Run: node tests/test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

// Extract the pure fit helpers shipped in index.html and evaluate only those.
const pure = html.match(/\/\/ <pure-fit>([\s\S]*?)\/\/ <\/pure-fit>/);
assert(pure, 'pure-fit section present');
const { wrapText, fitText } = new Function(`${pure[1]}; return { wrapText, fitText };`)();

// Watermark / identity
assert(html.includes('Developed by Thio © 2026'), 'preview watermark');
assert(html.includes('DEVELOPED BY THIO © 2026'), 'SVG watermark');
assert(!/htun/i.test(html), 'no full name anywhere');

// Escaping helpers present and used for export text
assert(html.includes('escapeXml(line)'), 'SVG text escaped');
assert(html.includes('escapeHtml(copy.brand'), 'preview text escaped');

// Fit: long text in every format's box shapes, incl. narrow/rotated-style boxes.
// Box = [widthPct, heightPct]; canvas 1000 wide, heights per format.
const formats = { poster: 1250, square: 1000, story: 1778 };
const boxes = [
  [94, 23], [27, 14], [32, 7], [19, 23], [55, 43], [26, 44], [86, 5], [20, 15]
];
const samples = [
  ['HELLO@VERYLONGDOMAIN.STUDIO / @VERYLONGHANDLE123', 20],
  ['MAKE SPACE FOR REALLY GOOD IDEAS EVERY SINGLE DAY', 70],
  ['YOUR EXTREMELY LONG PRODUCT NAME HERE', 60],
  ['SUPERCALIFRAGILISTICEXPIALIDOCIOUSBRAND', 55],
  ['ELEMENT 1', 14],
  ['A', 70],
  ['', 20]
];
let checks = 0;
for (const [format, svgHeight] of Object.entries(formats)) {
  for (const [wPct, hPct] of boxes) {
    const boxW = wPct * 10;
    const boxH = hPct * svgHeight / 100;
    for (const [text, base] of samples) {
      const { lines, fontSize } = fitText(text, boxW, boxH, base);
      assert(fontSize >= 7 && fontSize <= base, `font size sane ${format}`);
      const widest = Math.max(...lines.map(l => l.length)) * fontSize * 0.64;
      assert(widest <= Math.max(20, boxW - 24) + 0.01,
        `width fits ${format} box ${wPct}x${hPct} "${text.slice(0, 24)}" widest=${widest.toFixed(1)} avail=${boxW - 24}`);
      const totalH = lines.length * fontSize * 1.02;
      // Height may exceed only at the 7px floor in the shortest boxes.
      assert(totalH <= Math.max(16, boxH - 24) + 0.01 || fontSize === 7,
        `height fits ${format} box ${wPct}x${hPct} "${text.slice(0, 24)}"`);
      assert(lines.join(' ').replace(/\s+/g, '') === text.replace(/\s+/g, ''),
        'no characters lost in wrapping');
      checks++;
    }
  }
}

// wrapText basics
assert.deepEqual(wrapText('one two three', 7), ['one two', 'three']);
assert.deepEqual(wrapText('', 5), ['']);
assert(wrapText('abcdefghij', 4).join('') === 'abcdefghij');

console.log(`ok - ${checks} fit checks across ${Object.keys(formats).length} formats, watermark + escaping verified`);

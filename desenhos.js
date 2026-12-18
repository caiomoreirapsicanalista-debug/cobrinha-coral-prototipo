// Matrizes do jogo original e ícones Lucide (licença em assets/lucide.txt).
const MAPA = [
    '##########....##########', '#......................#',
    '#...............#......#', '#...####........#......#',
    '#......#...##...####...#', '.......#................',
    '........................', '........................',
    '#..................#...#', '#...#####..#.......#...#',
    '#...#..........#####...#', '#...#..................#',
    '#......................#', '##########....##########'
  ];
const CABECA = [
    '..kkkkkk.....', '.kkrrrrrkk...', 'kkrrrrrrrrkk.',
    'krrrkwwkrrrkk', 'krrrkkkkrrrrk', 'krrrrrrrrrrrk',
    '.krrrrrrrkkkk', '..kkkkkkkk...'
  ];
const LEAO = [
    '......kkkkkk......',
    '..kk.krrrrrrk.kk..',
    '.kggkkroooorkkggk.',
    '.kgorkooggookrogk.',
    '..kkrroggggorrkk..',
    '.kroggggggggggork.',
    'krrgkkggggggkkgrrk',
    '.krogkggggggkgork.',
    'krrggggllllggggrrk',
    'kroglllkkkklllgork',
    '.krrglllkklllgrrk.',
    'krrrogkllllkgorrrk',
    '.krroogkkkkgoorrk.',
    '..krroggggggorrk..',
    '..kkrroroororrkk..',
    '....kkrrrrrrkk....',
    '......kkrrkk......',
    '........kk........',
  ];
const ICONES = {
  "Gamepad2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>",
  "CircleHelp": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>",
  "Trophy": "<path d=\"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978\"/><path d=\"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978\"/><path d=\"M18 9h1.5a1 1 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6 9H4.5a1 1 0 0 1 0-5H6\"/>",
  "Pointer": "<path d=\"M22 14a8 8 0 0 1-8 8\"/><path d=\"M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/><path d=\"M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1\"/><path d=\"M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10\"/><path d=\"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>",
  "ArrowLeftRight": "<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>",
  "Play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>",
  "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
  "Pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>",
  "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
  "RotateCcw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>",
  "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
  "ArrowLeft": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>"
};

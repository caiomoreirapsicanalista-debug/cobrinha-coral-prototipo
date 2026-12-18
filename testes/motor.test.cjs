'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { createGame, setMaze, tick, turn } = require('../motor.js');

// desenhos.js declara MAPA como constante para o navegador, sem exportá-la.
const desenhos = readFileSync(join(__dirname, '../desenhos.js'), 'utf8');
const mapa = runInNewContext(desenhos + '\nMAPA');
const primeiraLivre = () => 0;
const indice = ({ x, y }) => y * 24 + x;
setMaze(mapa);

// Posição preparada por configure() no wireframe para comparar os dois modos.
function partidaInicial(modo) {
  const jogo = createGame(modo, primeiraLivre);
  jogo.body = [[11, 6], [10, 6], [9, 6], [9, 7], [9, 8], [8, 8], [7, 8]]
    .map(([x, y]) => ({ x, y }));
  jogo.food = { x: 17, y: 6 };
  return jogo;
}

function andar(jogo, direcao, passos = 1) {
  turn(jogo, direcao);
  for (let i = 0; i < passos; i++) tick(jogo, primeiraLivre);
}

function verificarFim(jogo, resultado) {
  assert.equal(jogo.status, resultado);
  const fim = structuredClone(jogo);
  turn(jogo, ['up', 'down'].includes(jogo.direction) ? 'left' : 'up');
  tick(jogo, primeiraLivre);
  assert.deepEqual(jogo, fim);
}

test('o campo é livre e o labirinto usa as 87 paredes do desenho de 24 × 14', () => {
  assert.equal(createGame('open', primeiraLivre).walls.size, 0);
  const { walls } = createGame('maze', primeiraLivre);
  assert.equal(walls.size, 87);
  mapa.forEach((linha, y) => {
    for (let x = 0; x < 24; x++) {
      assert.equal(walls.has(indice({ x, y })), linha[x] === '#', `casa ${x},${y}`);
    }
  });
});

for (const modo of ['open', 'maze']) {
  test(`${modo} começa com sete casas, placar zerado e saída livre para a direita`, () => {
    const jogo = createGame(modo, primeiraLivre);
    assert.equal(jogo.status, 'playing');
    assert.equal(jogo.score, 0);
    assert.equal(jogo.direction, 'right');
    assert.equal(jogo.body.length, 7);
    assert.equal(new Set(jogo.body.map(indice)).size, 7);
    assert.ok(jogo.body.every(p => !jogo.walls.has(indice(p))));
    tick(jogo, primeiraLivre);
    tick(jogo, primeiraLivre);
    assert.deepEqual(jogo.body[0], { x: 11, y: 7 });
    assert.equal(jogo.status, 'playing');
  });

  test(`${modo} permite sortear o leão em cada casa livre e só nelas`, () => {
    const { walls, body } = createGame(modo, primeiraLivre);
    const ocupadas = new Set([...walls, ...body.map(indice)]);
    const livres = 24 * 14 - ocupadas.size;
    const sorteadas = new Set();
    for (let i = 0; i < livres; i++) {
      const { food } = createGame(modo, () => (i + 0.5) / livres);
      assert.ok(food.x >= 0 && food.x < 24 && food.y >= 0 && food.y < 14);
      assert.ok(!ocupadas.has(indice(food)));
      sorteadas.add(indice(food));
    }
    assert.equal(sorteadas.size, livres);
  });

  test(`${modo} captura o primeiro leão no sexto passo e cresce uma casa`, () => {
    const jogo = partidaInicial(modo);
    assert.ok(jogo.body.every(p => !jogo.walls.has(indice(p))));
    andar(jogo, 'right', 5);
    assert.equal(jogo.score, 0);
    assert.equal(jogo.body.length, 7);
    const alvo = jogo.food;
    tick(jogo, primeiraLivre);
    assert.deepEqual(jogo.body[0], alvo);
    assert.equal(jogo.score, 1);
    assert.equal(jogo.body.length, 8);
    assert.ok(!jogo.walls.has(indice(jogo.food)));
    assert.ok(!jogo.body.some(p => indice(p) === indice(jogo.food)));
    tick(jogo, primeiraLivre);
    assert.equal(jogo.score, 1);
    assert.equal(jogo.body.length, 8);
  });

  test(`${modo} atravessa as quatro bordas nas passagens livres`, () => {
    for (const [direcao, passos, x, y] of [
      ['right', 15, 0, 7], ['left', 10, 23, 6],
      ['up', 8, 13, 13], ['down', 7, 13, 0]
    ]) {
      const jogo = createGame(modo, primeiraLivre);
      if (direcao === 'left') andar(jogo, 'up');
      if (direcao === 'up' || direcao === 'down') andar(jogo, 'right', 4);
      andar(jogo, direcao, passos);
      assert.equal(jogo.status, 'playing', direcao);
      assert.deepEqual(jogo.body[0], { x, y }, direcao);
    }
  });
}

test('uma curva por passo, sem marcha a ré, repetições ou comandos desconhecidos', () => {
  const jogo = createGame('open', primeiraLivre);
  for (const comando of ['left', 'right', 'toString', 'diagonal']) turn(jogo, comando);
  assert.equal(jogo.direction, 'right');
  turn(jogo, 'up');
  turn(jogo, 'left');
  tick(jogo, primeiraLivre);
  assert.deepEqual(jogo.body[0], { x: 9, y: 6 });
  andar(jogo, 'left');
  assert.deepEqual(jogo.body[0], { x: 8, y: 6 });
});

test('a parede acima da saída encerra só o labirinto e reiniciar limpa a derrota', () => {
  const labirinto = partidaInicial('maze');
  const campo = partidaInicial('open');
  andar(labirinto, 'up', 2);
  andar(campo, 'up', 2);
  verificarFim(labirinto, 'lost');
  assert.deepEqual(labirinto.body[0], { x: 11, y: 5 });
  assert.equal(campo.status, 'playing');
  assert.deepEqual(campo.body[0], { x: 11, y: 4 });
  const nova = partidaInicial('maze');
  assert.equal(nova.status, 'playing');
  assert.equal(nova.score, 0);
  assert.notEqual(nova.walls, labirinto.walls);
});

test('entrar no próprio corpo encerra a partida', () => {
  const jogo = createGame('open', primeiraLivre);
  for (const direcao of ['up', 'left', 'down']) andar(jogo, direcao);
  verificarFim(jogo, 'lost');
});

test('é permitido ocupar a casa que a cauda libera no mesmo passo', () => {
  const jogo = partidaInicial('open');
  andar(jogo, 'right', 6);
  andar(jogo, 'up', 2);
  andar(jogo, 'left', 2);
  andar(jogo, 'down');
  const cauda = jogo.body.at(-1);
  tick(jogo, primeiraLivre);
  assert.deepEqual(jogo.body[0], cauda);
  assert.equal(jogo.status, 'playing');
  assert.equal(jogo.body.length, 8);
});

test('um mapa inválido ou sem saída não substitui o último labirinto válido', () => {
  const antes = createGame('maze', primeiraLivre);
  assert.throws(() => setMaze(mapa.slice(1)), RangeError);
  assert.throws(() => setMaze(['curta', ...mapa.slice(1)]), RangeError);
  assert.throws(() => setMaze(Array(14).fill('#'.repeat(24))), RangeError);
  assert.deepEqual(createGame('maze', primeiraLivre), antes);
});

test('preencher a última casa livre dá vitória e congela a pontuação', t => {
  // Corredor de nove casas para terminar uma partida completa em dois passos.
  const corredor = Array(14).fill('#'.repeat(24));
  corredor[7] = '###.........############';
  t.after(() => setMaze(mapa));
  setMaze(corredor);
  const jogo = createGame('maze', primeiraLivre);
  tick(jogo, primeiraLivre);
  assert.equal(jogo.status, 'playing');
  assert.equal(jogo.score, 1);
  tick(jogo, primeiraLivre);
  verificarFim(jogo, 'won');
  assert.equal(jogo.score, 2);
  assert.equal(jogo.body.length, 9);
  assert.equal(jogo.food, null);
});

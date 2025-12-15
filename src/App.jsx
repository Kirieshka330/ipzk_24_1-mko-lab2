import { useState } from 'react';

/* ===== Custom Hooks ===== */

function usePage() {
  const [page, setPage] = useState('start');
  return {
    page,
    start: () => setPage('start'),
    game: () => setPage('game'),
    result: () => setPage('result'),
  };
}

function usePuzzle() {
  const initial = [...Array(15).keys()].map(n => n + 1).concat(null);
  const [tiles, setTiles] = useState(initial);
  const [moves, setMoves] = useState(0);

  const moveTile = (index) => {
    const empty = tiles.indexOf(null);
    const valid = [empty-1, empty+1, empty-4, empty+4];
    if (!valid.includes(index)) return;

    const copy = [...tiles];
    copy[empty] = tiles[index];
    copy[index] = null;

    setTiles(copy);
    setMoves(m => m + 1);
  };

  const reset = () => {
    setTiles(initial);
    setMoves(0);
  };

  const solved = tiles.every((t, i) => i === 15 ? t === null : t === i + 1);

  return { tiles, moves, moveTile, reset, solved };
}

/* ===== UI ===== */

const Button = ({ children, onClick }) => (
  <button style={styles.button} onClick={onClick}>{children}</button>
);

const Layout = ({ title, children }) => (
  <div style={styles.page}>
    <h1>{title}</h1>
    {children}
  </div>
);

/* ===== Pages ===== */

const StartPage = ({ onStart }) => (
  <Layout title="П’ятнашки">
    <Button onClick={onStart}>Почати гру</Button>
  </Layout>
);

const GamePage = ({ puzzle, onFinish }) => (
  <Layout title="Гра">
    <div style={styles.board}>
      {puzzle.tiles.map((t, i) => (
        <div key={i} style={styles.tile} onClick={() => puzzle.moveTile(i)}>
          {t}
        </div>
      ))}
    </div>
    <p>Ходів: {puzzle.moves}</p>
    {puzzle.solved && <Button onClick={onFinish}>Завершити</Button>}
  </Layout>
);

const ResultPage = ({ moves, onRestart }) => (
  <Layout title="Результат">
    <p>Ходів: {moves}</p>
    <Button onClick={onRestart}>Заново</Button>
  </Layout>
);

/* ===== App ===== */

export default function App() {
  const page = usePage();
  const puzzle = usePuzzle();

  if (page.page === 'start') return <StartPage onStart={page.game} />;
  if (page.page === 'game') return <GamePage puzzle={puzzle} onFinish={page.result} />;

  return (
    <ResultPage
      moves={puzzle.moves}
      onRestart={() => {
        puzzle.reset();
        page.start();
      }}
    />
  );
}

/* ===== Styles ===== */

const styles = {
  page: { background:'#fff', padding:20, borderRadius:10, textAlign:'center' },
  board: { display:'grid', gridTemplateColumns:'repeat(4,60px)', gap:6, justifyContent:'center' },
  tile: { width:60, height:60, background:'#ddd', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' },
  button: { padding:'10px 15px', cursor:'pointer' }
};
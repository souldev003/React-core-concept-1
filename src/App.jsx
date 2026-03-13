import "./App.css";
import ToDo from "./todo.jsx";

function App() {
  const players = [
    { name: "Maxwell", score: "12560" },
    { name: "Mac", score: "10200" },
    { name: "Map", score: "9500" },
    { name: "Mav", score: "11000" },
  ];

  return (
    <div className="container">
      <h1 className="title">Dashboard</h1>

      <section>
        <h2 className="section-title">Top Players</h2>
        <div className="grid-layout">
          {players.map((p, index) => (
            <Player key={index} name={p.name} score={p.score} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Tasks</h2>
        <div className="todo-list">
          <ToDo isDone={false} tasks="Work on React UI" />
          <ToDo isDone={true} tasks="Learn Props" />
        </div>
      </section>
    </div>
  );
}

function Player({ name, score }) {
  return (
    <div className="player-card">
      <div className="avatar">{name[0]}</div>
      <h3>{name}</h3>
      <p>
        Score: <span>{score}</span>
      </p>
    </div>
  );
}

export default App;

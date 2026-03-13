export default function ToDo({ tasks, isDone }) {
  return (
    <div
      style={{
        padding: "10px",
        margin: "5px 0",
        borderBottom: "1px solid #444",
        display: "flex",
        alignItems: "center",
      }}
    >
      <input type="checkbox" checked={isDone} readOnly />
      <span
        style={{
          marginLeft: "10px",
          textDecoration: isDone ? "line-through" : "none",
          color: isDone ? "#888" : "#fff",
        }}
      >
        {tasks}
      </span>
    </div>
  );
}

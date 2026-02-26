import React from "react";
import Remove from "./components/Remove";
import Add from "./components/Add";
import CheckText from "./components/CheckText"

function App() {
  const [input, setInput] = React.useState("");
  const [item, setItem] = React.useState([]);

  const items = item.map((item, index) => (
    <div className="item" key={index}>
      <div className="div">
        <input type="checkbox" checked={item.checked} onChange={() => CheckText(index,setItem)} />
        {item.checked ? <del>{item.text}</del> : <span>{item.text}</span>}
      </div>
      <button
        type="button" className="delete" onClick={() => Remove(index, setItem)}>
        <ion-icon name="trash"></ion-icon>
      </button>
    </div>
  ));

  return (
    <div className="container">
      <span id="todos">To-dos</span>

      <form action="" onSubmit={(e) => e.preventDefault()}>
        <div className="nav">
          <input
            type="text"
            className="navText"
            placeholder="Add todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="button" className="icon" onClick={() => Add(input, setInput, setItem)}>
            +
          </button>
        </div>

        <div className="list">{items}</div>
      </form>
    </div>
  );
}
export default App;

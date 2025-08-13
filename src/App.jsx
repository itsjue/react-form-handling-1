import { useState } from "react";
import "./App.css";

function App() {

  const [display,setDisplay] = useState("Greeting Message")
  const [message,setMessage] = useState("")
  

  return (
    <div className="App">
      <div className="greeting-container">{display}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" onChange={e=>setMessage(e.target.value)} type="text" />
      </div>
      <div className="buttons">
        <button onClick={e=>setDisplay(message)}>Update text</button>
      </div>
    </div>
  );
}

export default App;

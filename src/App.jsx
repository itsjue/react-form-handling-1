import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [inputMessage, setInputMessage] = useState("");


  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={inputMessage} onChange={(event) => setInputMessage(event.target.value)} />
      </div>

      <div className="buttons">
        <button onClick={() => setGreetingMessage(inputMessage)}>Update text</button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import "./App.css";


export default function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkNumber = () => {
    if (number === "") {
      setResult("Please enter a number.");
      return;
    }
    if (isNaN(number)) {
      setResult("Not a valid number!");
      return;
    }

    if (Number(number) % 2 === 0) {
      setResult(`The number ${number} is even!`);
    } else {
      setResult(`Oops, ${number} is odd!`);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Even or Odd Checker</h1>
        <input
          type="text"
          name="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
          className="input"
        />
        <button onClick={checkNumber} className="btn">
          Check
        </button>
        {result && <p className="result">{result}</p>}
      </div>
    </div>
  );
}
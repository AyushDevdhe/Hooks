import React, {useState} from 'react';
import './App.css';

function App() {

  // let color = "Red";

  const [color, setColor] = useState("Red!");
  const changeColor = () =>{
    setColor("Blue!");
  }
  return (
    <div className="App">
      <h1>My Favourite Color is {color}</h1>

      <button onClick={changeColor}>Blue</button>
    </div>
  );
}

export default App;

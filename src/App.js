import React, {useState} from 'react';
import './App.css';

function App() {

  // const[brand, setBrand] = useState("Ferrari");
  // const[model, setModel] = useState("Roma");
  // const[year, setYear] = useState("2023");
  // const[color, setColor] = useState("Red");


  const [car, setCar] = useState({
    brand: "Ferrari",
    model: "Roma",
    year: "2023",
    color: "Red",
  });


  const setDetails = () =>{
    // setCar({color: "Blue"}); //This is replace all 4 obj with a single blue i.e other objects will disappear
    
    setCar((prev) => {
      return {...prev, color: "Blue"}
    })
  }
  return (
    <div className="App">
      <h1>My {car.brand}</h1>

      <p>It is a {car.color} {car.model} from {car.year}</p>

      <button onClick={setDetails}>Blue</button>
    </div>
  );
}

export default App;

import React, {useState} from 'react';
import './App.css';

function App() {

  const[count, setCount] = useState(0);
 
  const increaseCount = () =>{
    setCount(prev => {return prev + 1});
    setCount(prev => {return prev + 1;});
    setCount(prev => {return prev + 1;});
    setCount(prev => {return prev + 1;}); 
  }
  
  return (
    <div className="App">
      <h1>Count: {count}</h1>

      <button onClick={increaseCount}>Increase By 4</button>
    </div>
  );
}

export default App;

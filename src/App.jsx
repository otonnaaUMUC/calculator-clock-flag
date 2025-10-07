import React from 'react';
import Calculator from './Components/Calculator';
import Clock from './Components/ClockComponent';
import AmericanFlag from './Components/AmericanFlagComponent';  
import './App.css';

const App = () => {
  return (
   <div className="container">   
   <br></br>
    <center><label className='fancy-label'>Calculator App</label></center>    
    <div className="App">
      <Calculator />
    </div>
    <hr>
    </hr>
    <br></br>
    <center><label className='fancy-label'>Clock App</label></center>   
    <div className="App">
      <Clock />
    </div>
    <br>
    </br>
    <hr></hr>
    <br>
    </br>
 <center><label className="fancy-label">American Flag App</label></center>    
    <div className ="App">
      <AmericanFlag />
    </div>
    <hr></hr>
  </div>
  );
};

export default App;

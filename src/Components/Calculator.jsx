import React , { useState } from "react";
import './calculator.style.css';
const Calculator = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');


    const handleClick = (value) => {
        setInput(input + value);
    };

    const handleClear = () => {
        setInput('');
        setResult('');
    };

    const handleCalculate = () => {
        try {
            setResult(eval(input));
        } catch (error) {
            setResult('Error');
        }
    };

    return (
        <div className="calculator">
            <div className="display">
                <input type="text" value={input} readOnly />
                <div className="result">  {result} </div>
            </div> 
            <div className="buttons">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, '+', '-', '*', '/'].map((item) => (
                  <button key={item} onClick={() => handleClick(item.toString())}>{item}</button>
                ))}
                <button onClick={handleClear}>C</button>
                <button onClick={handleCalculate}>=</button>
            </div>
        </div>
    );  
};  

export default Calculator;   



import { useState } from 'react'
import './App.css'

function App() {

  // usetate Value
const [height,setHeight] = useState("");
const [weight,setWeight] = useState("");
const [bmi , setBmi] = useState(null);
const [bmiStatus,setBmiStatus] = useState("");

const CalculateBmi = () => {
  if(height&&weight){
    const heightInMeter = height / 100 ;
    const bmiValue = weight / (heightInMeter*heightInMeter)
    setBmi (bmiValue.toFixed(2));

    if(bmiValue<=18.5){
      setBmiStatus("UnderWeight");
    }

    else if(bmiValue>18.5){
      setBmiStatus("OverWeight")
    }

   

  }

  else{
    setBmi (null);
    setBmiStatus("");
  }

  
}

  return (
    <>
      <div className="bmi-Calculator">
        <div className='box'></div>
        <div className='data'>
          <h1>BMI Calculator</h1>
          <div className='input-Container'>
            <label htmlFor='height'>
              Height (CM)
            </label>
            <input type='text' value={height} onChange={(e)=> setHeight(e.target.value)} id='height' />

            <label htmlFor='weight'>
              weight (Kg)
            </label>
            <input type='text' value={weight} onChange={(e)=> setWeight(e.target.value)} id='weight' />
          </div>
          <button onClick={CalculateBmi}>Calculate BMI</button>
         {bmi !== null && (
           <div className='result'>
           <p>Your BMI is : 30</p>
           <p>Status : Over Weight</p>
         </div>
         )}
        </div>








      </div>

    </>
  )
}

export default App
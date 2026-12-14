// import {useState} from 'react'
// import './App.css'

// export default function HexColor(){
//     const[color,setColor] = useState("#ffffff")

//     return (
//         <div className='container'>
//             <p className='text'>Choose Color : </p>
//             <input
//             className='input'
//              type='color'
//              value={color}
//              onChange={(e)=>{setColor(e.target.value)}}
//             />
//             <div className='result'>{color}</div>
//         </div>
//     )
// }









import { useState } from 'react';
import './App.css';

export default function HexColor() {
  const [color, setColor] = useState("#ffffff");

  return (
    <div className='container'>
        <div style={{display:"flex", alignItems:'center'}}>
            <p className='text'>Choose Color : </p>
            <input
                className='input'
                type='color'
                value={color}
                onChange={(e) => { setColor(e.target.value); }}
            />
        </div>
      <div className='result'>{color}</div>
    </div>
  );
}

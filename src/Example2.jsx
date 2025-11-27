// 2️⃣ Use useState to create a counter
//Create a counter with + and – buttons using useState.
import React, { useState } from 'react'

function Example2() {
    const [count,setcount]=useState(0)
    
    function result(){
      setcount (count+1) 
    }
    function click(){
       setcount(count-1)
    }
  return (
    <div>
        <h1>value:{count}</h1>
      <button onClick={result}>+</button>
      <button onClick={click}>-</button>
    </div>
  )
}

export default Example2



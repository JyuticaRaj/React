// 3️⃣ Show input value on screen
//Create an input field and display the typed value below it using useState.
import React, { useState } from 'react'

function Example3() {
    const [value,setvalue]=useState("")

    function change(e){
       setvalue (e.target.value)
    }
  return (
    <div>
        <h2>Welcome</h2>
      <input type='txt'value={value} onChange={change} placeholder='enter name'/>
       <h3>Typed Value: {value}</h3>
    </div>
  )
}

export default Example3

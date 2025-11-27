//4️⃣ Toggle text (show/hide)
//Create a button that toggles between “Show” and “Hide”.


import React, { useState } from 'react'


function Example4() {
    const[show,setshow]=useState(true)
    function butn(){
        setshow(!show)
    }
  return (
    <div>
      <h1> Toggle text </h1>
      <button onClick={butn}>clicke</button>
      {show ?"show":"Hide"}
      {show && <h2>Haii Good Morning</h2>}
    </div>
  )
}

export default Example4

// 6️⃣ Pass data from parent to child using props
//Send a message from Parent component to Child component and display it



import React, { useState } from 'react'

function Example5() {
    const [msg, setmsg] = useState("Jyuti")

    function child(props) {
        return <h2>{props.msg}</h2>
    }

    return (
        <div>
            {child({ msg: msg })}
        </div>
    )
}

export default Example5




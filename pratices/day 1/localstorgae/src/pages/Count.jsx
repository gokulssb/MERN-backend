import React, { useState } from 'react'

const Count = () => {
 const[count,seCount] = useState(0)


const handleClicke =()=>{

seCount((p)=>(p+1))

}

return (
<>

<h1>{count}</h1>
<button onClick={handleClicke}>count</button>


</>  )
}

export default Count
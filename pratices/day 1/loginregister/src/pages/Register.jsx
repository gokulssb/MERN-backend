import { useState } from "react"
import { useNavigate } from "react-router-dom"

const Register = () => {
    const navigate = useNavigate()
const [datas,setDatas]=useState({name:"",email:"",password:""})
const HandleChange=(e)=>{
    setDatas({...datas,[e.target.name]:e.target.value})
}
const handleSubmit=(e)=>{
    e.preventDefault()
    const Details=localStorage.setItem("details",JSON.stringify(datas))
    console.log(Details);
    navigate('/login')
    
}
  return (
   <>
   <form onSubmit={handleSubmit}>
    <input type="text" placeholder='Enter A Name' onChange={HandleChange} value={datas.name} name='name'/>
    <input type="email" placeholder='Enter A Email' onChange={HandleChange} value={datas.email} name='email'/>
    <input type="password" placeholder='Enter a Password' onChange={HandleChange} value={datas.password} name='password'/>
    <input type="submit" value={"Submit"} />
   </form>
   </>
  )
}

export default Register
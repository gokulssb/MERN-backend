import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Dashboard from './Dashboard'

const Login = () => {

    const [showdata,setShowdata]=useState({email:"",password:""})

    const navigate =useNavigate()

const HandleChange =(e)=>{

setShowdata({...showdata,[e.target.name]:e.target.value})

}

const handleSubmit =(e)=>{

e.preventDefault()

const getdata =  JSON.parse(localStorage.getItem("details"))
console.log(getdata.email);
 try {
    if(getdata.email==showdata.email && getdata.password==showdata.password){
        console.log("dfghjk");

        
    navigate("/dashboard")
    return

 }
 else{
            alert("incorrect password")
 }
 } catch (error) {
  console.log("Error", error.message);


 }


}



  return (
<>
 <form onSubmit={handleSubmit}>
    <input type="email" placeholder='Enter A Email' onChange={HandleChange} value={showdata.email} name='email'/>
    <input type="password" placeholder='Enter a Password' onChange={HandleChange} value={showdata.password} name='password'/>
    <input type="submit" value={"Submit"} />
   </form>
</>  )
}

export default Login

// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// const Login = () => {
// const [Data, setData] = useState({useremail: "", password: ""})


// const navigate = useNavigate()

//  const handleChange = (e) => {

//     setData({...Data,[e.target.name]:e.target.value})
//  }

//  const handleSubmit = (e) => {
//     e.preventDefault()

//     const getdata = JSON.parse(localStorage.getItem("userDetails"))
//    try{
//     if(getdata.email === Data.useremail && getdata.password === Data.password){
//         alert("Login Successfull")
//         navigate("/dashboard")
//     }else{
//         alert("Invalid Credentials")
//     }}catch(err){
//         alert("Invalid Credentials")
//    }



//  }


//   return (
// <>
//  <form onSubmit={handleSubmit}>
//   <input type="text" onChange={handleChange} placeholder="Email"  name="useremail" value={Data.useremail}/>
//   <input type="password" onChange={handleChange} placeholder="Password" name="password" value={Data.password}/>
//   <input type="submit" value={"Login"}/>
//  </form>

// </>  )
// }

// export default Login


import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const [Data, setData] = useState({
        useremail: "",
        password: ""
    })

    const navigate = useNavigate()

    const handleChange = (e) => {
        setData({ ...Data, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        try {
            const getdata = JSON.parse(localStorage.getItem("userDetails"))

            if (getdata && getdata.email === Data.useremail && getdata.password === Data.password) {
                alert("Login Successful")
                navigate("/dashboard")
            } else {
                alert("Invalid Credentials")
            }

        } catch (err) {
            alert("Invalid Credentials")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#080816] px-4">

            <div className="w-full max-w-md bg-[#131329] p-8 rounded-3xl shadow-2xl border border-purple-500/20">

                {/* Logo */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-purple-600 text-white text-3xl font-bold shadow-lg shadow-purple-500/30">
                        L
                    </div>

                    <h1 className="text-3xl font-bold text-white mt-5">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-400 mt-2 text-sm">
                        Login to continue your journey.
                    </p>

                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="text-gray-300 text-sm font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="useremail"
                            value={Data.useremail}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-[#20203b] border border-gray-700 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={Data.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-[#20203b] border border-gray-700 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    <div className="flex justify-end">
                        <span className="text-purple-400 text-sm cursor-pointer hover:text-purple-300">
                            Forgot Password?
                        </span>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-lg hover:from-purple-700 hover:to-indigo-700 hover:scale-[1.02] transition duration-300 shadow-lg shadow-purple-500/20"
                    >
                        Login →
                    </button>

                </form>

                {/* Register Link */}
                <p className="text-center text-gray-400 text-sm mt-7">
                    Don't have an account?

                    <span
                        onClick={() => navigate('/register')}
                        className="text-purple-400 font-semibold ml-2 cursor-pointer hover:text-purple-300"
                    >
                        Register
                    </span>
                </p>

            </div>

        </div>
    )
}

export default Login
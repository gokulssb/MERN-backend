// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// const Register = () => {

//     const navigate = useNavigate()

//     const [formData, setFormData] = useState({username: "", email: "", password: ""})

//     const handleChange = (e) => {
//         setFormData({...formData,[e.target.name]:e.target.value})
//      }

//   const handleSubmit = (e) => {
//     e.preventDefault()

    
// const details = localStorage.setItem("userDetails",JSON.stringify(formData))

// console.log(details);

// navigate('/login')


//   }


//   return (
// <>


//  <form onSubmit={handleSubmit}>
//      <input type="text" onChange={handleChange} placeholder="Username"  name="username" value={formData.username}/>
//   <input type="text" onChange={handleChange} placeholder="Email"  name="email" value={formData.email}/>
//   <input type="password" onChange={handleChange} placeholder="Password" name="password" value={formData.password}/>
//   <input type="submit" value={"Register"}/>
//  </form>

// </>  )
// }

// export default Register


import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        localStorage.setItem("userDetails", JSON.stringify(formData))

        navigate('/login')
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#080816] px-4">

            <div className="w-full max-w-md bg-[#131329] p-8 rounded-3xl shadow-2xl border border-purple-500/20">

                {/* Heading */}
                <div className="text-center mb-8">

                    <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-purple-600 text-white text-3xl font-bold shadow-lg shadow-purple-500/30">
                        R
                    </div>

                    <h1 className="text-3xl font-bold text-white mt-5">
                        Create Account
                    </h1>

                    <p className="text-gray-400 mt-2 text-sm">
                        Join us and start your journey today!
                    </p>

                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="text-gray-300 text-sm font-medium">
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                            required
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-[#20203b] border border-gray-700 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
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
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            required
                            className="w-full mt-2 px-4 py-3 rounded-xl bg-[#20203b] border border-gray-700 text-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-lg hover:from-purple-700 hover:to-indigo-700 hover:scale-[1.02] transition duration-300 shadow-lg shadow-purple-500/20"
                    >
                        Create Account →
                    </button>

                </form>

                {/* Login Link */}
                <p className="text-center text-gray-400 text-sm mt-7">
                    Already have an account?

                    <span
                        onClick={() => navigate('/login')}
                        className="text-purple-400 font-semibold ml-2 cursor-pointer hover:text-purple-300"
                    >
                        Login
                    </span>
                </p>

            </div>

        </div>
    )
}

export default Register
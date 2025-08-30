import React, { useState } from 'react'
import API from '../api';

const Login = () => {

const [form, setForm] = useState({email: "", password: ""});

const handleSubmit = async (e) => {
  e.preventDefault();

  // const API =  axios.create({
  //   baseURL: "http://localhost:5000/api"
  // }) 
try{
   const { data } = await API.post("/auth/login", form);
  localStorage.setItem("token", data.token);
  alert("Login successfull");
} catch (err){
  console.error(err)
  alert("Login failed")
}
 
}

return (
    <div className='flex items-center justify-center min-h-screen bg-grey-100'>
      <form
      onSubmit = {handleSubmit}
      className='b-white p-6 rounded-xl shadowed-md w-80'
      >
        <h2 className='text-2xl font-bold mb-4 text-center text-blue-600'>Login</h2>

      {/* Email Input */}

        <input
        type= 'email'
        placeholder='Email'
        className='w-full mb-3 p-2 border rounded'
        onChange={(e) => setForm({...form, email: e.target.value })} 
        />

        {/* PassWord Input */}

        <input
        type= 'password'
        placeholder= 'Password'
        className='w-full mb-4 p-2 border rounded'
        onChange={(e) => setForm({...form, password: e.target.value})}
        />

        <button
        type= 'submit'
        className='w-full bg-blue-600 text-white py-2 roundeed hover:bg-blue-700'
        >
          Login
        </button>

      </form>
    </div>
  )
}

export default Login
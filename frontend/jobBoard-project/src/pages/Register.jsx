import React, { useState } from 'react'
import API from "../api";


const Register = () => {

  const [ form, setForm] = useState({name: "", email: "", password: "", role: "candidate"});

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    alert("Register SuccessFull");
  };

  return (
    <div className='flex item-center justify-center min-h-screen bg-gray-100'>
      <form onSubmit = {handleSubmit} className='bg-white p-6 rounded-xl shadow-md w-96'>
        <h2 className='text-2xl font-bold mb-4 text-center text-blue-600'>Register</h2>
        
        {/* Enter Name */}
        <input
        type= 'text'
        placeholder= 'Name'
        className= 'w-full mb-3 p-2 border rounded'
        onChange= {(e) => setForm({...form, name: e.target.value })}
        />

        {/* Enter Email */}
        <input
        type= 'email'
        placeholder= 'Email'
        className= 'w-full mb-3 p-2 border rounded'
        onChange= {(e) => setForm({...form, email: e.target.value})}
        />

        {/* Enter Password */}
        <input
        type= 'password'
        placeholder= 'Password'
        className= 'w-full mb-3 p-2 border rounded'
        onChange = {(e) => setForm({...form, password: e.target.value})}
        />

        {/* Select Options */}
        <select
        className= 'w-full mb-4 p-2 border rounded'
        onChange= {(e) => setForm({...form, role: e.target.value})}
        >
          <option value= "candidate">Candidate</option>
          <option value= "employer">Employer</option>
        </select>
        <button
        type= 'submit'
        className= 'w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
        >
          Register
          </button>
      </form>
    </div>
  )
}

export default Register
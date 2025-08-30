import React, { useState } from 'react'
import API from "../api";

const JobForm = () => {

  const [form, setForm] = useState({title: "", company: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/jobs', form);
  };

  return (
    <form onSubmit= {handleSubmit} className= 'bg-white p-6 rounded-xl shadow-md w-full max-w-lg'>
      <h2 className= 'text-xl font-bold mb-4 text-blue-600'>Post a Job</h2>
      {/* Enter Job Title */}
      <input
      type= 'text'
      placeholder= 'Job Title'
      className= 'w-full mb-3 p-2 border rounded'
      onChange= {(e) => setForm({...form, title: e.target.value})}
      />
      {/* Enter a Comapany Name */}
      <input
      type= 'text'
      placeholder= 'Company'
      className= 'w-full mb-3 p-3 border rounded'
      onChange = {(e) => setForm({...form, company: e.target.value })}
      />
      {/* Description of a Job  */}
      <textarea
      placeholder= 'Description'
      className= 'w-full mb-3 p-2 border rounded'
      rows = "4"
      onChange = {(e) => setForm({...form, description: e.target.value })}
      />

      <button type= 'submit' className= 'w-full bg-blue text-white py-2 rounded hover:bg-blue-700'>Submit</button>
    </form>
  )
}

export default JobForm
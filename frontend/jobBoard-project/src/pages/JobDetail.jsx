import React from 'react'
import { useParams } from 'react-router-dom'

const JobDetail = () => {

  const { id } = useParams();

  //Example mock data - you'll replace with API fetch later

  const job = {
    id,
    title: "Frontend Developer",
    comapny: "TechCorp",
    description: "Work on React Projects, collaborative with backend devs.",
    location: "chennai",
  };
  
  return (
    <div className= 'p-6'>
      <div className= 'bg-white rounded-xl shadow p-6'>
        <h2 className= 'text-2xl font-bold text-blue-600 mb-2'>{job.title}</h2>
        <p className= 'text-lg font-semibold'>{job.comapny}</p>
        <p className= 'text-gray-600 mb-2'>{job.location}</p>
        <p className= 'text-gray-700'>{job.description}</p>
        <button className= 'mt-4 bg-green-600 text-white px-4 py-2 rounded hover: bg-green-700'>Apply Now</button>
      </div>
    </div>
  )
}

export default JobDetail
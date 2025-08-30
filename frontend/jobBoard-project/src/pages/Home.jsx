import React from 'react'
import { Link } from 'react-router-dom'


const Home = () => {

  const jobs = [
    {id: 1, title: "Frontend Developer", company: "TechCorp"},
    {id: 2, title: "Backend Developer", company: "coldBase"},
  ];
  return (
    <div className='p-6'>
      <h2 className='text-2xl font-bold mb-4'>Latest Jobs</h2>
      <div className='grid gap-4'>
        {jobs.map((job)=>(
          <Link 
          key={job.id}
          to={`/job/${job.id}`}
          className='p-4 bg-white rounded-lg shadow hover:shadow-lg transition'
          >
            <h3 className='text-lg font-semibold'>{job.title}</h3>
            <p className='text-gray-600'>{job.company}</p>
         </Link>
        ))}
      </div>

    </div>
  )
}

export default Home
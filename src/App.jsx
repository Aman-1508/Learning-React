import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'

const App = () => {
  const users=[
    {
      img:"https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWFuJTIwaW4lMjBvZmZpY2UlMjBzcGFjZXxlbnwwfHwwfHx8MA%3D%3D",
      text:"",
      tag:"Satisfied"

    },
    {
      img:"https://plus.unsplash.com/premium_photo-1672373830660-4655ca9de6c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8TWFuJTIwaW4lMjBvZmZpY2UlMjBzcGFjZXxlbnwwfHwwfHx8MA%3D%3D",
      text:"",
      tag:"underserved"
    },
    {
      img:"https://images.unsplash.com/photo-1567088577683-db233ab9aaab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8TWFuJTIwaW4lMjBvZmZpY2UlMjBzcGFjZXxlbnwwfHwwfHx8MA%3D%3D",
      text:"",
      tag:"Underbanked"
    },
     {
    img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=600&auto=format&fit=crop&q=60",
    text: "Working here has completely changed my career growth.",
    tag: "Satisfied"
  },

  {
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=60",
    text: "Amazing environment and supportive teammates.",
    tag: "Happy"
  },

  {
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=60",
    text: "The work culture is flexible and motivating.",
    tag: "Motivated"
  },

  {
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=60",
    text: "I learned new skills and gained confidence.",
    tag: "Inspired"
  },

  {
    img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=600&auto=format&fit=crop&q=60",
    text: "A perfect place for creativity and innovation.",
    tag: "Creative"
  },

  {
    img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format&fit=crop&q=60",
    text: "Management truly values employee feedback.",
    tag: "Valued"
  }
  ]
  return (
    <div className='h-screen bg-cyan-400'>
      <Section1  users={users}/>
      <Section2 />
    </div>
  )
}

export default App

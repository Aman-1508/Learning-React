import React from 'react'
import Navbar from './Navbar'
import Pagecontent from './Pagecontent'


const section1 = (props) => {
  return (
    <div className='h-screen w-full bg-cyan-400'>
      <Navbar />
      <Pagecontent  users={props.users}/>
    </div>
  )
}

export default section1

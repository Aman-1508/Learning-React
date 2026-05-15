import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Pagecotent = (props) => {
  return (
    <div className='h-[80%] w-full flex items-center justify-center gap-10 m-4 p-4'>
      <Leftcontent />
      <Rightcontent users={props.users} />
    </div>
  )
}

export default Pagecotent

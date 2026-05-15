import React from 'react'
import RightCard from './RightCard'

const Rightcontent = (props) => {
  return (
    <div className='h-full w-3/4 flex flex-nowrap gap-6 overflow-x-auto p-4' id ='right'>
        { 
            props.users.map((user , idx) => (
                <RightCard key={idx}  id ={idx} img={user.img} text={user.text} tag={user.tag} />
            ))
        }
    </div>
  )
}

export default Rightcontent

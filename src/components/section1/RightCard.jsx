import React from 'react'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between' >
            <h1 className='h-12 w-12 flex items-center justify-center text-2xl rounded-full font-bold bg-white'>{props.id+1}</h1>
            <div className='mt-40 mb-5'>
                <p className='text-lg leading-normal text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis perferendis mollitia nulla necessitatibus quas tempora?</p>
            </div>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white rounded-full px-5 py-3 '>{props.tag}</button>
                <button className='bg-blue-600 text-white rounded-full px-5 py-3'><i className='ri-arrow-right-line'></i></button>
            </div>
        </div>
    </div>
  )
}

export default RightCard

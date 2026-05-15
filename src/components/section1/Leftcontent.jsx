import React from 'react'
import 'remixicon/fonts/remixicon.css'
const Leftcontent = () => {
  return (
    <div className='w-1/4 h-full gap-6 flex flex-col ml-2 mr-2' >
        <div className='h-5/6'>
                <h3 className='text-6xl font-bold text-black-400 mb-5 leading-[1.1]'>Prospective <br /><span>Customer</span> <br /> Segmentation <br /></h3>
                <p className='m-5 p-4 text-2xl'>Identify and target potential customers based on their demographics, behavior, and preferences.</p>
        </div>
        <div className='h-1/6 text-6xl'>
            <i className='ri-arrow-right-up-line'></i>
      </div>
    </div>
  )
}

export default Leftcontent

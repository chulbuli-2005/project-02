import React from 'react'
const Nav = () => {
  return (
    <div className='max-w-7xl mx-auto py-4 flex justify-between item-center'>
      <div className='flex justify-center items-center gap-2'>
        <i className='px-4 py-2 bg-[#5266a0] rounded-full font-bold text-white'>T</i>
        <h1 className='text-2xl font-bold'>Trafalgar</h1>
      </div>
      <div className='flex justify-center items-center gap-6 list-none'>
        <li className="font-semibold text-black text-lg">Home</li>
          <li className='text-gray-400 text-lg font-normal'>Find a doctor</li>
          <li className='text-gray-400 text-lg font-normal'>Apps</li>
          <li className='text-gray-400 text-lg font-normal'>Testimonials</li>
          <li className='text-gray-400 text-lg font-normal'>About</li>
      </div>
    </div>
  )
}

export default Nav

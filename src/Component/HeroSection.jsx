import React from 'react'
import hero from "../Assets/hero.png";
const HeroSection = () => {
  return (
    <div className='max-w-7xl mx-auto flex justify-between items-center'>
      <div className='space-y-6'>
      <h1 className='text-5xl/14 font-semibold max-w-107.5 '> Virtual healthcare for you</h1>
      <p className='text-xl text-[#707987] font-light leading-released'> Transfalgar provides progressive,and affordable<br/>
      healthcare, accessible on mobile and online<br/>
      for everyone
      </p>
      <button className='bg-[#458FF6] px-8 py-3 text-center text-white rounded-full text=l font-medium leading-relaxed'>Cosult today</button>
      </div>
      <div> 
        <img src={hero} alt="HeroImage" className=''/>
      </div>
    </div>
  )
}

export default HeroSection

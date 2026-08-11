import React from 'react'
import article1 from "../Assets/article1.png";
// import article2 from "../Assets/article2.png";
const Article = () => {
  return (
    <div className='h-[2px] w-full'>
      <div className='mb-12 text-center text-3xl font-semibold text-gray-900 md:text-4xl'>
        <h2>Check out our latest article</h2>
        <div className='mx-auto mt-4 h-[2px] w-12 bg-gray-700'></div>
      </div>
      <div>
        <img src={article1} alt="article1" className='h-full w-full object-cover transition duration-500 group-hover:scale-105'/>
      </div>
    </div>
  )
}

export default Article

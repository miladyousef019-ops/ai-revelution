import React from 'react'
import person1 from '../imges/person1.avif'
import person2 from '../imges/person2.avif'
import person3 from '../imges/person3.avif'
import one from '../imges/one.avif'
const HeroSection = () => {
  return (
    <section id="home" className='app-container pt-24 pb-12 overflow-hidden sm:overflow-visible '>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className='space-y-6
        '>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="gradient-text">artifecial intelegence</span>
            <br />
            for a smart future
          </h1>
          <p className="text-lg text-gray-600 max-w-lg">Discover how AI is transforming industries and improving lives worldwide. Our cutting-edge solutions harness the power of machine learning to solve complex problems.</p>
          <div className="flex flex-row sm:flex row gap-4 pt-4">
            <a href="#" className="btn-primary">Explore ei Selotions</a>
            <a href="#" className="btn-outline">Lern More</a>
          </div>

          <div className="pt-4 flex items-center space-x-4">
            <div className="flex -space-x-2">
              <img src={person1} alt="" className='avatar' />
              <img src={person2} alt="" className='avatar' />
              <img src={person3} alt="" className='avatar' />
            </div>
            <p className="text-sm font-md text-gray-600">
              trusted by
              <span className="text-primary font-bold"> 10,000+</span> people wolrledwide
            </p>
          </div>
        </div>

        <div className="w-full h-80 md:h[600px]">
          <img src={one} alt="" className='w-full h-full object-cover rounded-2xl' />
          <div className="absolute w-32 h-32 rounded-full bg-secondary/20 -bottom-6 -left-6 blur-xl" ></div>
          <div className="absolute w-32 h-32 rounded-full bg-accent/20 -top-6 -rigit-6  blur-xl" ></div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection

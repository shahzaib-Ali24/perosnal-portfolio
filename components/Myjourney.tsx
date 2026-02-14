import React from 'react'
import { InfiniteMovingCards } from './ui/InfiniteMovingCards'
import test from 'node:test'
import { testimonials } from '@/data'
const Myjourney = () => {
  return (
    <div className="  py-20 " id="testimonials">
          <h1 className="heading text-center justify-center font-bold text-4xl">
           My Growth as a Developer {" "} <br />
            <span className="text-purple-400">Learning in Progress</span>
          </h1>
          <div className='flex mt-8 flex-col items-center'>

           <InfiniteMovingCards 
           items={testimonials}
           direction = "left" 
           speed = "slow"
           />
          </div>
          </div>
  )
}

export default Myjourney
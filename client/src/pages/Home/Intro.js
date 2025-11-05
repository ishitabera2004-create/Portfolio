import React from 'react'

function Intro() {
    return (
        <div className='h-[80vh] bg-primary flex flex-col items-start justify-center gap-8 py-10'>
            <h1 className='text-white text-2xl'>Hi, I am </h1>
            <h1 className='text-7xl text-secondary front-semibold'>Ishita Bera</h1>
            <h1 className='text-7xl text-white front-semibold'>I am a college student.</h1>
            <p className='text-white w-2/3'>
                I am Ishita Bera from Contai. I have done my secondary & 
                Higher secondary education from Contai CBG School in the year 2021 & 2023 . 
                Now I am pursuing BCA 3rd year form Tamtalipta Institute of Management of Technology(ITMT) under MAKUAT. 
                My goal is to be a web developer.
            </p>
            <button className='border-2 border-tertiary text-black px-10 py-3 rounded'><i>Get Started</i></button>
        </div>
    );
}

export default Intro
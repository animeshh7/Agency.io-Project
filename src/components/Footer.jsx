import React from 'react'
import assets from '../assets/assets'

const Footer = ({theme}) => {
  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-slate-50'} pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40`}>
        {/* footer */}
        <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>

            <div className={`space-y-5 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'} `}>

                <img src={theme === 'dark' ? assets.logo_dark : assets.logo} alt="" className='w-32 sm:w-44'/>
                <p className='max-w-md'>From strategy to execution, we craft digital solutions that move your business forward.</p>

                <ul className='flex gap-8'>
                    <li><a className='hover:text-primary' href="#hero">Home</a></li>
                    <li><a className='hover:text-primary' href="#services">Services</a></li>
                    <li><a className='hover:text-primary' href="#our-work">Our Work</a></li>
                    <li><a className='hover:text-primary' href="#contact-us">Contact Us</a></li>
                </ul>
            </div>
            <div className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} `}>
                <h3 className='font-semibold'>Subscribe to our newsletter</h3>
                <p className='text-sm mt-2 mb-6'>The latest news, articles, and resources, sent to your inbox weekly.</p>

                <div className='flex gap-2 text-sm'>
                    <input type="email" placeholder='Enter your email' className={`w-full p-3 text-sm outline-none rounded bg-transparent border ${theme === 'dark' ? 'border-gray-500' : 'border-gray-300'} ${theme === 'dark' ? 'text-gray-200' : ''}`}/>
                    <button type="submit" className='bg-primary text-white rounded cursor-pointer px-6'>Subscribe</button>
                </div>

            </div>
        </div>
        <hr className={`${theme === 'dark' ? 'border-gray-600' : 'border-gray-300'} my-6`}/>

        {/* Footer Bottom */}
        <div className='pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap'>
            <p>Copyright 2025 &copy; Animesh Singh - All Rights Reserved.</p>
            <div className='flex items-center justify-between gap-4'>
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.instagram_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>

    </div>
  )
}

export default Footer
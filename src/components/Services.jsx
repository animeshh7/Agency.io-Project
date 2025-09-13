import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'

const Services = ({theme}) => {

    const servicesData = [
        {
            title: 'Advertising',
            description: 'We turn bold ideas into powerful digital solution that connect, engage...',
            icon: assets.ads_icon
        },
        {
            title: 'Content Marketing',
            description: 'We help execute your plan and deliver result.',
            icon: assets.marketing_icon
        },
        {
            title: 'Content Writing',
            description: 'We help you create a marketing strategy that delivers results.',
            icon: assets.content_icon
        },
        {
            title: 'Social Media',
            description: 'We help you build a strong social media presence and engage with you audience.',
            icon: assets.social_icon
        },
    ]
   
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    transition={{ staggerChildren: 0.1 }}
    viewport={{once: true}}
    id='services' className={`relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>

        <img src={assets.bgImage2} alt="" className='absolute -top-80 -left-0 -z-1 '/>

        <Title title='How can we help?' desc='From startegy to execution, we craft digital solutions that move your business forward.' 
        theme={theme}/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service, index)=>(
                <ServiceCard key={index} service={service} 
                index={index} theme={theme}/>
            ))}
        </div>

    </motion.div>
  )
}

export default Services
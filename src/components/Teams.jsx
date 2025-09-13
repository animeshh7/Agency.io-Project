import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from 'motion/react'

const Teams = ({theme}) => {
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{once: true}}
    className={`flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>

        <Title title='Meet the Team' desc='A passionate team of digital experts ready to dedicate themselves to help you achieve your brand goals.' theme={theme}/>
        
     <div className='grid grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5'>
        {teamData.map((team, index)=>(
            <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: index * 0.1}}
            viewport={{once: true}}
            key={index} className={`flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-100'} 
            ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-xl ${theme === 'dark' ? 'shadow-white/5' : 'shadow-gray-100'} hover:scale-103 transition-all duration-100`}>

                <img src={team.image} className='w-12 h-12 rounded-full' alt="" />
                <div className='flex-1'>
                    <h3 className='font-bold text-sm'>{team.name}</h3>
                    <p className='text-xs opacity-60'>{team.title}</p>
                </div>

            </motion.div>
        ))}

     </div>
    </motion.div>
  )
}

export default Teams
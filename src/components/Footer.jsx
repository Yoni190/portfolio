import React from 'react'
import GithubImage from '../assets/github.png'
import EmailImage from '../assets/email.png'

const Footer = ({ t }) => {
  return (
    <div className='border relative px-7 py-10 flex flex-col gap-2 items-center bg-gray-900'>
        <div className='flex gap-4'>
            <a href="https://github.com/Yoni190" target='_blank' rel="noopener noreferrer"><img src={GithubImage} alt="Github" width={40} height={40} loading="lazy" className='hover:scale-110 transition duration-300' /></a>
            <a href="mailto:yfisuhu@gmail.com" target='_blank' rel="noopener noreferrer"><img src={EmailImage} alt={t('emailLink')} width={40} height={40} loading="lazy" className='hover:scale-110 transition duration-300' /></a>
        </div>
        <p dir='ltr' className='text-white text-sm'>Yonatan Adhanom © {new Date().getFullYear()}</p>
    </div>
  )
}

export default Footer
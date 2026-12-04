import React from 'react'

const Navbar = ({ onHomeClick, onAboutClick, onProjectsClick, onContactClick, t, language, onLanguageChange }) => {
  return (
    <div className='sticky top-0 z-50 border py-3 bg-gray-900'>
        <ul className='flex flex-wrap gap-x-5 gap-y-2 justify-center items-center px-3 text-white text-base sm:text-xl'>
            <li><button className='hover:cursor-pointer hover:text-blue-400' onClick={onHomeClick}>{t('home')}</button></li>
            <li><button className='hover:cursor-pointer hover:text-blue-400' onClick={onAboutClick}>{t('about')}</button></li>
            <li><button className='hover:cursor-pointer hover:text-blue-400' onClick={onProjectsClick}>{t('projects')}</button></li>
            <li><button className='hover:cursor-pointer hover:text-blue-400' onClick={onContactClick}>{t('contact')}</button></li>
            <li>
              <button type="button" className="border border-blue-400 rounded px-3 py-1 hover:text-blue-400" onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')} aria-label={language === 'en' ? 'Switch language to Arabic' : 'Switch language to English'} lang={language === 'en' ? 'ar' : 'en'}>
                {language === 'en' ? 'العربية' : 'English'}
              </button>
            </li>
        </ul>
    </div>
  )
}

export default Navbar
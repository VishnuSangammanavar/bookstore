import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full top-0 left-0 flex items-center justify-between px-5 h-15 bg-gray-300'>
        <div className='w-[10%] flex items-center justify-center h-full'>
            <h1>Logo</h1>
        </div>
        <div className='w-[50%]'>
            <ul className='w-full flex items-center justify-center list-none h-full gap-10 text-zinc-800'>
                <li className='cursor-pointer'>Home</li>
                <li className='cursor-pointer'>About</li>
                <li className='cursor-pointer'>Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar
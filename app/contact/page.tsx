"use client";
import React from 'react'
import StarsAnimation from '@/componants/stars_animation'
import MenuButton from '@/componants/menu_button'


function page() {
  return (
    <div className=' w-screen h-screen '>
      <MenuButton />
      <div
            className="fixed inset-0 z-50  w-full  h-[screen] opacity-0 md:opacity-100 pointer-events-none "
            style={{
            backgroundImage: "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/tv-frame_ff7ome.png')",
            backgroundSize: "100% 100%",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            }}
            />
      
      <div className='w-full h-full flex justify-center items-center flex-col animation-jedeviensfou'>
        <StarsAnimation />
        <div className='w-full h-full flex justify-center items-center'>
          <a href="https://www.instagram.com/alicxous/">
            <img 
              src="/contact.png" 
              alt="Contact" 
              className='max-w-[75vw] max-h-[75vh] w-auto h-auto object-contain'
            />
          </a>
        </div>
      </div>
    </div>
  )
}

export default page

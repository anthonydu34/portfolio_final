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
        <div className=' h-[30vh]  w-full md:h-[45vh] flex justify-center items-end '>
          <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422853/logo_dgl2gf.png" alt="" className='h-[15vh]  md:h-[25vh] w-auto '/>
          
        </div>
        <div className='w-full h-[75vh] md:h-[70vh] flex md:w-[60vw] justify-center items-start  '>
          <div className=' w-full h-[60vh] md:w-[60%] md:h-[90%] flex justify-center items-center flex-col'>
            <a href="https://www.instagram.com/alicxous/"> <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422811/contact_typo_ywqylq.png" alt="" className=' w-[auto] h-[40%] md:h-[60%] '/></a>
            {/* <div className='w-full h-full '>
              <div className='w-full h-[25%]  flex items-center justify-start '>
                <div className='w-[75%] flex items-center justify-start'>
                  <p className=' md:text-2xl text-white'>alicia.fallavier@gmail.com</p>
                </div>
              </div>
              <div className='w-full h-[25%]  flex items-center justify-start  '>
                <div className=' w-[75%] md:w-[65%] h-full flex items-center justify-srtart'>
                 <p className=' md:text-2xl text-white'>06 26 40 14 68 </p>
                </div>
              </div>
              <div className='w-full h-[25%]  flex items-center justify-start  '>
                <div className='w-[75%] md:w-[65%] h-full flex items-center justify-start '>
                  <p className='md:text-2xl text-white'>Paris, France</p>
                </div>
              </div>
              <div className='w-full h-[25%]  flex items-center  justify-start '>
                <div className='w-[75%] h-full flex items-center justify-start  flex-row'>
             
                   
                    <a href="https://www.instagram.com/aliciafallavier/" target="_blank" rel="noopener noreferrer">
                      
                      <img src="/insta.png" alt="" />
                    </a>
                    
                  
                </div>
              </div> 
            </div>*/}
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default page

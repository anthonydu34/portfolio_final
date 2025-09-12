'use client'

import React, { useState } from 'react'
import { useRouter } from "next/navigation";

function Home() {
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleBouleClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      router.push("/menu");
    }, 1200); // Durée de l'animation en ms
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black pointer-events-none animation-jedeviensfou">
            <div
    className="absolute inset-0 z-50  w-full min-h-screen  h-full  pointer-events-none "
    style={{
        backgroundImage: "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/tv-frame_ff7ome.png')",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        
    }}
/>  
<div className="absolute inset-0 z-20 bg-white/5 w-full min-h-screen oldtv-brightness h-full pointer-events-none"></div>

<div className='relative h-full w-full  flex items-center justify-center flex-col  '>
        <div className='w-full h-[30%] flex justify-center items-end'>
            <div className='w-full h-[50%] md:h-[70%] flex justify-center z-10'>
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422853/logo_dgl2gf.png" alt="" className="w-auto h-full object-contain" />
            </div>
        </div>
    <div className=' w-full h-[40%] flex justify-center items-center flex-col pointer-events-none'>

        <div
            className="w-full h-full flex justify-center items-center flex-col pointer-events-auto"
            onClick={handleBouleClick}
            style={{ cursor: isAnimating ? "default" : "pointer" }}
          >
            <div className={`w-32 h-32 md:w-[12%] md:h-[65%] bg-white rounded-full z-10 ${isAnimating ? "animate-boule" : ""}`}></div>
          </div>
          <div className='w-full h-8 flex justify-center gap-0 items-start'>
            <div className='w-72 h-8 flex justify-center items-center max-w-full'>
                  <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422835/fleche_sbfrfk.png" alt="" className='w-6 h-6 pr-3 flex-shrink-0' />
                  <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422875/start_gharl2.png" alt="" className='w-28 h-5 flex-shrink-0' />
            </div>
          </div>
        </div>
        <br />
        <div className='w-60 h-8 flex justify-center items-center' style={{
          backgroundImage: "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422818/2025_cuvpz3.png')",
          backgroundSize: "50% 80%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}></div>
      </div>
    </div>
  )
}

export default Home

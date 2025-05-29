"use client";
import React, { useEffect }  from 'react'


function Page() {

  useEffect(() => {
      window.scrollTo(0, 0); // Force scroll to top when the page is mounted
    }, []);
  
  return (
    <div className='relative z-0 w-screen h-[full] bg-[#00d47c] animation-jedeviensfou overflow-hidden animation-jedeviensfou'>





        {/* section 1 */}

        <div className='w-creen h-[50vh] bg-[#231a1d] flex justify-center pl-[10vw] items-center sm:h-[100vh] '>
            <div className=' w-[90%] h-auto sm:w-[45%] z-0 '>
                 {/* <span className="absolute text-2xl right-[20vw] top-[11vh] sm:top-[33vh] sm:right-[35vw] lg:top-[28vh] lg:text-3xl  z-20 text-red-600 xl:text-5xl font-bold select-none cursor-pointer">×</span> */}
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422860/pub1_1_zahoho.png" alt="" className='z-30'/>
               
                
            </div>
        </div>


        <div className='w-screen h-screen bg-[#231a1d]  '>

            <div className='w-full h-[10vh] flex justify-center items-center  '>
                            {/* card */}
                            <div className='absolute w-[50vw] h-[10vh] flex translate-y-14 -translate-x-18 sm:-translate-x-[32vw] sm:translate-y-[35vh] sm:w-[30vh]  bg-white z-40 flex-col lg:w-[20vw] lg:h-[15vh] xl:w-[15vw] lg:translate-y-[30vh] lg:-translate-x-[38vw] 2xl:w-[18vw] 2xl:h-[20vh] 2xl:translate-y-[20vh]'>
                                <div className='w-[100%] pl-4 pb-0 h-7 lg:h-[3vh] bg-[#c08981] flex  justify-between sm:items-center sm:h-12 '>
                                    <h1 className='text-base font-[impact]  text-white   xl:text-base 2xl:text-xl'>DISNEY X BETC ACADEMY </h1>
                                    <h1 className='text-base  font-[impact] text-white sm:pr-3'>X</h1>
                                </div>
                                <div className='w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4'>
                                    <p className='text-xs  hidden text-[#c08981] font-[arial] sm:text-[14px] lg:block lg:text-[9px]  xl:text-[9px] 2xl:text-xs'>
                                        COMMENT FAIRE DE DISNEYLAND PARIS 
                                        UNE DESTINATION ANCRÉE 
                                        DANS LA CULTURE ET L&apos;IMAGINAIRE FRANÇAIS ? 
                                        Walt Disney s&apos;est largement inspiré de la France 
                                        pour écrire ses histoires et créer son univers.
                                        Une campagne, ou on présente Disneyland Paris 
                                        comme la plus française des attractions.
                                    </p>
                                    <p className='text-xs text-center opacity-100 text-[#c08981] lg:hidden'>
                                        DISNEYLAND PARIS 
                                    </p>
                                </div>
                            </div>
            </div>
            <div className='sm:w-full sm:h-[90vh] sm:flex sm:justify-center sm:items-center'>
                <div className='w-full h-[40vh] flex justify-center items-center sm:w-[50%] '>
                    <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422854/partie1_1_cdkijt.png" alt="" className='w-[80%] h-auto'/>
                </div>
                <div className='w-full h-[40vh] flex justify-center items-center sm:w-[50%]'>
                    <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422856/partie1_2_e3jl7y.png" alt="" className='w-[80%] h-auto'/>
                </div>
            </div>
        </div>


        {/* section 2 */}


        <div className='w-screen h-[25vh] bg-black sm:h-[65vh] xl:h-[70vh] 2xl:h-[100vh]' 
    style={{
        backgroundImage: "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422856/partie2_1_ls4z1l.png')",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        
    }}
/>
     {/* section 3 */}
    <div className='bg-[#ee5923]'>
        <div className='w-screen h-[25vh] bg-[#ee5923] flex justify-center items-end flex-row sm:h-[50vh]'>
                            {/* card */}
                            <div className='absolute w-[35vw] h-[5vh] flex -translate-y-[19vh] -translate-x-[30vw]   bg-white z-40 flex-col sm:w-[25vw] sm:h-[10vh] xl:w-[20vw] xl:h-[9vh] sm:-translate-y-[38vh] sm:-translate-x-[35vw] 2xl:-translate-y-[55vh] xl:-translate-x-[38vw] xl:-translate-y-[40vh]'>
                                <div className='w-[100%] pl-1 pb-1 h-4 bg-white flex  shadow-2xs shadow-amber-600 justify-between sm:items-center sm:h-8 '>
                                    <h1 className='text-xs font-[impact] text-[#a478ae] sm:text-xl sm:pl-5 sm:pt-2 '>BRIEF DISNEY </h1>
                                    <h1 className='text-xs font-[impact] text-[#a478ae] sm:pr-3 sm:text-2xl sm:pt-1'>X</h1>
                                </div>
                                <div className='w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start  sm:pl-4'>
                                    <p className='text-xs pl-2 text-[#a478ae] xl:pt-1 font-[arial] sm:text-2xl sm:block'>
                                        HALLOWEEN.
                                    </p>
                                    
                                </div>
                            </div>
           
            <div className='w-[50%] h-[20vh] flex justify-center items-center sm:items-end bg-[#ee5923] sm:h-[40vh]'> 
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422856/partie3_1_wmfjuf.png" className='w-[80%] h-auto ' alt="" />
            </div>
            <div className='w-[50%] h-[20vh] flex justify-center items-center sm:items-end bg-[#ee5923] sm:h-[40vh]'>
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422857/partie3_2_vpvam4.png" alt="" className='w-[80%] h-auto ' />
            </div>
        </div>
        
        <div className='w-full h-[8vh] bg-[#ee5923] flex justify-end items-center  sm:items-start sm:h-[15vh] ' > <img src="https://res.cloudinary.com/dls80utio/image/upload/v1748422858/partie3_4_u89w7h.png" className='ml-11  sm:pb-9  w-40 h-26 sm:w-[25%] sm:h-auto sm:rotate-8 ' alt="" /> </div>
    </div>
     {/* section 4 */}

        {/* section 4_1 */}
        <div className=' w-screen h-[50vh] bg-[#0b1b28] flex justify-center items-center sm:h-[100vh] '>
            <div className='w-[70%] h-[70%] flex justify-center items-center'>
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422862/pub4_1_o6sdpt.png" alt="" className='z-50 sm:w-[60%] sm:h-auto ' />
                
            </div>
        </div>


{/* section 4_2 */}
        <div className='w-screen h-[40vh] bg-[#2c5a7a]  flex flex-col  justify-center items-start sm:h-[50vh] sm:items-center 2xl:h-[100vh]'>
            <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748524061/fraude2_jnbsxh.png" alt="" />
        </div>



        {/* section 4_3 */}
        <div className=' w-screen h-[40vh] bg-[#15263b] sm:h-[80vh] flex justify-center items-center sm:flex sm:justify-center sm:items-center'>
            <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422862/pub4_3_svgbw4.png" alt="" className='sm:w-auto sm:h-[50vh] ' />
        </div>







     {/* section 5 */}
        <div className='w-screen h-[29vh] bg-[#0e100f] sm:h-[70vh] 2xl:h-[115vh] sm:overflow-hidden'>
            <div className='w-screen h-full  flex flex-row'>
                            {/* card */}
                            <div className='absolute w-[35vw] h-[8vh] flex translate-y-1 translate-x-15   bg-white z-40 flex-col sm:w-[25vw] sm:h-[17vh] sm:translate-y-[10vh] sm:translate-x-[20vw] 2xl:w-[18vw] 2xl:h-[22vh] '>
                                <div className='w-[100%] pl-1 pb-1 h-4 bg-[#eb1818] flex  shadow-2xs shadow-amber-600 justify-between sm:items-center sm:h-6 '>
                                    <h1 className='text-xs font-[impact] text-white sm:text-xl sm:pl-0 sm:pt-1 '>CITROEN X BETC </h1>
                                    <h1 className='text-xs font-[impact] text-white pr-1 sm:pr-3 sm:text-xl sm:pt-1'>X</h1>
                                </div>
                                <div className='w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start sm:pt-0 sm:pl-0'>
                                    <p className='text-[10px] pl-1 text-black font-[arial] sm:text-[2xl] sm:hidden'>
                                        Le brief de l&apos;agence (BETC)
                                        consistait à concevoir une
                                        typographie originale
                                    </p>
                                    <p className='text-[12px] xl:text-[17px] pl-1 text-black font-[arial] sm:pt-1 2xl:text-[18px]  hidden sm:block'>
                                        Le brief de l&apos;agence (BETC)
                                        consistait à concevoir une
                                        typographie originale, évoquant 
                                        à la fois les griffures d&apos;un ours et
                                        l&apos;empreinte de sa patte, afin
                                        d&apos;affirmer son identité de manière
                                        distinctive à la fin du film.
                                    </p>
                                    
                                </div>
                            </div>
                <div className='w-[33%] h-full z-20'>
                    <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422863/pub6_1_cp5y0u.png" alt="" />
                </div>
                <div className='w-[34%] h-full  flex items-center'>
                    
                </div>
                <div className='w-[33%] h-full z-20'>
                    <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422864/pub6_2_zwiuwy.png" alt="" />
                </div>
                <div className='absolute w-[50%] sm:w-[60%] h-full translate-x-[30vw] translate-y-[10vh] sm:translate-x-[20vw] sm:translate-y-[22vh] z-0 '>
                    <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422864/pub6_3_zk5wtd.png" alt="" className=' -z-10' />
                </div>
            </div>
        </div>


        {/* section5_2 */}
       <div className=' w-[100vw] h-[30vh] sm:h-[80vh] 2xl:h-[100vh] bg-[#025a00] '>
        <div className="w-full h-full flex justify-center items-center">
          <img
            src="https://res.cloudinary.com/dls80utio/image/upload/v1748422865/pub7_2_c139bb.png"
            alt=""
            className="max-w-full max-h-full"
          />
        </div>
      </div>

      <div className=' w-screen h-[32vh] sm:h-[85vh] bg-white '>
        <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422866/pub7_3_jtv46t.png" alt="" className=' sm:w-auto sm:h-[80vh] 2xl:h-[114vh]  '/>
      </div>


     {/* section 6 */}
       <div className=' bg-white '>
            <div className='w-screen h-[0vh]  sm:h-[0vh] flex justify-center items-center'>
                            {/* card */}
                            <div className='absolute w-[35vw] h-[7vh] flex translate-y-[5vh] -translate-x-30   bg-[#fbf7ed] z-40 flex-col sm:w-[25vw] sm:h-[13vh] sm:translate-y-[10vh] sm:-translate-x-[30vw]'>
                                <div className='w-[100%] pl-1 pb-1 h-4 bg-[#f07f15] flex  shadow-2xs  justify-between sm:items-center sm:h-12 '>
                                    <h1 className='text-xs font-[impact] text-white sm:text-xl sm:pl-5 sm:pt-2 '>LA ROCHE POSAY X BETC </h1>
                                    <h1 className='text-xs font-[impact] text-white pr-1 sm:pr-3 sm:text-2xl sm:pt-1'>X</h1>
                                </div>
                                <div className='w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start sm:pt-5 sm:pl-4'>
                                    <p className='text-[15px] pl-1 text-[#f07f15] font-bold font-[arial] sm:text-xl '>
                                        Animation typo.

                                    </p>
                                   
                                    
                                </div>
                            </div>
            </div>       
        <div className='w-screen h-[35vh] sm:h-[70vh]  flex justify-center items-center'>
            <div className='w-[80%] h-full flex justify-center items-center'>
                 <video
  className="z-30 w-full h-[60%] sm:h-[70%] object-cover"
  src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/section6_r1ryht.mp4"
  controls
  muted
  playsInline
/>

            </div>
        </div>

       {/* section 7 */}
<div className=' bg-[#374681]'>
 <div className='w-screen h-[40vh] sm:h-[70vh]  flex justify-center items-center'>
            <div className='w-[80%] h-full flex justify-center items-center'>
                                {/* card */}
                                <div className='absolute w-[35vw] h-[6vh] flex translate-y-[12vh] translate-x-[30vw]   bg-[#fbf7ed] z-40 flex-col sm:w-[25vw] sm:h-[10vh] sm:translate-y-[20vh] sm:translate-x-[35vw]'>
                                    <div className='w-[100%] pl-1 pb-1 h-4 bg-[#261c9b] flex  shadow-2xs  justify-between sm:items-center sm:h-8 '>
                                        <h1 className='text-xs font-[impact] text-white sm:text-xl sm:pl-5 sm:pt-2 '>EDF X BETC </h1>
                                        <h1 className='text-xs font-[impact] text-white pr-1 sm:pr-3 sm:text-xl sm:pt-1'>X</h1>
                                    </div>
                                    <div className='w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start  sm:pl-4'>
                                        <p className='text-[15px] pl-1 text-[#261c9b] font-[arial] sm:text-xl font-bold sm:pt-2 '>
                                            Animation.

                                        </p>
                                    
                                        
                                    </div>
                                </div>
               <video
  className="z-30 w-full h-[60%] object-cover"
  src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/partie7_ayib4d.mp4"
  controls
  muted
  playsInline
/>


       </div>
       </div>
        </div></div>
    </div>
  )
}

export default Page

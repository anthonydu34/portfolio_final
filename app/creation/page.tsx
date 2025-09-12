"use client";
import React, { useEffect } from "react";
import MenuButton from "@/componants/menu_button";

function Page() {
  useEffect(() => {
    window.scrollTo(0, 0); // Force scroll to top when the page is mounted
  }, []);

  return (
    <div className="relative z-0 w-screen h-[800vh] overflow-x-hidden animation-jedeviensfou ">
      <MenuButton />
      {/* section 5 (page2)*/}

      <div className="w-screen h-[full] bg-[#002bff]  overflow-hidden sm:overflow-visible sm:h-[full] ">
        <div className="w-[100vw] h-[full]  flex justify-center flex-col relative sm:h-[full]">
          <div className="w-[screen] h-[100vh] bg-[#002bff] flex justify-center items-center">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748526194/creation8_1_rlctjs.png"
              alt=""
              className="w-auto h-[35%] sm:h-[80vh] bg-[#002bff]"
            />
          </div>
          {/* card */}
          <div className="absolute w-[20vw] h-[7vh] flex mb-86 bg-white top-[30vh] z-50 right-[14vw]   sm:top-[8vh] sm:right-[10vh] 2xl:right-[20vh] flex-col sm:w-[22vw] sm:h-[12vh] xl:h-[10vh]  2xl:h-[12vh] 2xl:w-[18vw] ">
            <div className="w-[100%] pl-2 pr-4 pb-4 h-5 sm:h-7 bg-[#4c64f0] flex  justify-between ">
              <h1 className=" text-xs  sm:text-xl pt-0.5 xl:pt-0  font-[Impact] text-white xl:text-2xl">
                BRIEF{" "}
              </h1>
              <h1 className=" text-[10px]  sm:text-xs pt-0.5 pl-10 text-white 2xl:text-base">
                X
              </h1>
            </div>
            <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-center sm:pl-4">
              <h1 className="text-xs  font-[Impact] text-[#002bff] font-bold  sm:text-base xl:text-xl ">
                GUM X BETC
              </h1>
            </div>
          </div>
          <img
            src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748525025/creation8_2_a9dfhx.png"
            alt=""
            className="w-[100%] scale-125 sm:scale-100 h-auto"
          />

          {/* card */}
          <div className="absolute w-[30vw] h-[8vh] flex mb-62 bg-white z-30 right-[2vw] top-[36vh]  flex-col sm:w-[25vw] sm:h-[8vh] sm:top-[17vh] sm:right-[2vw] xl:top-[16vh] 2xl:top-[18vh] 2xl:w-[20vw] 2xl:right-[5vw] 2xl:h-[10vh]">
            <div className="w-[100%] pl-4 pr-1 pb-4 h-4 sm:h-7 bg-[#4c64f0] flex  justify-end">
              <h1 className="text-base pt-1  font-bold text-white"></h1>
              <h1 className="text-xs    pb-5 text-white 2xl:text-base 2xl:pr-1">
                X
              </h1>
            </div>
            <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4">
              <h1 className="text-[8px]  font-[Arial] text-blue-600  sm:text-xs xl:text-[14px] ">
                Encourager tous nos collaborateurs à choisir les escaliers
                plutôt que l&apos;ascenseur.{" "}
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="w-screen h-[50vh] sm:h-[100vh] bg-[#002bff] flex justify-center">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422827/creation8_3_se478v.png"
          alt=""
          className="w-auto h-[100%] sm:h-[100vh]"
        />
        {/* card */}
        <div className="absolute w-[30vw] h-[9vh] flex mt-10 bg-white z-50 right-[2vw] flex-col sm:w-[20vw] sm:right-[2vw] sm:h-[12vh]   ">
          <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#4c64f0] flex  justify-between ">
            <h1 className="text-base pt-1  font-bold text-white"></h1>
            <h1 className="text-xs pt-1 font-bold text-white">X</h1>
          </div>
          <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4">
            <h1 className="text-xs  font-extrabold text-black  sm:text-xl ">
              Affichage en interne.
            </h1>
          </div>
        </div>
      </div>

      <div className="w-screen h-[55vh] sm:h-[100vh]  ">
        <video
          src="https://res.cloudinary.com/dls80utio/video/upload/q_auto,f_auto/f_auto,q_auto/creation8_5_pituau.mp4"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
        ></video>
        {/* card */}
        <div className="absolute w-[50vw] h-[6vh] flex mb-10 bg-white z-50 left-10 flex-col -translate-y-15 sm:w-[30vw] sm:h-[12vh]  sm:translate-x-20 sm:-translate-y-40 xl:h-[10vh] ">
          <div className="w-[100%] pl-4 pb-1 h-4 sm:h-5 bg-[#4c64f0] flex  justify-end ">
            <h1 className="text-base pt-1  font-bold text-white"></h1>
            <h1 className="text-xs pt-0.5 pl-5 mr-0.5 font-bold text-white flex justify-end">
              X
            </h1>
          </div>
          <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4">
            <h1 className="text-xs   text-black font-bold sm:text-xl ">
              Declinaison avec un vinyle.
            </h1>
          </div>
        </div>
        <div className="absolute translate-x-[2vw] -translate-y-[43vh] sm:translate-x-[16vw] sm:-translate-y-[80vh] xl:translate-x-[23vh] 2xl:translate-x-[28vw] 2xl:-translate-y-[83vh] z-40">
          <img
            src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422832/creation8_6_jtfl6q.png"
            alt=""
            className="w-[66vw] h-auto sm:h-[55vh] sm:w-auto 2xl:h-[63vh] 2xl:w-auto"
          />
        </div>
      </div>
      {/* section 6 */}
      <div className="w-screen  bg-red-500  ">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422830/creation9_1_khxcam.png"
          alt=""
        />
      </div>
      {/* section 2 */}
      <div className="w-screen  ">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422811/creation10_1_qu3wrb.png"
          alt=""
        />

        {/* card */}
        <div className="absolute w-[40vw] h-[9vh] flex -translate-y-45 translate-x-10   bg-white z-40 flex-col sm:w-[25vw] sm:h-[10vh] sm:-translate-y-[60vh] sm:translate-x-30  2xl:-translate-y-[90vh]">
          <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#f764df] flex  justify-between ">
            <h1 className="text-xl  font-[Impact] text-white">SPRYNG </h1>
            <h1 className="text-base  font-bold text-white">X</h1>
          </div>
          <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4">
            <h1 className="text-xs font-[Arial] text-black  sm:text-xl ">
              Creation d&apos;un produit pour une skincare.
            </h1>
          </div>
        </div>
      </div>

      {/* section 8 */}
      <div className="w-screen    ">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422812/creation10_2_yixw0b.png"
          alt=""
          className="sm:w-screen h-auto"
        />
      </div>

      {/* section 9 */}

      <div className="w-screen   ">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422813/creation12_1_psrutm.png"
          alt=""
          className="sm:w-screen h-auto"
        />
        <div className="absolute translate-x-12 -translate-y-24 sm:translate-x-[10vw] sm:-translate-y-[30vh]">
          <img
            src="creation12_2.png"
            alt=""
            className=" w-24 h-16 sm:w-[60%] sm:h-auto "
          />
        </div>
      </div>

      {/* section 10  */}

      <div className="w-screen h-[40vh] sm:h-[100vh] ">
        <div
          className="w-full h-full flex justify-center items-center"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422834/creationvv21_2_plqrqj.jpg')",
            backgroundSize: "100% 100%",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        >
          <div className="w-[80%] h-[80%] flex justify-center items-center 2xl:w-[60%]">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422833/creationv21_1_gor5bb.png"
              alt=""
            />
          </div>
        </div>
      </div>

      {/* section 11 */}

      <div className="w-screen h-[80vh] bg-[#0d0a0a] lg:h-[100vh]">
        <div className="w-full h-full sm:flex sm:flex-row">
          <div className=" w-screen h-[50%]  flex flex-row sm:h-[100vh] sm:w-[50%]">
            <div className=" w-[70%] h-full  flex items-center ml-8 sm:w-[80%]">
              <img
                src="creation13_1.png"
                alt=""
                className="w-[80%] h-auto ml-8"
              />
              <div className="absolute translate-x-53 -translate-y-0 sm:z-50 sm:translate-x-[35vh] sm:-translate-y-[2vh] xl:translate-x-[27vw] ">
                <img
                  src="creation13_3.png"
                  alt=""
                  className="w-36 h-36 sm:w-[20%] sm:h-auto"
                />
              </div>
            </div>
          </div>
          <div className=" w-screen h-[50%]  sm:w-[60%] sm:h-[100vh] sm:flex sm:justify-center">
            <div className="w-screen h-full flex items-center justify-center sm:w-[90%] sm:justify-end">
              <img src="creation13_2.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-screen h-[10vh] bg-black  "></div>

      <div className="w-screen h-[60vh] bg-black sm:h-[110vh] sm:flex ">
        <div className="w-[100%] sm:w-[70%] ">
          <img
            src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422833/creation_img100_nc0xit.png"
            alt=""
            className="w-full h-auto"
          />
        </div>
        <div className="w-screen h-[50%]  flex justify-center items-center flex-col text-white sm:w-[30%] ">
          <p className=" font-[horizon] text-2xl lg:text-7xl ">VOGUING </p>
          <p className="font-[horizon] text-2xl lg:text-7xl"> “10”</p>
          <br />
          <p className="font-[horizon] text-xl lg:text-5xl">INSPIRATION </p>
          <p className="font-[horizon] text-xl lg:text-5xl"> BALLROOM</p>
        </div>
      </div>

      {/* section 1 */}
      <div className="w-screen h-[80vh] sm:h-[200vh] bg-[#121111]  z-50">
        <div className="w-[100vw] h-[40vh]  flex relative sm:justify-center sm:items-center  pl-6 sm:w-screen sm:h-[100vh]">
          <div className="w-[85%] h-[100%] z-20 sm:h-[80vh] sm:flex sm:justify-start sm:w-screen sm:items-center  sm:mr-0 xl:ml-[15vw]">
            <img
              src="creation1_1.png"
              alt=""
              className="w-[100%] h-auto sm:w-[80%]  xl:w-[70%] "
            />
          </div>
          <div className="w-[40%] h-[100%] flex  items-start pt-24 md:pt-60 xl:pt-[30vh] xl:w-[40%] absolute sm:right-0 right-2 z-10 sm:w-[60%] ">
            <video
              src="creation1_5.mp4"
              className="w-full h-auto sm:pr-8 xl:pr-[15vw]"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>

        <div className="w-[100vw] h-[50vh]  flex justify-end md:h-[100vh] ">
          <div className="absolute left-2 pt-16 z-10 sm:top[0vh] sm:left-[18vw] xl:pt-32">
            <video
              src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creation1_4_qzdcj2.mp4"
              className="w-[20vw] h-auto md:w-[15vw]"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="w-[85vw] h-[30vh]  sm:pl-[10vh] z-20 sm:w-[80vw]">
            <img
              src="creation1_2.png"
              alt=""
              className="w-full  sm:w-[90%] h-auto"
            />
          </div>
        </div>

        {/* section 1 */}
      </div>
      <div className="w-screen h-[60vh] sm:h-screen bg-[#ed26d5] flex justify-center items-center">
        <img
          src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422823/creation2_12_sizzqh.png"
          alt=""
          className="w-auto h-[40vh] sm:h-[80vh] z-50"
        />
      </div>

      {/* section 2 */}
      <div className="w-screen h-[320vh] bg-[#500264] md:h-[400vh] ">
        <div className="w-[100vw] h-[60vh] flex justify-center items-center relative sm:h-[100vh] ">
          <div className="w-[100vw] h-[70vh] flex justify-center items-center sm:h-[100vh] ">
            <img
              src="creation3_3.png"
              alt=""
              className="w-[100%] scale-x-110 h-auto z-20 sm:w-[60%]  "
            />
            <div className=" absolute w-[75vw] h-[30vh]  flex justify-center items-center z-10 sm:w-[45vw] ">
              <video
                src="creation3_2.mp4"
                className="w-full h-auto"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>

          {/* card */}
          <div className="absolute w-[60vw] h-[9vh] flex left-[40vw] mb-72 bg-white z-40 flex-col sm:w-[25vw] sm:h-[10vh]  top-18 sm:top-[21vh] xl:top-[20vh] sm:left-2/3 2xl:top-[8vh] ">
            <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#f764df] flex  justify-between ">
              <h1 className="text-xl  font-bold text-white">ANIMATION TYPO </h1>
              <h1 className="text-base  font-bold text-white">X</h1>
            </div>
            <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pl-4">
              <h1 className="text-xs font-bold text-black  sm:text-xl ">
                ANTA -digital diva diary
              </h1>
            </div>
          </div>
        </div>

        {/* section 2_1 */}
        <div className="w-screen h-[60vh]  flex justify-end z-10  items-center sm:h-[100vh] sm:justify-center  ">
          <div className="w-[60%] h-[50%] bg-[#f764df] mr-7 sm:mr-0 sm:w-[30%] sm:h-auto sm:flex sm:justify-center sm:items-center">
            <img src="creation4_2.png" alt="" />
          </div>

          {/* card */}
          <div className="absolute w-[40vw] h-[9vh] flex mb-72 bg-white z-50 left-10 flex-col sm:w-[20vw] sm:h-[10vh]  sm:left-2/8 sm:-translate-y-[5vh] xl:-translate-y-[10vh] 2xl:-translate-y-[15vh] ">
            <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#f764df] flex  justify-between ">
              <h1 className="text-base pt-1 sm:pt-0 font-[Impact] sm:text-xl text-white">
                COVER{" "}
              </h1>
              <h1 className="text-xs pt-1 font-[Impact] sm:pt-0 sm:text-base text-white">
                X
              </h1>
            </div>
            <div className="w-[100%] h-[75%] flex justify-center items-center  sm:justify-start sm:pl-4">
              <h1 className="text-xs font-[Impact] text-black  sm:text-base xl:text-2xl ">
                ANTA -digital diva diary
              </h1>
            </div>
          </div>
        </div>

        {/* section2_2 */}
        <div className="w-screen h-[100vh]  sm:flex sm:flex-row">
          <div className="w-[100%] h-[50%]  sm:h-[100vh]  sm:w-[50%]">
            <div className="w-[100%] h-[100%] flex justify-center items-center flex-col">
              <img
                src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422872/section2_1_p3mmlw.png"
                alt=""
                className="w-[60%] h-auto sm:w-[60%]"
              />
              {/* card */}
              <div className="absolute w-[40vw] h-[9vh] flex mb-25 sm:mb-72 bg-white z-50 left-10 flex-col sm:w-[25vw] sm:h-[12vh] xl:h-[8vh] sm:translate-x-[2vw] sm:-translate-y-[6vh] xl:translate-x-[2vw] -translate-y-[10vh] xl:w-[15vw] 2xl:-translate-y-[20vh] 2xl:h-[15vh]">
                <div className="w-[100%] pl-4 pr-4 pb-4 h-7  flex bg-[#f764df]  justify-between ">
                  <h1 className="text-base pt-1 sm:pt-0 font-[Impact] sm:text-xl text-white">
                    COVER{" "}
                  </h1>
                  <h1 className="text-xs pt-1 sm:pt-0 font-[Impact] sm:text-xl text-white">
                    X
                  </h1>
                </div>
                <div className="w-[100%] xl:pt-1 h-[75%] flex justify-center items-start sm:justify-start sm:pl-4 flex-col 2xl:justify-center 2xl:pt-1">
                  <h1 className="text-xs  font-[Impact] text-black  sm:text-xl underline 2xl:text-base">
                    COVER{" "}
                  </h1>
                  <h1 className="text-xs  font-[Impact] text-black  sm:text-xl underline 2xl:text-base ">
                    KILLEMV - DOWN{" "}
                  </h1>
                </div>
              </div>
            </div>
            <div className="absolute w-[40%] h-26 z-50   mb-56 translate-x-52 -translate-y-46 pb-60 sm:w-[20%] sm:translate-x-[25vw] xl:w-[25%] sm:-translate-y-105 xl:translate-x-[25vw] xl:-translate-y-[45vh]">
              <img
                src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422822/creation5_2_tukptm.png"
                alt=""
              />
            </div>
          </div>

          <div className="w-[100%] h-[50%]  sm:w-[50%] sm:h-[100vh]  ">
            <div className="w-[100%] h-[100%] flex justify-center items-center ">
              <img
                src="section3_1.png"
                alt=""
                className="w-[60%] h-auto sm:w-[60%]"
              />
              <div className="absolute -translate-x-[18vw] translate-y-[10vh] sm:-translate-x-[10vw]  sm:translate-y-[14vh] xl:-translate-x-[8vw]  xl:translate-y-[22vh] 2xl:-translate-x-[8vw]  2xl:translate-y-[30vh]">
                <img
                  src="section3_2.png"
                  alt=""
                  className=" h-56 rotate-30 sm:h-66 xl:h-110 2xl:h-160"
                />
              </div>
              {/* card */}
              <div className="absolute w-[40vw] h-[9vh] flex mb-20 sm:mb-72 bg-white z-50 left-55 flex-col sm:w-[25vw] sm:h-[12vh] xl:h-[8vh]  sm:translate-x-[50vw] sm:-translate-y-[6vh] xl:translate-x-[65vw] -translate-y-[10vh] xl:w-[15vw] 2xl:translate-x-[70vw] 2xl:-translate-y-[20vh] 2xl:h-[15vh]">
                <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#f764df] flex  justify-between ">
                  <h1 className="text-base pt-1  font-[Impact] sm:text-xl sm:pt-0 text-white">
                    COVER{" "}
                  </h1>
                  <h1 className="text-xs pt-1 font-[Impact] sm:text-xl sm:pt-0 text-white">
                    X
                  </h1>
                </div>
                <div className="w-[100%] h-[75%] flex justify-start items-start sm:justify-start 2xl:justify-center sm:pl-4 sm:flex-col ">
                  <h1 className="text-xs  font-[Impact] text-black  sm:text-xl underline 2xl:text-base">
                    COVER{" "}
                  </h1>
                  <h1 className="text-xs  font-[Impact] underline text-black  sm:text-xl 2xl:text-base ">
                    CARLA GENUS - snt lrnt{" "}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* section 3 */}

        <div className="w-[100vw] h-[70vh]  flex justify-center sm:justify-center items-center sm:h-[65vh]">
          <div className="w-[90%] h-[90%] flex justify-center items-center">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422868/pubordi_mggsqx.png"
              alt=""
              className="w-[90%] h-auto sm:w-[50%] "
            />
          </div>
        </div>
        <div className="w-screen h-[10vh] sm:h-[10vh] bg-[#500264]"></div>

        {/* section 4 */}

        <div className="w-screen h-[50vh] sm:h-[160vh] bg-white flex justify-center flex-col">
          <div className=" w-[80%] sm:w-screen sm:h-[80vh]  flex justify-center">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422825/creation7_4_gchykk.png"
              alt=""
            />
          </div>
          <div className=" w-[80%] sm:w-screen sm:h-[40vh] flex justify-center">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422825/creation7_5_cl0pih.png"
              alt=""
            />
          </div>
          <div className="  w-[80%] sm:w-screen sm:h-[40vh]  flex justify-center">
            <img
              src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422826/creation7_6_fqnznc.png"
              alt=""
              className="mr-8"
            />
          </div>
        </div>

        {/* section 10 */}

        <div className="w-screen h-[100vh] bg-[#b81f0d] sm:flex sm:flex-row sm:justify-end">
          <div className=" w-screen h-[35%] flex justify-end items-end sm:h-[100vh] sm:w-[100%]">
            <div className="w-[80%] h-[90%]  flex justify-end flex-col sm:w-[100%] sm:justify-center ">
              <div className="w-[100%] h-[20%] flex justify-end items-center sm:w-[100%] sm:h-[10%]">
                <div className="sm:w-[60%] sm:flex sm:justify-start sm:items-center ">
                  <p className="font-[Arimo] pl-4 ml-4">
                    *Ex-producteur de l’artiste rappeur NINHO*
                  </p>
                </div>
              </div>
              <div className="w-full h-[80%] sm:w-[100%] sm:flex sm:justify-start sm:items-end sm:flex-col">
                <video
                  src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creationAAAH2_jce4ag.mp4"
                  className="w-[70%] sm:w-[90%] xl:w-[95%] 2xl:w-[80%] "
                  autoPlay
                  loop
                  muted
                  playsInline
                ></video>
                <div className="absolute h-[30h] w-[30vw] -translate-x-[15vw] -translate-y-[26vh] sm:-translate-x-[40vw] sm:-translate-y-[10vh] xl:-translate-x-[45vw] xl:-translate-y-[15vh] 2xl:-translate-x-[40vw] 2xl:-translate-y-[10vh] z-50">
                  <img
                    src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422830/creationAAAH_ty83a3.jpg"
                    alt=""
                    className="h-[10vh] sm:h-[20vh] xl:h-[25vh] 2xl:h-[35vh] w-auto "
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="w-screen h-[65%]  sm:w-[40%] sm:h-screen ">
            <div className="w-[100%] h-[100%] flex justify-start sm:items-start">
              <div className="w-[80%] h-[90%] flex justify-center items-center sm:w-[100%] sm:h-[100vh]">
                <video
                  src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creationAAAH3_cezjcq.mp4"
                  className="w-[60%] h-auto sm:w-auto sm:h-[45vh] mb-[11vh] xl:h-[48vh] xl:mb-[5vh] 2xl:h-[65vh] 2xl:-mb-[10vh]"
                  autoPlay
                  loop
                  muted
                  playsInline
                />

                {/* card */}
                <div className="absolute w-[40vw] h-[9vh] flex mb-72 sm:mb-72 bg-white z-50 left-40 flex-col sm:w-[17vw] sm:h-[9vh]  sm:translate-x-[65vw] sm:-translate-y-[12vh] xl:translate-x-[72vw] -translate-y-[10vh] xl:w-[15vw] 2xl:translate-x-[75vw]">
                  <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#ff040f] flex  justify-between ">
                    <h1 className="text-base pt-1  font-[Impact] text-white">
                      EVENNEMENT{" "}
                    </h1>
                    <h1 className="text-xs pt-1 font-[Impact] text-white">X</h1>
                  </div>
                  <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pt-3 sm:pl-4 sm:flex-col ">
                    <h1 className="text-xs  font-[Impact]  text-black  sm:text-base ">
                      DJ QUICK LABEL MAL LUNÉ{" "}
                    </h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* section finale     */}
        <div className="w-screen h-[150vh] bg-black flex justify-center items-center flex-col sm:flex-row sm:h-[100vh] ">
          <div className=" h-[60vh] w-screen  flex  justify-center  flex-col sm:h-[100vh]  ">
            <div className="w-100% h-[40%] flex justify-center items-center sm:h-[20%] sm-items-end xl:h-[30%]  ">
              {/* card */}
              <div className="w-[40vw] h-[40%] flex   bg-white z-50  flex-col sm:w-[25vw] sm:h-[9vh] ">
                <div className="w-[100%] pl-4 pr-4 pb-4 h-7 bg-[#8705a8] flex  justify-between ">
                  <h1 className="text-base pt-1  font-[Impact] text-white">
                    {" "}
                    ANIMATIONS{" "}
                  </h1>
                  <h1 className="text-xs pt-1 font-[Impact] text-white">X</h1>
                </div>
                <div className="w-[100%] h-[75%] flex justify-center items-center sm:justify-start sm:pt-3 sm:pl-4 sm:flex-col ">
                  <h1 className="text-xs  font-[Impact]  text-black  sm:text-base ">
                    LABEL MAL LUNÉ{" "}
                  </h1>
                </div>
              </div>
            </div>
            <div className=" w-[100%] h-[80%] flex justify-center items-center sm:justify-center flex-col sm:h-[100vh] xl:h-[70%] xl:pt-[2vh]  ">
              <video
                src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creationfin_cs5oo9.mp4"
                loop
                autoPlay
                muted
                playsInline
                className="h-[80%] w-auto sm:h-[60%] xl:h-[75%]"
              ></video>
            </div>
          </div>
          <div className="w-screen h-[60vh]  sm:h-[100vh] ">
            <div className="w-[100%] h-[100%] flex justify-center items-center">
              <video
                src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creationfin2_p0qhjd.mp4"
                className="w-auto h-[70%]"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
          <div className="w-screen h-[30vh]  sm:h-[100vh] ">
            <div className="w-[100%] h-[100%] flex justify-center items-center">
              <video
                src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/creationfin_cs5oo9.mp4"
                className="w-auto h-[95%] sm:h-[50%] sm:mt-[16vh] "
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

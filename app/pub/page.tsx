"use client";
import React, { useEffect } from "react";
import MenuButton from "@/componants/menu_button";

function Page() {
  useEffect(() => {
    window.scrollTo(0, 0); // Force scroll to top when the page is mounted
  }, []);

  return (
    <div className="relative z-0 w-screen h-[full] bg-[#00d47c] animation-jedeviensfou overflow-hidden overflow-x-hidden ">
      <MenuButton />

      {/* Image principale pub.jpg */}
      <div className="w-screen min-h-screen flex justify-center items-center">
        <img
          src="/pub.jpg"
          alt="Publicité principale"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* section 6 */}
      <div className=" bg-white   ">
        <div className="w-screen h-[1vh] sm:h-[1vh] 2xl:h-[5vh] flex justify-center items-center">
          {/* card */}
          <div className="absolute w-[35vw] h-[7vh] flex translate-y-[5vh] -translate-x-30   bg-[#fbf7ed] z-40 flex-col sm:w-[25vw] sm:h-[13vh] sm:translate-y-[10vh] sm:-translate-x-[30vw] 2xl:translate-y-[30vh] ">
            <div className="w-[100%] pl-1 pb-1 h-4 bg-[#f07f15] flex  shadow-2xs  justify-between sm:items-center sm:h-12 ">
              <h1 className="text-xs font-[impact] text-white sm:text-xl sm:pl-5 sm:pt-2 ">
                LA ROCHE POSAY X BETC{" "}
              </h1>
              <h1 className="text-xs font-[impact] text-white pr-1 sm:pr-3 sm:text-2xl sm:pt-1">
                X
              </h1>
            </div>
            <div className="w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start sm:pt-5 sm:pl-4">
              <p className="text-[15px] pl-1 text-[#f07f15] font-bold font-[arial] sm:text-xl ">
                Animation typo.
              </p>
            </div>
          </div>
        </div>
        <div className="w-screen h-[35vh] sm:h-[90vh]  flex justify-center items-center">
          <div className="w-[80%] h-full flex justify-center items-center">
            <video
              className="z-30 w-full h-[60%] sm:h-[60%] xl:h-[80%] object-cover"
              src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/section6_r1ryht.mp4"
              controls
              muted
              playsInline
            />
          </div>
        </div>

        {/* section 7 */}
        <div className=" bg-[#374681]">
          <div className="w-screen h-[40vh] sm:h-[70vh] 2xl:h-[100vh] flex justify-center items-center">
            <div className="w-[80%] h-full flex justify-center items-center">
              {/* card */}
              <div className="absolute w-[35vw] h-[6vh] flex translate-y-[12vh] translate-x-[30vw]   bg-[#fbf7ed] z-40 flex-col sm:w-[25vw] sm:h-[10vh] sm:translate-y-[20vh] sm:translate-x-[35vw] 2xl:translate-y-[40vh]">
                <div className="w-[100%] pl-1 pb-1 h-4 bg-[#261c9b] flex  shadow-2xs  justify-between sm:items-center sm:h-8 ">
                  <h1 className="text-xs font-[impact] text-white sm:text-xl sm:pl-5 sm:pt-2 ">
                    EDF X BETC{" "}
                  </h1>
                  <h1 className="text-xs font-[impact] text-white pr-1 sm:pr-3 sm:text-xl sm:pt-1">
                    X
                  </h1>
                </div>
                <div className="w-[100%] h-[75%] flex justify-start items-center sm:justify-start sm:items-start  sm:pl-4">
                  <p className="text-[15px] pl-1 text-[#261c9b] font-[arial] sm:text-xl font-bold sm:pt-2 ">
                    Animation.
                  </p>
                </div>
              </div>
              <video
                className="z-30 w-full h-[60%] 2xl:h-[80%] object-cover"
                src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/partie7_ayib4d.mp4"
                controls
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

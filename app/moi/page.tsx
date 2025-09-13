"use client";
//inchala ça marchee
import StarsAnimation from "@/componants/stars_animation";
import MenuButton from "@/componants/menu_button";
import React, { useEffect, useState } from "react";

function Page() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent)
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="w-screen h-screen ">
      <MenuButton />
      <div
        className="fixed inset-0 z-50  w-full  opacity-0 md:opacity-100 h-[screen]  pointer-events-none "
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/tv-frame_ff7ome.png')",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      />
      <div className="relative w-full h-[200vh] overflow-hidden animation-jedeviensfou">
        <StarsAnimation />
        <div className="w-full h-screen flex justify-center items-center flex-col">
          <div className="w-[80vw] md:w-[100vw] h-[70vh] flex justify-center items-center md:items-center overflow-hidden">
            <img
              src={
                isMobile
                  ? "https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/txt_moi_sbuwad.png"
                  : "https://res.cloudinary.com/dls80utio/image/upload/v1749647497/typo_moi_ordi_2_atd8if.png"
              }
              alt=""
              className="w-auto h-[30vh] md:w-[70vw] md:h-auto"
            />
          </div>
        </div>
        <div className="w-full h-screen flex justify-center items-center flex-col">
          <img
            src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422834/CV_xkxwbi.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default Page;

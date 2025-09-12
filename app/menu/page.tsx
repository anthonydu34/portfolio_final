"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Détection simple du mobile côté client
    if (typeof window !== "undefined") {
      const checkMobile = () => {
        setIsMobile(
          window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent)
        );
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);
      
      // Désactiver le scroll sur la page menu
      document.body.style.overflow = "hidden";
      
      return () => {
        window.removeEventListener("resize", checkMobile);
        // Réactiver le scroll quand on quitte la page
        document.body.style.overflow = "auto";
      };
    }
  }, []);

  if (isMobile) {
    return (
      <main className="flex flex-col items-center min-h-screen ">
        <div className="w-full max-w-[390px] bg-[#cccccc] bg-grid-pattern text-black">
          {/* Header */}
          <div className="py-6 text-center border-b-4 border-[#999999]">
            <h1 className="text-2xl tracking-widest">ALICIA</h1>
          </div>

          {/* Media Section */}
          <div className="p-8 flex justify-center">
            <div className="relative w-[220px] h-[140px] bg-[#dddddd] rounded-lg shadow-md border-4 border-[#999999]">
              <div className="absolute inset-2 bg-black overflow-hidden">
                <div className="relative w-full h-full">
                  <video
                    src="/fond_badge_626.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30"></div>
                </div>
              </div>
              <div className="absolute bottom-[-8px] left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-red-500"></div>
            </div>
          </div>

          {/* Navigation Grid - Top Row */}
          <div className="grid grid-cols-3 gap-1 px-4 mt-12">
            <a href="/creation" className="flex flex-col items-center p-2">
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422810/clef2_tb6cou.gif" alt="Création GIF" width={50} height={50} />
              </div>
              <span className="text-[#006600] text-xs mt-2">creation</span>
            </a>

            <a href="/pub" className="flex flex-col items-center p-2">
              <div className="w-16 h-16 flex items-center justify-center">
                <img
                  src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422870/pub_gif41_xkj7z2.gif"
                  alt="Pub GIF"
                  width={50}
                  height={50}
                />
              </div>
              <span className="text-black text-xs mt-2">PUB</span>
            </a>

            <a href="/moi" className="flex flex-col items-center p-2">
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422815/awgeForum_jzk9zu.gif" alt="Moi GIF" width={50} height={50} />
              </div>
              <span className="text-black text-xs mt-2">MOI</span>
            </a>
          </div>

          {/* Navigation Grid - Bottom Row */}
          <div className="grid grid-cols-3 gap-1 px-4 mt-4 mb-12">
            <a href="/contact" className="flex flex-col items-center p-2">
              <div className="w-16 h-16 flex items-center justify-center">
                <img
                  src="/contact_logo.gif"
                  alt="Contact"
                  width={50}
                  height={50}
                />
              </div>
              <span className="text-[#006600] text-xs mt-2">CONTACT</span>
            </a>

            <div
              onClick={() => router.push("/")}
              className="flex flex-col items-center p-2 cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422809/block_menu_izbguv.gif" alt="Plus GIF" width={50} height={50} />
              </div>
              <span className="text-[#FF6600] text-xs mt-2">PLUS</span>
            </div>
          </div>

          {/* Footer */}
          <div className="py-6 text-center text-[10px] text-gray-500">
            <p>© 2023 - 2025 AWGE</p>
            <div className="mt-1 space-x-4">
              Terms and Conditions Privacy Policy
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden h-screen w-screen">
      <div
        className="absolute inset-0 z-10 pointer-events-none w-full h-full"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/tv-frame_ff7ome.png')",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-0 flex items-center justify-center w-full h-full animation-jedeviensfou">
        <video
          className="menu-video"
          src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/fond_menu_gst9eb.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="relative h-full w-full z-50 flex items-center justify-center">
          <div
            className="w-full h-full flex justify-center items-center menu-background"
            style={{
              backgroundImage:
                "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422854/menu-background_uls6ms.jpg')",
            }}
          >
            <div className="w-[90%] sm:w-[70%] md:w-[56%] h-[55%] left-0 grid grid-cols-1 grid-rows-5 md:grid-cols-3 md:grid-rows-2 gap-2 md:gap-4 mt-20 md:mt-24">
              <div className="w-full h-full flex justify-start items-end">
                <div
                  className="flex justify-start hover:scale-110 items-center cursor-pointer md:items-end md:w-72  md:h-72"
                  onClick={() => {
                    router.push("/creation");
                    window.scrollTo(0, 0); // Force scroll to top
                  }}
                >
                  <div className="w-full h-full flex justify-end items-center flex-col gap-0">
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-10 md:h-10 scale-150 md:scale-200"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422810/clef2_tb6cou.gif"
                      alt="Création GIF"
                    />
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-28 -mt-2 md:-mt-1"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422816/creation2_khuvad.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="w-full h-full flex justify-start items-end">
                <div
                  className="flex left-0 justify-center hover:scale-110 items-center cursor-pointer md:justify-center md:items-end md:w-72  md:h-72"
                  onClick={() => {
                    router.push("/pub");
                    window.scrollTo(0, 0); // Force scroll to top
                  }}
                >
                  <div className="w-full h-full flex justify-end items-center flex-col gap-0">
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-10 md:h-10 scale-150 md:scale-200 rotate-[180deg]"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422870/pub_gif41_xkj7z2.gif"
                      alt="Pub GIF"
                    />
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-28 -mt-2 md:-mt-1"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422861/PUB2_y3rft0.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div
                className="  absolute  opacity-0 lg:opacity-100 lg:w-[30vw] lg:h-[45vh] 2xl:w-[26vw] 2xl:h-[50vh] xl:w-[30vw] xl:h-[50vh] top-0  xl:right-[10vw] lg:right-[10vw] 2xl:right-[15vw] flex justify-center items-center z-[200]"
                style={{
                  backgroundImage:
                    "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422809/badge_wy43yr.png')",
                  backgroundSize: "100% 100%",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              >
                <div className="flex items-center justify-center flex-col h-full w-[98%]">
                  <div className="w-[100%] h-[52%]"></div>
                  <div className="w-[100%] h-[48%] ">
                    {" "}
                    <video
                      className="z-50 rounded-br-2xl rounded-bl-2xl w-[100%] h-[100%] object-cover"
                      src="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/fond_badge_626_nnhgmr.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </div>
                </div>
              </div>
              <div className="absolute md:relative"></div>
              <div className="w-full h-full flex justify-start items-end">
                <div
                  className="flex  justify-center hover:scale-110 items-center cursor-pointer md:justify-start md:items-end md:w-72  md:h-72"
                  onClick={() => router.push("/moi")}
                >
                  <div className="w-full h-full flex justify-end items-center flex-col gap-0">
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-10 md:h-10 scale-150 md:scale-200"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422815/awgeForum_jzk9zu.gif"
                      alt="Moi GIF"
                    />
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-28 -mt-2 md:-mt-1"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422854/MOI2_iwtmxm.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="w-full h-full flex justify-start items-end">
                <div
                  className="flex  justify-center hover:scale-110 items-center cursor-pointer md:justify-start md:items-end md:w-72  md:h-72 md:flex-col"
                  onClick={() => router.push("/contact")}
                >
                  <div className="w-full h-full flex justify-end items-center flex-col gap-0">
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-10 md:h-10 scale-150 md:scale-200"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422811/contact_logo_lkfqpl.gif"
                      alt="Contact GIF"
                    />
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-28 -mt-2 md:-mt-1"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422810/CONTACT2_lfehec.png"
                      alt="Contact"
                    />
                  </div>
                </div>
              </div>
              <div className="w-full h-full flex justify-start items-end">
                <div
                  className="flex justify-center md:justify-start  hover:scale-110 items-center cursor-pointer md:items-end md:w-72  md:h-72 "
                  onClick={() => router.push("/")}
                >
                  <div className="w-full h-full flex justify-end items-center flex-col gap-0">
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-10 md:h-10 scale-150 md:scale-200"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422809/block_menu_izbguv.gif"
                      alt="Plus GIF"
                    />
                    <img
                      className="w-16 h-16 sm:w-20 sm:h-20 md:w-36 md:h-28 -mt-2 md:-mt-1"
                      src="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422860/PLUS2_u5y1xy.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

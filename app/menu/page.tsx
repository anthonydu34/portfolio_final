"use client"

import React, {  useEffect, useState } from 'react'
import { useRouter } from "next/navigation";
import { BackgroundOverlay } from '../../components/layout';
import {
  NavigationItem,
  DesktopNavigationItem,
  MediaPlayer,
  BadgeComponent,
  MobileHeader,
  MobileFooter
} from '../../components/menu';

function Page() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Détection simple du mobile côté client
    if (typeof window !== 'undefined') {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent));
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);
  if (isMobile) {
    return (
      <main className="flex flex-col items-center min-h-screen ">
        <div className="w-full max-w-[390px] bg-[#cccccc] bg-grid-pattern text-black">
          <MobileHeader title="ALICIA" />

          <MediaPlayer
            videoSrc="/fond_badge_626.mp4"
            isMobile={true}
            showRedDot={true}
          />

          {/* Navigation Grid - Top Row */}
          <div className="grid grid-cols-3 gap-1 px-4 mt-12">
            <NavigationItem
              href="/creation"
              iconSrc="/block_menu.gif"
              iconAlt="Shop"
              label="creation"
              labelColor="text-[#006600]"
              isMobile={true}
            />

            <NavigationItem
              href="/pub"
              iconSrc="/block_menu.gif"
              iconAlt="Shop"
              label="PUB"
              labelColor="text-black"
              isMobile={true}
            />

            <NavigationItem
              href="/moi"
              iconSrc="/block_menu.gif"
              iconAlt="DVD"
              label="MOI"
              labelColor="text-black"
              isMobile={true}
            />
          </div>

          {/* Navigation Grid - Bottom Row */}
          <div className="grid grid-cols-3 gap-1 px-4 mt-4 mb-12">
            <NavigationItem
              href="/contact"
              iconSrc="/contact_logo.gif"
              iconAlt="Contact"
              label="CONTACT"
              labelColor="text-[#006600]"
              isMobile={true}
            />
            <NavigationItem
              href="/"
              iconSrc="/awgeForum.gif"
              iconAlt="Forum"
              label="PLUS"
              labelColor="text-[#FF6600]"
              isMobile={true}
              onClick={() => router.push("/")}
            />
          </div>

          <MobileFooter
            copyright="AWGE"
            year="2023"
          />
        </div>
      </main>
    );
  }





  return (
    <div className='' >
      <BackgroundOverlay
        backgroundImage="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422876/tv-frame_ff7ome.png"
      />

      <div className="relative z-0 flex items-center justify-center w-screen h-screen animation-jedeviensfou">
        <MediaPlayer
          videoSrc="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/fond_menu_gst9eb.mp4"
        />

        <div className='relative h-full w-full z-50 flex items-center justify-center '>
          <div className='w-full h-full flex justify-center items-center'  style={{
            backgroundImage: "url('https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422854/menu-background_uls6ms.jpg')",
            backgroundSize: "60% 60%",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}>
            <div className='w-[56%] h-[55%] left-0 grid grid-cols-1 grid-rows-5 md:grid-cols-3 md:grid-rows-2 gap-4 mt-10'>
              <DesktopNavigationItem
                href="/creation"
                iconSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422810/clef2_tb6cou.gif"
                iconAlt="Création GIF"
                labelImageSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422816/creation2_khuvad.png"
              />

              <DesktopNavigationItem
                href="/pub"
                iconSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422870/pub_gif41_xkj7z2.gif"
                iconAlt="Pub GIF"
                labelImageSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422861/PUB2_y3rft0.png"
                iconClassName="rotate-[180deg]"
                containerClassName="w-full h-full flex justify-start items-end"
              />

              <BadgeComponent
                backgroundImage="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422809/badge_wy43yr.png"
                videoSrc="https://res.cloudinary.com/dls80utio/video/upload/f_auto,q_auto/fond_badge_626_nnhgmr.mp4"
              />

              <div className='absolute md:relative'></div>

              <DesktopNavigationItem
                href="/moi"
                iconSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422815/awgeForum_jzk9zu.gif"
                iconAlt="Moi GIF"
                labelImageSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422854/MOI2_iwtmxm.png"
                containerClassName="w-full h-full flex justify-start items-end"
              />

              <DesktopNavigationItem
                href="/contact"
                iconSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422811/contact_logo_lkfqpl.gif"
                iconAlt="Contact GIF"
                labelImageSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422810/CONTACT2_lfehec.png"
                labelClassName="w-full h-full md:w-36 md:h-28"
              />

              <DesktopNavigationItem
                href="/"
                iconSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422809/block_menu_izbguv.gif"
                iconAlt="Plus GIF"
                labelImageSrc="https://res.cloudinary.com/dls80utio/image/upload/q_auto,f_auto/v1748422860/PLUS2_u5y1xy.png"
                labelClassName="w-full h-full md:w-36 md:h-28 hover:scale-110"
                containerClassName="w-full h-full flex justify-start items-end"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page

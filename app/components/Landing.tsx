'use client'
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import KazakhstanClock from "@/app/common/Time";
import Logo from "../../public/Logo.svg"
import Image from "next/image"
import { Josefin_Sans} from "next/font/google";
import { TextPlugin } from 'gsap/TextPlugin';
import Magnetic from "../common/Magnetic"

const josefin = Josefin_Sans({
    subsets: ["latin"],
    display: 'swap',
});
if (typeof window !== "undefined") {
    gsap.registerPlugin(TextPlugin);
}


const Landing = () => {
    const container = useRef(null);
    const greyBoxRef = useRef(null);
    const wordSwapRef = useRef(null);

    useGSAP(() => {
        const words = ["digital.", "design.", "apps.", "platforms."];
        const loopTl = gsap.timeline({ repeat: -1, paused: true }); // Pause initially
        words.forEach((word) => {
            loopTl
                .to(wordSwapRef.current, { duration: 0.6, text: word, ease: "none" })
                .to({}, { duration: 1.2 })
                .to(wordSwapRef.current, { duration: 0.4, text: "", ease: "none" });
        });

        const masterTl = gsap.timeline({ delay: 0.2 });

        masterTl.from(greyBoxRef.current, {
            scaleX: 0,
            transformOrigin: "center center",
            duration: 1.5,
            ease: "expo.inOut",
            onStart: () => {
                gsap.set(greyBoxRef.current, { overflow: 'hidden' });
            },
        });

        masterTl.from('.animate-item-blur', {
            opacity: 0,
            duration: 1,
            ease: 'power1.out'
        }, "-=0.5");

        masterTl.from('.animate-item-bottom', {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            skewY: 3,
            duration: 1,
            ease: 'power4.out',
            onComplete: () => {
                loopTl.play();
            }
        }, "<");


    }, { scope: container });

    return (
        <main ref={container} className="h-screen w-full flex overflow-hidden relative select-none">
            <div className="absolute inset-0 flex flex-row justify-between items-center pointer-events-none z-20">
                <div className="w-px h-full bg-gray-200 ml-[40px]"></div>
                <div className="w-px h-full bg-gray-200"></div>
                <div className="w-px h-full bg-gray-200 mr-[40px]"></div>
            </div>
            <div ref={greyBoxRef} className="flex-1 flex mx-[80px] my-[106px] bg-gray-100 flex-row overflow-hidden relative z-10">
                <div className="w-1/2 h-full flex justify-center items-center">
                    <div className="animate-item-blur overflow-visible">
                        <Magnetic>
                            <Image
                                src={Logo}
                                alt="Logo"
                                draggable="false"
                            />
                        </Magnetic>

                    </div>
                </div>
                <div className={`${josefin.className} w-1/2 flex justify-between flex-col py-[80px] px-[60px]`}>
                    <div className="flex justify-between items-center animate-item-bottom">
                        <div className=""><KazakhstanClock /></div>
                        <div className="text-right text-2xl font-medium leading-[1]">Located<br/>in the<br/> Kazakhstan</div>
                    </div>
                    <div className="text-[96px] animate-item-bottom">
                        <h1 className="leading-[1]">JP<br/>Agency</h1>
                    </div>
                    <div className="">
                        <p className="text-[52px] font-medium leading-[1] animate-item-bottom">
                            <span className="text-2xl align-top mr-2 font-normal">(We are)</span>
                            <span className="">The engine<br/> behind your success,<br/> driven by </span>
                            <span ref={wordSwapRef} className="text-black border-r-2 border-black  cursor-blink"></span>
                        </p>
                    </div>
                </div>
            </div>

        </main>
    )
}
export default Landing
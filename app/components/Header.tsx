'use client';
import Magnetic from "../common/Magnetic"
import Link from 'next/link';
import {useTransitionRouter} from "next-view-transitions";



const Header = () => {
    const router = useTransitionRouter()

    function slideInOut(){
        document.documentElement.animate([
            {
                opacity: 1,
                transform: "translateY(0)",
            },{
                opacity: 0.2,
                transform: "translateY(-35%)",
            }
        ],{
            duration: 1500,
            easing: "cubic-bezier(0.87, 1, 0.13, 1)",
            fill: "forwards",
            pseudoElement: "::view-transition-old(root)",
        });

        document.documentElement.animate(
            [
                {
                    clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
                },
                {
                    clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
                }
            ], {
                duration: 1500,
                easing: "cubic-bezier(0.87, 1, 0.13, 1)",
                fill: "forwards",
                pseudoElement: "::view-transition-new(root)",
            }
        );
    }

    return (
        <>
            <header
                className="absolute top-0 z-10 flex w-full box-border items-center justify-between px-[80px]
                  py-[36px] text-black font-normal  text-[18px] select-none">
                <Link
                    onClick={(e) => {
                        e.preventDefault();
                        router.push("/", {
                            onTransitionReady: slideInOut,
                        });
                    }}
                    href="/"
                >
                    <Magnetic>
                        <div className="group flex cursor-pointer">
                            <p className="font-medium">JPA</p>
                        </div>
                    </Magnetic>
                </Link>



                <nav className="flex items-center justify-center gap-[40px]">
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            router.push("/work", {
                                onTransitionReady: slideInOut,
                            });
                        }}
                        href="/work"
                    >
                        <Magnetic>
                            <div className="group relative z-10 flex cursor-pointer flex-col ml-[24px]">
                                <p className="cursor-pointer">Work</p>
                                <div
                                    className="absolute top-[30px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 scale-0 rounded-full bg-black transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100"></div>
                            </div>
                        </Magnetic>
                    </a>

                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            router.push("/about", {
                                onTransitionReady: slideInOut,
                            });
                        }}
                        href="/about"
                    >
                        <Magnetic>
                            <div className="group relative z-10 flex cursor-pointer flex-col">
                                <p className="cursor-pointer">About</p>
                                <div
                                    className="absolute top-[30px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 scale-0 rounded-full bg-black transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100"></div>
                            </div>
                        </Magnetic>
                    </a>

                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            router.push("/service", {
                                onTransitionReady: slideInOut,
                            });
                        }}
                        href="/service"
                    >
                        <Magnetic>
                            <div className="group relative z-10 flex cursor-pointer flex-col]">
                                <p className="cursor-pointer">Service</p>
                                <div
                                    className="absolute top-[30px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 scale-0 rounded-full bg-black transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100"></div>
                            </div>
                        </Magnetic>
                    </a>

                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            router.push("/contact", {
                                onTransitionReady: slideInOut,
                            });
                        }}
                        href="/contact"
                    >
                        <Magnetic>
                            <div className="group relative z-10 flex cursor-pointer flex-col">
                                <p className="cursor-pointer">Contact</p>
                                <div
                                    className="absolute top-[30px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 scale-0 rounded-full bg-black transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100"></div>
                            </div>
                        </Magnetic>
                    </a>


                </nav>
                <Magnetic>
                    <div className="group flex cursor-pointer">
                        <p className="font-medium">EN</p>
                    </div>
                </Magnetic>

            </header>

        </>
    )
}
export default Header

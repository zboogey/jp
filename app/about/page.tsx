import React from 'react'
import Link from "next/link";
import Header from "@/app/components/Header"

const About = () => {
    return (
        <>
            <div className="h-screen flex">
                <Header />
                <div className="text-9xl flex justify-center items-center w-full">About</div>
            </div>
        </>

    )
}
export default About

"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useRef } from "react";


const HeroSection = () => {

    const imageRef = useRef();

    useEffect(() => {
        const imageElement = imageRef.current;
        if (!imageElement) return;

        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const scrollThreshold = 100; // Adjust this value to control when the animation starts

            if (scrollPosition > scrollThreshold) {
                imageElement.classList.add("scrolled");
            } else {
                imageElement.classList.remove("scrolled");
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return (
        <div className="pb-20 px-3">
            <div className="container mx-auto text-center">
                <h1 className="text-5xl md:text8xl lg:text-[105px] pb-8 gradient-title">Manage Your Finances <br />with Intelligence</h1>
                <p className="text-xl text-gray-600 mb-5 max-w-2xl mt-1 mx-auto">An AI-powered financial management platform that helps you track, analyse and optimize your spending with real-time insights.</p>
                <div className="flex justify-center space-x-4">
                    <Link href="/dashboard">
                        <Button className="px-8" size="lg">
                            Get Started
                        </Button>
                    </Link>
                    <Link href="/https://www.youtube.com">
                        <Button className="px-8" size="lg" variant={"outline"}>
                            Watch Demo
                        </Button>
                    </Link>
                </div>
                <div className="hero-image-wrapper">
                    <div ref={imageRef} className="hero-image">
                        <Image src='/banner.jpeg' alt="Dashboard Review" width={1280} height={720} className="rounded-lg shadow-2xl border mx-auto" />
                    </div>
                </div>
            </div>
        </div>
    )
}


export default HeroSection
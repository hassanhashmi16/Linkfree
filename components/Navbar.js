"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname(); // Corrected call
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true); // set this true when component mounts on client

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setShowNavbar(false); // Scrolling down
            } else {
                setShowNavbar(true); // Scrolling up
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    // Only show navbar on specific routes
    const shownavbar = ["/", "/generate"].includes(pathname);

    if (!isClient) return null; // prevent SSR rendering

    return (
        <>
            {shownavbar && (
                <nav
                    className={`
                    fixed top-0 left-0 right-0 z-50 bg-white h-[9vh] mx-[4vw] px-[2vw]
                    rounded-full shadow-2xl shadow-emerald-200 transition-transform duration-600 ease-in-out
                    ${showNavbar ? 'translate-y-[2vh]' : '-translate-y-[120%]'}
                `}
                >
                    <div className='h-full flex items-center justify-between'>
                        {/* Left: Logo */}
                        <div className="logo text-xl font-semibold text-emerald-700 cursor-pointer">
                            <Link href='/'>Linkfree</Link>
                        </div>

                        {/* Center: Navigation Links */}
                        <ul className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-[2vw] items-center text-gray-700 font-medium'>
                            <li className="hover:text-emerald-700 transition"><Link href='/'>Home</Link></li>
                            <li className="hover:text-emerald-700 transition"><Link href='/about'>About</Link></li>
                            <li className="hover:text-emerald-700 transition"><Link href='/contact'>Contact</Link></li>
                        </ul>

                        {/* Right: Auth Buttons */}
                        <div className="flex gap-2">
                            <button className='bg-emerald-600 text-white px-4 py-2 rounded-full hover:bg-emerald-700 transition duration-300'>
                                <Link href='/login'>Login</Link>
                            </button>
                            <button className='bg-white text-emerald-600 border border-emerald-600 px-4 py-2 rounded-full hover:bg-emerald-600 hover:text-white transition duration-300'>
                                <Link href='/login'>SignUp</Link>
                            </button>
                        </div>
                    </div>
                </nav>
            )}
        </>
    );
};

export default Navbar;

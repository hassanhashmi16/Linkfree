"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

  const [text, settext] = useState("")
  const router = useRouter()
  const createtree = () => {
    router.push(`/generate?handle=${text}`)
  }
  return (
    <main className="mt-[12vh] bg-white"> {/* Offset for navbar */}

      {/* Hero Section */}
      <section>
        <div className="flex flex-col lg:flex-row items-center justify-between px-[4vw] py-[8vh]">
          {/* Left Side: Text Content */}
          <div className="lg:w-1/2 w-full mb-4 lg:mb-0">
            <h1 className="text-green-400 font-bold text-5xl leading-tight">
              Everything you are. In one, simple link in bio.
            </h1>
            <p className="text-brown-200 mt-6 text-lg">
              Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="lg:w-1/2 w-full flex justify-center">
            <Image
              src="/unsplash2.png"
              width={600}
              height={600}
              alt="Vector graphic"
              className="object-contain"
            />
          </div>
        </div>
        <div className="flex lg:flex-row items-center gap-3 px-[4vw] pb-[8vh]">
          <input
            className="bg-white w-full lg:w-1/4 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            type="text"
            onChange={e => { settext(e.target.value) }}
            value={text}
            placeholder="Enter your handle"
          />
          <button
            onClick={() => { createtree() }}
            className="cursor-pointer bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition duration-300"
          >
            Claim your Linkfree
          </button>

        </div>
      </section>

      {/* Placeholder for Section 2 */}
      <section className="px-[4vw] py-[8vh] bg-[#e9c0e9]">
        <div className="flex flex-col lg:flex-row items-center justify-between px-[4vw] py-[8vh]">

          {/* left Side: Image */}
          <div className="relative w-full h-[400px] lg:w-1/2 flex justify-center">
            <Image
              src="/section2image.jpg"
              alt="Vector graphic"
              fill
              className="object-contain"
            />
          </div>
          {/* right Side: Text Content */}
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0">
            <h1 className="text-[#502274] font-extrabold text-5xl leading-tight">
              Create and customize your Linktree in minutes            </h1>
            <p className=" mt-6 text-sm">
              Connect your TikTok, Instagram, Twitter, website, store, videos, music, podcast, events and more. It all comes together in a link in bio landing page designed to convert.            </p>
          </div>


        </div>
      </section>

      {/* Additional Sections */}
      <section className="px-[4vw] py-[8vh]">
        {/* Add more content or components here */}
      </section>

    </main>
  );
}

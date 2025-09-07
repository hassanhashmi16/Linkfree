"use client"
import React from 'react';
import { useState } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import { useParams, useSearchParams } from 'next/navigation';

const Generate = () => {

  const searchparams = useSearchParams();

  // const [link, setlink] = useState("")
  // const [linktext, setlinktext] = useState("")
  const [links, setlinks] = useState([{ link: "", linktext: "" }])
  const [handle, sethandle] = useState(searchparams.get('handle'))
  const [pic, setpic] = useState("")

  const handlechange = (index, link, linktext) => {
    setlinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i == index) {
          return { link, linktext }
        }
        else {
          return item
        }
      })
    })
  }



  const addLink = () => {
    setlinks(links.concat([{link:"",linktext:""}]))
  }

  const submitlinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "links":links,
      "handle": handle,
      "pic":pic
    });
    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const r = await fetch("/api/add", requestOptions)
    const result = await r.json();
    if(result.success){
      toast.success(result.message)
          setlinks([])
          setpic("")
          sethandle("")
    }
    else{
      toast.error(result.message)
    }
    
  }



  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-screen bg-[#7abed4] pt-[12vh] sm:pt-[10vh]">

      <div className="flex flex-col items-center justify-start px-4 py-4 overflow-y-auto max-h-screen pb-10 scrollbar-custom">
        <h1 className="text-[#C2D816] lg:text-3xl sm:text-2xl text-xl text-center">Create your Linkfree</h1>

        {/* Step 1 */}
        <div className="flex flex-col gap-2 pt-6 justify-center lg:gap-3 w-full max-w-md items-center">
          <h2 className="text-white text-lg font-semibold w-fit">Step 1: Add your handle</h2>
          <input
            value={handle}
            className="bg-white/90 text-[#225AC0] placeholder:text-[#225AC0]/70 p-3 w-full rounded-xl font-medium shadow-md shadow-[#C2D816]/50 focus:ring-2 focus:ring-[#C2D816] outline-none transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            onChange={e => { sethandle(e.target.value) }}
            type="text"
            placeholder="Enter your handle"
          />
        </div>

        {/* Step 2 */}
        <div className="flex flex-col gap-2 pt-6 justify-center lg:gap-3 w-full max-w-md items-center">
          <h2 className="text-white text-lg font-semibold w-fit">Step 2: Add your links</h2>
          {links && links.map((item, index) => {
            return <div key={index} className="flex flex-col lg:flex-row gap-2 lg:gap-x-4 w-full">
              <input
                className="bg-white/90 text-[#225AC0] placeholder:text-[#225AC0]/70 p-3 w-full rounded-xl font-medium shadow-md shadow-[#C2D816]/50 focus:ring-2 focus:ring-[#C2D816] outline-none transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                type="text"
                value={item.linktext}
                onChange={e => { handlechange(index, item.link, e.target.value) }}
                placeholder="Enter Link text"
              />
              <input
                className="bg-white/90 text-[#225AC0] placeholder:text-[#225AC0]/70 p-3 w-full rounded-xl font-medium shadow-md shadow-[#C2D816]/50 focus:ring-2 focus:ring-[#C2D816] outline-none transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                type="text"
                value={item.link}
                onChange={e => { handlechange(index, e.target.value, item.linktext) }}
                placeholder="Enter link"
              />
            </div>
          })}
          <button
            className="bg-[#C2D816] text-white px-4 py-2 rounded-xl font-medium hover:bg-[#1a4ab0] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
            onClick={() => addLink()}
          >
            + Add Link
          </button>
        </div>
        {/* Step 3 */}
        <div className="flex flex-col gap-2 pt-6 justify-center lg:gap-3 w-full max-w-md items-center">
          <h2 className="text-white text-lg font-semibold w-fit">Step 3: Add Image and finalize</h2>
          <div className="flex flex-col lg:flex-row gap-2 lg:gap-x-4 w-full">
            <input 
              className="bg-white/90 text-[#225AC0] placeholder:text-[#225AC0]/70 p-3 w-full rounded-xl font-medium shadow-md shadow-[#C2D816]/50 focus:ring-2 focus:ring-[#C2D816] outline-none transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
              type="text"
              value={pic}
              onChange={e => { setpic(e.target.value) }}
              placeholder="Enter link to your picture"
            />

          </div>
          <button
            className="disabled:bg-gray-500 disabled:text-white mt-2 w-full bg-[#C2D816] text-blue-700 px-4 py-2 rounded-xl font-medium hover:bg-[#1a4ab0] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
          onClick={()=>{submitlinks()}}
          disabled={pic==""|| handle==""||links[0].linktext==""||links[0].link==""}
          >
            Create your Linkfree
          </button>

        </div>
      </div>

      {/* Right column with image */}
      <div className="hidden lg:flex items-center justify-center overflow-hidden">
        <img
          className="h-full w-full object-cover object-center"
          src="/unsplash4.jpg"
          alt="Login"
        />
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        theme="light"
      />
    </div>
  );
};

export default Generate;

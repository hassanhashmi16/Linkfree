import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {

  const { handle } = await params;
  
  const client = await  clientPromise
  const db = client.db("linkfree")
    const collection = db.collection("links")

    const item= await collection.findOne({handle: handle})
    if(!item)
      {return notFound()}

  

  // const item2 = {
  //   "_id": { "$oid": "6856bc39014b52ee24d31e71" },
  //   "links": [
  //     {
  //       "link": "https://www.youtube.com/@HassyCodes",
  //       "linktext": "Youtube"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     },
  //     {
  //       "link": "https://twitter.com/HassyCodes",
  //       "linktext": "Twitter"
  //     }
  //   ],
  //   "handle": "hassycodes",
  //   "pic": "https://www.kaizengroup.es/wp-content/uploads/bfi_thumb/stevejobsbig-35j7nynk8topdvfvsv3im8.jpg"
  // };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] overflow-hidden">

      {/* Glass Specks */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white/20 rounded-full blur-[1px] animate-speck"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* CyberCard */}
      {item && 
      <div className="relative z-10 w-[90%] max-w-4xl bg-white/5 border border-white/20 backdrop-blur-xl rounded-3xl shadow-2xl p-10 flex flex-col md:flex-row items-center gap-10 overflow-hidden">

        {/* Profile Picture */}
        <div className="relative group">
          <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 p-[3px] animate-pulse">
            <img src={item.pic} alt="profile" className="rounded-full w-full h-full object-cover" />
          </div>
        </div>

        {/* Info & Links */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight drop-shadow-glow">
            @{item.handle}
          </h1>

          <div className="space-y-4">
            {item.links.map((link, index) => (
              <div
                key={index}
                className="fancy-link-glow relative block w-full text-center py-3 px-6 text-white font-medium rounded-xl overflow-hidden border border-white/20 backdrop-blur-md transition-all duration-300 bg-white/10 hover:bg-white/20 shadow-lg"
              >
                <Link target="_blank" href={link.link} className="relative z-10">
                  {link.linktext}
                </Link>
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 opacity-30 blur-lg scale-110 transition-all duration-500 group-hover:opacity-40" />
              </div>
            ))}
          </div>
        </div>
      </div>}
    </div>
  );
}

const Page14 = () => {
  return (
    <div  className="relative h-[60vh] w-screen bg-black">

      {/* ITEM 1 */}
      <div className="relative flex items-center justify-between h-1/3 w-full text-white font-[a]
                  border-t border-b border-white/30 group overflow-hidden" style={{padding:'5vh'}}>

        <h1 className="text-[3vw] font-thin relative z-10">Twitter</h1>
        <i className="ri-arrow-right-up-line text-[2.4vw] font-thin relative z-10"></i>

        <div className="absolute left-1/2 top-1/2 w-full h-0 bg-[#0a3cce]
                    -translate-x-1/2 -translate-y-1/2
                    transition-all duration-500 ease-in-out
                    group-hover:h-full">
        </div>
      </div>

      {/* ITEM 2 */}
      <div className="relative flex items-center justify-between h-1/3 w-full text-white font-[a]
                  border-t border-b border-white/30 group overflow-hidden" style={{padding:'5vh'}}>

        <h1 className="text-[3vw] font-thin relative z-10">LinkedIn</h1>
        <i className="ri-arrow-right-up-line text-[2.4vw] font-thin relative z-10"></i>

        <div className="absolute left-1/2 top-1/2 w-full h-0 bg-[#0a3cce]
                    -translate-x-1/2 -translate-y-1/2
                    transition-all duration-500 ease-in-out
                    group-hover:h-full">
        </div>
      </div>

      {/* ITEM 3 */}
      <div className="relative flex items-center justify-between  h-1/3 w-full text-white font-[a]
                  border-t border-b border-white/30 group overflow-hidden" style={{padding:'5vh'}}>

        <h1 className="text-[3vw] font-thin relative z-10">Instagram</h1>
        <i className="ri-arrow-right-up-line text-[2.4vw] font-thin relative z-10"></i>

        <div className="absolute left-1/2 top-1/2 w-full h-0 bg-[#0a3cce]
                    -translate-x-1/2 -translate-y-1/2
                    transition-all duration-500 ease-in-out
                    group-hover:h-full">
        </div>
      </div>

    </div>

  );
};

export default Page14;
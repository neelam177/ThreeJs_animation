// const Page8 = () => {
//   return (
//     <div className="relative h-screen w-screen bg-[#0a3cce]">
//       <video 
//         className="h-full w-full object-cover"
//         autoPlay 
//         loop 
//         muted
//       >
//         {/* Video source will be added here */}
//       </video>
      
//       <div className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2 text-center" style={{fontFamily: 'var(--font-jost)'}}>
//         <h1 className="text-white mb-[2vw] text-[5vw] font-thin">
//           MAKE REAL ESTATE AGILE
//         </h1>
//         <button className="px-8 py-5 rounded-full border-none bg-white text-[#0a3cce]">
//           LEARN MORE
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Page8;


const Page8 = () => {
  return (
    <div className="relative h-screen w-screen bg-[#0a3cce]">
      <video 
        src="https://thisismagma.com/wp-content/themes/magma/assets/home/glass/1.webm?2"
        className="h-full w-full object-cover"
        autoPlay 
        loop 
        muted
      />
      
      <div 
        className="absolute text-center"
        style={{
          bottom: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-jost)'
        }}
      >
        <h1 
          className="text-white font-thin"
          style={{
            marginBottom: '2vw',
            fontSize: '5vw'
          }}
        >
          Magma DTT
        </h1>
        <button 
          className="rounded-full border-none bg-white text-[#0a3cce]"
          style={{
            padding: '20px 30px'
          }}
        >
          LEARN MORE
        </button>
      </div>
    </div>
  );
};

export default Page8;
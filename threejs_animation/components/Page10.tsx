const Page10 = () => {
  return (
    <div className="relative h-screen w-screen bg-[#0a3cce]">
      <div className="h-full w-[60%] relative left-[40%]">
        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{fontFamily: 'var(--font-jost)'}}>
          <h1 className="text-[2vw]">
            INNOVATION
          </h1>
          <p className="mt-[2vw] text-[1.3vw] w-[80%]">
            Magma is committed to making real estate development more efficient, transparent, and sustainable.
          </p>
        </div>
        
        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{fontFamily: 'var(--font-jost)'}}>
          <h1 className="text-[2vw]">
            SUSTAINABILITY
          </h1>
          <p className="mt-[2vw] text-[1.3vw] w-[80%]">
            Our platform enables users to optimize building performance and reduce environmental impact.
          </p>
        </div>
        
        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{fontFamily: 'var(--font-jost)'}}>
          <h1 className="text-[2vw]">
            COLLABORATION
          </h1>
          <p className="mt-[2vw] text-[1.3vw] w-[80%]">
            Connect all stakeholders in a unified digital environment for better decision making.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page10;
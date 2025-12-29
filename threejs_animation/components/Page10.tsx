const Page10 = () => {
  return (
    <div className="relative h-screen w-screen bg-[#0a3cce]">
      <div className="h-full w-[60%] relative left-[40%]">
        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{ fontFamily: 'var(--font-jost)' }}>
          <h1 className="text-[2vw]">
            Web3 platform
          </h1>
          <p className=" mt-[5vw] text-[1.3vw] w-[80%]">
            Magma is a Web3 platform for all real estate stakeholders, which provides users with the ability to manage interactions between physical and digital assets through unique, and collectively generated, 3D representations of their buildings.          </p>
        </div>

        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{ fontFamily: 'var(--font-jost)' }}>
          <h1 className="text-[2vw]">
            The Digital Twin Token: The building’s unique digital copy
          </h1>
          <p className="mt-[2vw] text-[1.3vw] w-[80%]">
            Magma uses blockchain technology to record essential data, which enables transparent, traceable, and immutable streams of information to be readily accessible to its users. Magma smart contracts are built with this blockchain data to expedite tasks like requests for proposals, lease agreements, and services arrangements.          </p>
        </div>

        <div className="flex items-start flex-col h-[33.3%] w-full text-white" style={{ fontFamily: 'var(--font-jost)' }}>
          <h1 className="text-[2vw]">
            An Index of digitization
          </h1>
          <p className="mt-[2vw] text-[1.3vw] w-[80%]">
            The Magma Index provides valuable insight for decision-making regarding data-sharing, service-creating, and operational/environmental expectations.          </p>
        </div>
      </div>
    </div>
  );
};

export default Page10;
const Page12 = () => {
  return (
    <div 
      className="relative h-screen w-screen"
      style={{
        backgroundColor: '#02268e'
      }}
    >
      <div 
        className="absolute text-white"
        style={{
          top: '20%',
          right: '10%',
          fontFamily: 'var(--font-jost)'
        }}
      >
        <h1 
          className="font-thin"
          style={{ fontSize: '5vw' }}
        >
          Featured In
        </h1>
        <p 
          style={{ fontSize: '1.3vw' }}
        >
          Thrilled to have been featured in several prominent media <br /> 
          outlets and leading professionals across the world's best <br /> 
          real estate and web3 institutions.
        </p>
      </div>
    </div>
  );
};

export default Page12;
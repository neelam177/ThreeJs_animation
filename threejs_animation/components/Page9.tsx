const Page9 = () => {
  return (
    <div className="flex relative h-screen w-screen bg-[#0a3cce]">
      <div className="h-full w-[40%] relative" style={{ fontFamily: 'var(--font-jost)' }}>
        <h1 className="absolute top-[40%] right-[5%] transform -translate-y-1/2 text-[5vw] font-thin text-white leading-none">
          What is <br/>
          Magma?
        </h1>
      </div>

      <div className="h-full w-[60%] relative">
        <div
          className="h-1/2 w-[85%] rounded-[10px] absolute top-1/2 transform -translate-y-1/2 left-[5%]"
          style={{
            backgroundImage: 'url(https://thisismagma.com/wp-content/uploads/2023/04/magma.wp2.cubdev.com-home-1.jpeg)',
            backgroundSize: 'cover'
          }}
        >
        </div>
      </div>
    </div>
  );
};

export default Page9;
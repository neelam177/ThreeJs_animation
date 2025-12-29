const Page11 = () => {
  return (
    <div 
      className="relative w-screen bg-white"
      style={{
        height: '110vh',
        fontFamily: 'var(--font-jost)'
      }}
    >
      <h1 
        className="absolute text-black font-thin"
        style={{
          top: '5%',
          left: '10%',
          fontSize: '4vw'
        }}
      >
        Recent Blog
      </h1>
      
      {/* Container for all blog posts starting at 18% */}
      <div style={{ position: 'relative', top: '18%' }}>
        {/* Blog Post 1 */}
        <div 
          className="flex relative w-full"
          style={{
            marginBottom: '2vw',
            height: '24vh'
          }}
        >
          <div 
            className="relative rounded-[10px] overflow-hidden"
            style={{
              height: '100%',
              width: '40%',
              left: '5%'
            }}
          >
            <img 
              src="https://thisismagma.com/wp-content/uploads/2023/05/thisismagma.com-magma-a-la-3eme-edition-du-tech-talk-de-cbre-france-1684942208038.jpeg" 
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div 
            className="absolute text-black h-full"
            style={{
              paddingTop: '5vw',
              left: '50%',
              width: '50%'
            }}
          >
            <h4 className="font-thin">MAY 30,2023</h4>
            <h1 style={{ fontSize: '2vw' }}>
              Magma At CBRE France's 3rd Tech Talk
            </h1>
          </div>
        </div>

        {/* Blog Post 2 */}
        <div 
          className="flex relative w-full"
          style={{
            marginBottom: '2vw',
            height: '24vh'
          }}
        >
          <div 
            className="relative rounded-[10px] overflow-hidden"
            style={{
              height: '100%',
              width: '40%',
              left: '5%'
            }}
          >
            <img 
              src="https://thisismagma.com/wp-content/uploads/2023/05/thisismagma.com-workshop-blockchain-et-actif-digitaux-sba-16-min-scaled.jpg" 
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div 
            className="absolute text-black h-full"
            style={{
              paddingTop: '5vw',
              left: '50%',
              width: '50%'
            }}
          >
            <h4 className="font-thin">MAY 30,2023</h4>
            <h1 style={{ fontSize: '2vw' }}>
              Magma At CBRE France's 3rd Tech Talk
            </h1>
          </div>
        </div>

        {/* Blog Post 3 */}
        <div 
          className="flex relative w-full"
          style={{
            marginBottom: '2vw',
            height: '24vh'
          }}
        >
          <div 
            className="relative rounded-[10px] overflow-hidden"
            style={{
              height: '100%',
              width: '40%',
              left: '5%'
            }}
          >
            <img 
              src="https://thisismagma.com/wp-content/uploads/2023/03/magma.wp2.cubdev.com-exploring-the-potential-of-real-estate-tokenization-digital-twins-magma.png" 
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div 
            className="absolute text-black h-full"
            style={{
              paddingTop: '5vw',
              left: '50%',
              width: '50%'
            }}
          >
            <h4 className="font-thin">MAY 30,2023</h4>
            <h1 style={{ fontSize: '2vw' }}>
              Magma At CBRE France's 3rd Tech Talk
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page11;
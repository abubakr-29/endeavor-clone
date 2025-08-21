import BgVideo from "../../assets/Cristiano_Ronaldo.mp4";

const Hero = () => {
  return (
    <section className="relative h-[110vw] lg:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={BgVideo}
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 sm:px-8 md:px-12 lg:px-16">
        <h1 className="text-md sm:text-lg md:text-xl font-semibold italic text-[#D9CBB3] mb-3 tracking-widest fade-in-up">
          ENDEAVOR IS
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold uppercase text-white leading-[1.2] tracking-wide fade-in-up">
          Global Sports <br className="hidden sm:block" />
          and Entertainment
        </h2>
      </div>
    </section>
  );
};

export default Hero;

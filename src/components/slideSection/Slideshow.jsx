import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    subHeading: "WE OWN",
    title: "PREMIUM SPORTS AND ENTERTAINMENT CONTENT.",
    image:
      "https://i.pinimg.com/1200x/3f/25/52/3f2552978b2e7645b21b079398d6dfaf.jpg",
  },
  {
    id: 2,
    subHeading: "WE CREATE",
    title: "EXCEPTIONAL DIGITAL EXPERIENCES.",
    image:
      "https://i.pinimg.com/736x/a6/c9/de/a6c9dead67a4f32f082c0b9da86a7717.jpg",
  },
  {
    id: 3,
    subHeading: "WE TRANSFORM",
    title: "IDEAS INTO COMPELLING STORIES.",
    image:
      "https://i.pinimg.com/736x/dc/4b/47/dc4b47fcf299bb6d24546418892193e2.jpg",
  },
];

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Touch events for mobile
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }

    setIsAutoPlaying(true);
  };

  // Mouse events for desktop
  const onMouseDown = (e) => {
    setTouchEnd(null);
    setTouchStart(e.clientX);
    setIsDragging(true);
    setIsAutoPlaying(false);
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    setTouchEnd(e.clientX);
  };

  const onMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (!touchStart || !touchEnd) {
      setIsAutoPlaying(true);
      return;
    }

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }

    setIsAutoPlaying(true);
  };

  const onMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setIsAutoPlaying(true);
    }
  };

  return (
    <section className="container mx-auto overflow-hidden px-4 pt-22">
      {/* Fixed Heading */}

      <div>
        <h1 className="text-sm font-medium mb-2 tracking-wider uppercase">
          WHO WE ARE
        </h1>
        <div className="w-[1px] h-10 bg-black"></div>
      </div>

      <div
        className="relative  cursor-grab active:cursor-grabbing select-none"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
      >
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`transition-opacity duration-1000 ${
              index === currentSlide
                ? "opacity-100"
                : "opacity-0 absolute inset-0"
            }`}
          >
            {/* Layout Container */}
            <div className="flex flex-col">
              {/* Top Section with Text */}
              <div className="flex items-center justify-start pt-2 pb-8">
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <h2 className="font-special2 font-[500] italic text-2xl md:text-3xl lg:text-4xl">
                      {slide.subHeading}
                    </h2>

                    {/* Slide Indicators */}
                    <div className="flex space-x-2">
                      {slides.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => goToSlide(index)}
                          onMouseEnter={() => setIsAutoPlaying(false)}
                          onMouseLeave={() => setIsAutoPlaying(true)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentSlide
                              ? "bg-gray-800 scale-125"
                              : "bg-gray-400 hover:bg-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h1 className="font-special2 text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight">
                    {slide.title}
                  </h1>
                </div>
              </div>

              {/* Bottom Section with Image */}
              <div className="relative">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/10"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Slideshow;

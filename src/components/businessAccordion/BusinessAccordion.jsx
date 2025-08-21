import { useState } from "react";
import { MoveDown } from "lucide-react";
import BusinessGallery from "./BusinessGallery";

const BusinessAccordion = () => {
  const accordionData = [
    {
      id: "owned-sports",
      title: "OWNED SPORTS",
      content:
        "Content about owned sports properties, leagues, and franchises that the company owns and operates.",
      galleryItems: [
        {
          title: "WME",
          description:
            "WME represents the world's greatest artists, content creators and talent across books, digital media, fashion, film, food, music, sports, television, and theater.",
          image: "https://picsum.photos/400/300?random=1",
          overlay: "WME",
          visitLink: "#",
        },
        {
          title: "ONE SIXTY/NINETY",
          description:
            "1GOver90 is a full-service cultural marketing agency that helps brands stay connected to what their consumers care about most.",
          image: "https://picsum.photos/400/300?random=2",
          overlay: "ONE SIXTY/NINETY",
          visitLink: "#",
        },
        {
          title: "ENDEAVOR ANALYTICS",
          description:
            "Endeavor Analytics provides comprehensive intelligence on a global scale through data services, valuation, experiential, and analytics.",
          image: "https://picsum.photos/400/300?random=3",
          overlay: "ENDEAVOR ANALYTICS",
          visitLink: "#",
        },
      ],
    },
    {
      id: "representation",
      title: "REPRESENTATION",
      content:
        "Information about talent representation services, athlete management, and agency operations.",
      galleryItems: [
        {
          title: "Talent Agency",
          description: "Professional talent representation services.",
          image: "https://picsum.photos/400/300?random=4",
          visitLink: "#",
        },
      ],
    },
    {
      id: "events-experiences-rights",
      title: "EVENTS, EXPERIENCES & RIGHTS",
      content:
        "Details about event management, experiential marketing, media rights, and licensing operations.",
      galleryItems: [],
    },
  ];

  const [openItem, setOpenItem] = useState(accordionData[0].id);

  const toggleItem = (itemId) => {
    setOpenItem(openItem === itemId ? null : itemId);
  };

  return (
    <section>
      <div className="w-full">
        {accordionData.map((item) => (
          <div key={item.id} className="border-b border-gray-900">
            <div className="container mx-auto px-6 md:px-8 lg:px-4">
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full py-8 px-0 bg-transparent border-none cursor-pointer hover:bg-transparent focus:outline-none group"
              >
                <div className="flex items-center justify-between w-full">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black tracking-wide text-left">
                    {item.title}
                  </h2>
                  <MoveDown
                    className={`h-8 w-8 shrink-0 text-black transition-transform duration-300 ${
                      openItem === item.id ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openItem === item.id
                    ? "max-h-[2000px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-8 pt-0">
                  {/* Text Content */}
                  <div className="max-w-3xl mb-6">
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {item.content}
                    </p>
                  </div>

                  {/* Gallery */}
                  <BusinessGallery items={item.galleryItems} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BusinessAccordion;

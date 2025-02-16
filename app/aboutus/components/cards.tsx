import React from 'react';

interface Article {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category?: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "AEGIS, Shield of the Fleet",
    description: "During the tension-filled 1960s, as Russian and American submarines and surface combatants carefully jockeyed for position across the globe, Soviet engineers quietly turned their attention toward a new weapon capable of breaking the longstanding naval stalemate.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/lantirn/lantirn-lead.jpg.pc-adaptive.768.medium.jpg",
    category: "Naval Defense"
  },
  {
    id: 2,
    title: "Ad Astra: Real Life Engineers Influencing Hollywood",
    description: "Learn how Lockheed Martin partnered with Ad Astra's film creative team to share what it's really like to live and work in deep space.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/a2100/a2100-lead.jpg.pc-adaptive.768.medium.jpg",
    category: "Space & Film"
  },
  {
    id: 3,
    title: "Air Power Wonder: the B-10",
    description: "When the first candidate for a new bomber for the U.S. Army Air Corps, a tri-motor aircraft from Henry Ford, ascended into the skies over Wright Field near Dayton, Ohio, in the fall of 1932, U.S. military officials were hesitant.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/aegis/aegis-sunset-lead.jpg.pc-adaptive.768.medium.jpg",
    category: "Aviation History"
  },
  {
    id: 4,
    title: "America's Weather Sentinel in the Sky: GOES-R",
    description: "One of the earliest weather maps was a crude drawing of Edmund Halley about 300 years ago—before he observed the famous comet he's better known for—showing an approximation of prevailing wind directions over the oceans of the world.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/copperhead/PC009-001-copperhead.jpg.pc-adaptive.768.medium.jpg",
    category: "Space Technology"
  },
  {
    id: 5,
    title: "Aviation Archaeology: Drawing From the Past",
    description: "Every so often employees at Lockheed Martin Aeronautics are asked to clean house. They go through their desk drawers and file cabinets to discard old and unnecessary materials to make space for the new.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/f-111/f-111-lead.jpg.pc-adaptive.768.medium.jpg",
    category: "Heritage"
  },
  {
    id: 6,
    title: "B-57",
    description: "On July 20, 1953, Martin Marietta's chief test pilot O.E. Pat Tibbs climbed aboard the company's inaugural B-57 bomber for its first official test flight - a day military officials had been anxiously awaiting for the previous three years.",
    imageUrl: "https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/photo/historical-programs/fbm/ssb-740-uss-rhode-island-sunset-1920.jpg.pc-adaptive.768.medium.jpg",
    category: "Aviation History"
  }
];

const ArticleGrid = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div 
            key={article.id}
            className="group relative bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              {/* {article.category && (
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-white/90 text-gray-800 text-xs font-semibold rounded-full">
                  {article.category}
                </span>
              )} */}
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                {article.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                {article.description}
              </p>
              <button className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                LEARN MORE
                <svg 
                  className="ml-2 w-4 h-4 transform transition-transform group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 5l7 7-7 7" 
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleGrid;
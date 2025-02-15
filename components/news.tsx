import React from 'react';
import Image from 'next/image';

const LatestNews = () => {
  const news = [
    {
      date: 'JAN 28, 2025',
      type: 'STORY',
      title: 'Fourth Quarter 2024 Recap',
      image: '/api/placeholder/800/500',
      link: '#'
    },
    {
      date: 'JAN 15, 2025',
      type: 'STORY',
      title: 'The Power of Digital Twins',
      image: '/api/placeholder/800/500',
      link: '#'
    },
    {
      date: 'JAN 06, 2025',
      type: 'STORY',
      title: 'Lockheed Martin CEO Reinforces F-35 Role in 21st Century Security',
      image: '/api/placeholder/800/500',
      link: '#'
    }
  ];

  return (
    <section className="w-screen py-12">
      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">[05]</span>
            <h2 className="text-xl font-medium">LATEST NEWS</h2>
            <div className="w-8 h-0.5 bg-black ml-2"></div>
          </div>
          <a href="#" className="text-sm hover:underline">
            View All
          </a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <article key={index} className="group">
              <a href={item.link} className="block">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                
                {/* Content */}
                <div className="space-y-2">
                  <div className="flex gap-4 text-sm">
                    <span className="text-gray-600">{item.date}</span>
                    <span className="text-blue-600">{item.type}</span>
                  </div>
                  <h3 className="text-xl font-medium group-hover:underline">
                    {item.title}
                  </h3>
                  <div className="pt-2">
                    <span className="text-sm font-medium hover:underline">
                      READ MORE
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
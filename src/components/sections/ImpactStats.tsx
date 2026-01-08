import React from 'react';

const ImpactStats = () => {
  const stats = [
    { label: 'Dogs Rescued', value: '1,200+' },
    { label: 'Happy Adoptions', value: '980+' },
    { label: 'Years Active', value: '12' },
    { label: 'Active Volunteers', value: '150+' },
  ];

  return (
    <section className="bg-primary py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</span>
              <span className="text-sm md:text-base font-medium opacity-90 uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;


import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-100">
        <span className="text-red-500 font-mono text-2xl">04.</span> Core Competencies
      </h2>
      <div className="max-w-4xl mx-auto divide-y divide-gray-700/50">
        {categories.map((category) => (
          <div key={category} className="py-5 grid gap-3 md:grid-cols-4">
            <h3 className="text-sm font-bold text-red-400 uppercase tracking-widest pt-1.5">{category}</h3>
            <ul className="md:col-span-3 flex flex-wrap gap-2">
              {SKILLS.filter((skill) => skill.category === category).map((skill) => (
                <li key={skill.name} className="bg-gray-800/80 border border-gray-700/60 text-gray-300 text-sm px-3 py-1.5 rounded-md">{skill.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

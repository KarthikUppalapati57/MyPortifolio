import React from 'react';
import { useSkills } from '../useSkills';

const Skills: React.FC = () => {
  const skills = useSkills();

  return (
    <section id="skills" className="py-24">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-100">
        <span className="text-red-500 font-mono text-2xl">04.</span> Core Competencies
      </h2>
      <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
        {Object.entries(skills).map(([category, list]) => (
          <div key={category} className="rounded-xl border border-gray-700/60 bg-gray-900/80 p-6 transition-colors hover:border-red-500/50">
            <h3 className="text-lg font-bold text-gray-50 mb-4 pb-3 border-b border-red-500/30">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((skill) => (
                <li key={skill} className="bg-gray-800/80 border border-gray-700/60 text-gray-300 text-sm px-3 py-1.5 rounded-md">{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

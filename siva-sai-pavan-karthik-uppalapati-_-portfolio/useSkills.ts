import { useEffect, useState } from 'react';
import bundled from './skills.json';

// Edit this file on GitHub and the live site picks it up, no redeploy.
const URL_ = 'https://raw.githubusercontent.com/KarthikUppalapati57/MyPortifolio/main/skills.json';

type Skills = Record<string, string[]>;

const valid = (d: unknown): d is Skills =>
  !!d && typeof d === 'object' && !Array.isArray(d) && Object.values(d).length > 0 &&
  Object.values(d).every(l => Array.isArray(l) && l.every(s => typeof s === 'string'));

// A missing or broken file falls back to the copy built into the site.
export function useSkills(): Skills {
  const [data, setData] = useState<Skills>(bundled);
  useEffect(() => {
    fetch(URL_)
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(d => { if (valid(d)) setData(d); else console.warn('skills.json is invalid'); })
      .catch(e => console.warn('skills.json not loaded', e));
  }, []);
  return data;
}

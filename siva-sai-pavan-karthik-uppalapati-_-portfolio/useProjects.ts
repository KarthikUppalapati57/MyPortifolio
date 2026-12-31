import { useEffect, useState } from 'react';
import bundled from './projects.json';
import { Project } from './types';

// Edit this file on GitHub and the live site picks it up (a few minutes of caching), no redeploy.
const URL_ = 'https://raw.githubusercontent.com/KarthikUppalapati57/MyPortifolio/main/projects.json';

type Data = { projects: Project[]; mini: Project[] };

const link = (v: unknown) => v === undefined || (typeof v === 'string' && /^(https:\/\/|\/logos\/)/.test(v));
const valid = (list: unknown): list is Project[] =>
  Array.isArray(list) && list.every(p =>
    p && typeof p.title === 'string' && typeof p.description === 'string' &&
    Array.isArray(p.tags) && p.tags.every((t: unknown) => typeof t === 'string') &&
    link(p.imageUrl) && link(p.liveUrl) && link(p.sourceUrl));

// A missing or broken file falls back to the copy built into the site.
export function useProjects(): Data {
  const [data, setData] = useState<Data>(bundled);
  useEffect(() => {
    fetch(URL_)
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(d => { if (valid(d.projects) && valid(d.mini)) setData(d); else console.warn('projects.json is invalid'); })
      .catch(e => console.warn('projects.json not loaded', e));
  }, []);
  return data;
}

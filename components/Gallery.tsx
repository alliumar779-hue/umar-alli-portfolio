"use client";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/lib/projects";

export default function Gallery() {
  const [active, setActive] = useState<{src:string; title:string} | null>(null);
  const all = gallery.flatMap(group => group.images.map(src => ({src, title:group.title})));
  const current = active ? all.findIndex(item => item.src === active.src) : -1;
  const move = (direction:number) => { const next = (current + direction + all.length) % all.length; setActive(all[next]); };
  return <>
    <div className="gallery-grid">
      {gallery.map((group, index) => <div className={`gallery-group gallery-group-${index}`} key={group.title}>
        <div className="gallery-group-head"><div><h3>{group.title}</h3><span>{group.type}</span></div><span className="gallery-count">{String(group.images.length).padStart(2,"0")}</span></div>
        <div className="gallery-images">{group.images.map((src,i) => <button key={src} className="gallery-image" onClick={() => setActive({src,title:group.title})} aria-label={`View ${group.title} image ${i+1}`}><img src={src} alt={`${group.title} design ${i+1}`} loading="lazy"/></button>)}</div>
      </div>)}
    </div>
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${active.title} image viewer`} onClick={() => setActive(null)}>
      <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close viewer"><X/></button>
      <button className="lightbox-prev" onClick={e => {e.stopPropagation();move(-1)}} aria-label="Previous image"><ChevronLeft/></button>
      <img src={active.src} alt={`${active.title} design`} onClick={e => e.stopPropagation()}/>
      <button className="lightbox-next" onClick={e => {e.stopPropagation();move(1)}} aria-label="Next image"><ChevronRight/></button>
      <span className="lightbox-caption">{active.title} · {current+1} / {all.length}</span>
    </div>}
  </>;
}

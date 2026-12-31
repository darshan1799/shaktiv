'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const slides = ['machine-stretch.webp', 'film-production.jpg', 'machine-rolls.jpg'];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setSlide(i => (i + 1) % slides.length), 8000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <>
      <div className="intro" aria-hidden="true">
        <span className="emblem" />
        <div>{Array.from('SHAKTIV', (letter, i) => <span style={{animationDelay: i * 65 + 'ms'}} key={i}>{letter}</span>)}</div>
        <small>Stretch film exports · India</small>
      </div>
      <section className="hero">
        {slides.map((file, i) => <div key={file} className={'scene ' + (slide === i ? 'current' : '')}
          style={{backgroundImage: 'url(/images/' + file + ')'}} />)}
        <div className="container-x">
          <div className="hero-copy">
            <p className="eyebrow">Shaktiv Overseas</p>
            <h1><span>Cast stretch</span> <span>film for</span> <span>UK distribution</span></h1>
            <p className="tagline">Made in India. Delivered to Europe.</p>
            <p className="description">We manufacture hand and machine stretch film from 100% virgin LLDPE. Choose your roll size and thickness for direct shipment to the UK and Europe.</p>
            <Link className="btn-primary" href="#products">Explore our products <span>→</span></Link>
          </div>
          <div className="hero-foot">
            <span>Gujarat &nbsp; / &nbsp; London</span>
            <div className="flex items-center">
              {slides.map((file, i) => <button key={file} aria-label={'Show image ' + (i + 1)} aria-pressed={slide === i}
                onClick={() => { setSlide(i); setPaused(true); }}>0{i + 1}</button>)}
              <button className="play" aria-label={paused ? 'Resume motion' : 'Pause motion'}
                onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
            </div>
            <span className="hidden md:block">Hand film &nbsp; / &nbsp; Machine film</span>
          </div>
        </div>
      </section>
      <div className={'ticker ' + (paused ? 'paused' : '')} aria-hidden="true">
        {[0,1].map(i => <div key={i}>{['Hand stretch film','Machine stretch film','Coloured film','Extended cores','Cling film'].map(name => <span key={name}>{name}</span>)}</div>)}
      </div>
    </>
  );
}

const steps = [
  ['film-production.jpg', 'Casting the film'],
  ['machine-stretch.webp', 'Wrapping the load'],
  ['container-load.jpg', 'Shipping to the UK'],
];

export function Process() {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    function update() {
      const box = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      el.style.setProperty('--progress', progress);
    }
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="process">
      <div className="container-x" data-reveal>
        <p className="eyebrow">The process</p>
        <h2>From factory to port</h2>
      </div>
      <div ref={track} className="track">
        <div className="frames">
          {steps.map(([file, label], i) => (
            <figure key={file} style={{'--step': i}}>
              <img src={'/images/' + file} alt="" loading="lazy" />
              <figcaption>0{i+1} &nbsp; / &nbsp; {label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

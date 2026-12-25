import { useEffect, useState } from 'react';
import { reduceMotion } from './motion';

export default function Loader() {
  const [phase, setPhase] = useState('show');

  useEffect(() => {
    if (reduceMotion()) {
      setPhase('gone');
      return;
    }
    const exitTimer = setTimeout(() => setPhase('exit'), 1050);
    const doneTimer = setTimeout(() => setPhase('gone'), 1600);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={'loader' + (phase === 'exit' ? ' is-exiting' : '')} aria-hidden="true">
      <div className="loader-stage">
        <div className="loader-cube">
          {[0, 1, 2, 3, 4].map(depth => (
            <svg
              key={depth}
              className={'loader-layer' + (depth === 4 ? ' is-front' : '')}
              style={{ '--z': `${(depth - 4) * 3.5}px`, '--o': depth === 4 ? 1 : 0.28 + depth * 0.14 }}
              viewBox="0 0 95.5 79.4"
              fill="currentColor"
            >
              <path className="loader-half-a" d="M0 0h45.2L62.7 17.5 20.8 59.4 2.8 41.4 22.2 22H0Z" />
              <path className="loader-half-b" d="M95.5 79.4H50.3L32.8 61.9 74.7 20l18 18-19.4 19.4h22.2Z" />
            </svg>
          ))}
        </div>
        <div className="loader-shadow" />
        <div className="loader-word">ZYTIC</div>
        <div className="loader-bar"><span /></div>
      </div>
    </div>
  );
}

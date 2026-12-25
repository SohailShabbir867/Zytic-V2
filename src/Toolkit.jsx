import { useRef } from 'react';
import { useScene } from './motion';
import {
  siStripe, siHubspot, siN8n, siMeta, siGoogleads,
  siReact, siNextdotjs, siTypescript, siNodedotjs, siPostgresql, siMongodb,
  siMake, siGooglegemini, siAnthropic, siFigma,
} from 'simple-icons';

const groups = [
  {
    title: 'Connect your agency',
    description: 'Bring payments, client records and campaigns into your workflow.',
    tools: [siStripe, siHubspot, siN8n, siMeta, siGoogleads],
  },
  {
    title: 'Build your platform',
    description: 'A foundation for custom CRMs, client portals and SaaS products.',
    tools: [siReact, siNextdotjs, siTypescript, siNodedotjs, siPostgresql, siMongodb],
  },
  {
    title: 'Create and automate',
    description: 'Design experiences and build workflows with tools including OpenAI.',
    tools: [siMake, siGooglegemini, siAnthropic, siFigma],
  },
];

function moveCards(scene, rect) {
  const progress = Math.max(0, Math.min(1, (window.innerHeight * .95 - rect.top) / (window.innerHeight * .58)));
  scene.style.setProperty('--spread', 1 - progress);
}

export default function Toolkit() {
  const cards = useRef(null);
  useScene(cards, moveCards);
  return (
    <section className="toolkit" aria-labelledby="toolkit-title">
      <div className="toolkit-heading" data-reveal>
        <span className="tag">Our toolkit</span>
        <h2 id="toolkit-title">The tools behind<br /> the work.</h2>
        <p>We bring your software, data and everyday tools together.</p>
      </div>
      <div className="toolkit-groups" ref={cards}>
        {groups.map(group => (
          <article className="toolkit-group" key={group.title}>
            <div className="toolkit-copy">
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <ul className="toolkit-logos">
              {group.tools.map(tool => (
                <li className="toolkit-logo" key={tool.slug} style={{ '--brand': `#${tool.hex}` }}>
                  <span className="toolkit-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path fill="currentColor" d={tool.path} />
                    </svg>
                  </span>
                  <span>{tool.title}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

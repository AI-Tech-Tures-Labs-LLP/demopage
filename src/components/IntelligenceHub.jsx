import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layers, ShoppingCart, BarChart3, PieChart, Factory, ArrowUpRight, ArrowRight, Sparkles, Activity, FileText, Command, PackageCheck, Boxes, Gem, ReceiptText, UserRoundCheck, MapPin, TrendingUp, MessagesSquare, History, Search, Lightbulb } from 'lucide-react';
import { bubbleData } from '../data';
import './IntelligenceHub.css';

const departments = [
  { id: 'sales', Icon: Layers, caption: 'See the bigger picture' },
  { id: 'topManagement', Icon: ShoppingCart, caption: 'Every resource, connected' },
  { id: 'analytics', Icon: BarChart3, caption: 'Turn opportunity into growth' },
  { id: 'erp', Icon: PieChart, caption: 'Clarity in every decision' },
  { id: 'manufacturing', Icon: Factory, caption: 'The next layer of intelligence', comingSoon: true },
];

const featureIcons = {
  'advanced-ai-monitoring': Activity,
  'automated-reports': FileText,
  'command-center': Command,
  'order-fulfillment': PackageCheck,
  'procurement-inventory': Boxes,
  'raw-materials': Gem,
  'invoicing-vendor-management': ReceiptText,
  'intelligent-dashboard': UserRoundCheck,
  'lead-assignments': MapPin,
  'field-sales': TrendingUp,
  'ai-sales-monitoring': MessagesSquare,
  'analyst-automated-reports': BarChart3,
  'analyst-audit-trails': History,
  'analyst-command-center': Search,
  'analyst-ai-monitoring': Lightbulb,
};

export default function IntelligenceHub({ w, h, handleNodeClick }) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(null);
  const diagramRef = useRef(null);
  const [diagramHeight, setDiagramHeight] = useState(0);
  const still = reducedMotion;
  const desktop = w >= 1050;
  const width = Math.min(w - 96, 1640);
  const hubSize = desktop ? Math.max(160, Math.min(238, w * 0.14, h * 0.23)) : 208;
  const nodeSize = Math.min(218, width / 5 * 0.79, Math.max(140, h * 0.21));
  const gap = desktop ? Math.max(24, Math.min(48, h * 0.05)) : 64;
  const top = desktop ? Math.max(80, Math.min(96, h * 0.09)) : 116;

  // Measure the natural content, including wrapped labels and loaded fonts.
  // Fit only the overview; detail views retain their own scrolling behavior.
  useLayoutEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram) return;
    const measure = () => setDiagramHeight(diagram.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(diagram);
    return () => observer.disconnect();
  }, []);

  const fitScale = desktop && diagramHeight
    ? Math.min(1, Math.max(0, h - top - 88) / diagramHeight)
    : 1;
  const enter = (delay) => ({
    initial: still ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: still ? 0 : 0.65, delay: still ? 0 : delay },
  });

  return (
    <main className={`intelligence-hub${still ? ' is-still' : ''}`} aria-label="StackLogix intelligence hub">
      <div className="hub-canvas" style={{ '--hub-size': `${hubSize}px`, '--node-size': `${nodeSize}px`, '--hub-gap': `${gap}px`, paddingTop: top }}>
        <div className="hub-diagram-frame" style={desktop ? { height: diagramHeight ? diagramHeight * fitScale : undefined } : undefined}>
        <div ref={diagramRef} className="hub-diagram" style={{ maxWidth: width, transform: desktop ? `scale(${fitScale})` : undefined }}>
          {desktop && (
            <svg className="hub-connections" width={width} height={hubSize + gap + nodeSize} aria-hidden="true">
              {departments.map(({ id, comingSoon }, i) => {
                const columnGap = w <= 1200 ? 14 : 22;
                const columnWidth = (width - columnGap * 4) / 5;
                const cx = columnWidth * (i + 0.5) + columnGap * i;
                const endY = hubSize + gap;
                const midY = hubSize + gap * 0.6;
                const d = `M ${width / 2} ${hubSize - 4} C ${width / 2} ${midY}, ${cx} ${midY - 20}, ${cx} ${endY}`;
                return (
                  <g key={id} className={`hub-connection${active === id ? ' is-active' : ''}${comingSoon ? ' is-upcoming' : ''}`}>
                    <motion.path d={d} className="hub-connection-base" initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.2 + i * 0.1 }} />
                    {!comingSoon && <path d={d} className="hub-connection-signal" pathLength="100" style={{ animationDelay: `${i * -0.8}s` }} />}
                  </g>
                );
              })}
            </svg>
          )}

          <motion.div className="hub-core-wrap" {...enter(0.05)}>
            <button className="glass-bubble hub-core" onClick={(e) => { e.stopPropagation(); handleNodeClick('root'); }} aria-label="Explore StackLogix Brain">
              <Layers className="hub-core-icon" size={46} strokeWidth={1.5} aria-hidden="true" />
              <span className="hub-core-title">StackLogix</span>
              <span className="hub-core-label">BRAIN</span>
              <span className="hub-core-hint">Explore your intelligence <ArrowUpRight size={12} /></span>
            </button>
          </motion.div>

          <div className="hub-departments">
            {departments.map(({ id, Icon, caption, comingSoon }, i) => {
              const department = bubbleData[id];
              return (
                <motion.section key={id} className={`hub-department${comingSoon ? ' is-upcoming' : ''}${active === id ? ' is-active' : ''}`} {...enter(0.3 + i * 0.1)}
                  onMouseEnter={() => setActive(id)} onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(id)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}
                  aria-label={department.title}>
                  <button className="glass-bubble hub-department-button" disabled={comingSoon}
                    onClick={(e) => { e.stopPropagation(); handleNodeClick(id); }}>
                    <Icon className="hub-department-icon" size={42} strokeWidth={1.5} aria-hidden="true" />
                    <span className="hub-department-title">{department.title}</span>
                    {comingSoon ? <span className="hub-coming-soon">COMING SOON</span> : <span className="hub-explore">Explore <ArrowUpRight size={12} /></span>}
                  </button>
                  <div className={`hub-feature-panel${comingSoon ? ' hub-feature-panel-upcoming' : ''}`}>
                    <div className="hub-panel-heading">
                      <p className="hub-department-caption">{caption}</p>
                      {!comingSoon && <span className="hub-feature-count" aria-label={`${department.subComponents.length} capabilities`}>{String(department.subComponents.length).padStart(2, '0')}</span>}
                    </div>
                    {comingSoon ? (
                      <div className="hub-upcoming-message">
                        <Factory size={30} strokeWidth={1.4} aria-hidden="true" />
                        <h3>A new layer is coming</h3>
                        <p>Manufacturing intelligence,<br />connected to your business.</p>
                        <span className="hub-upcoming-badge">Coming soon</span>
                      </div>
                    ) : (
                      <>
                        <ul className="hub-features">
                          {department.subComponents.map((sub, j) => {
                            const FeatureIcon = featureIcons[sub.id] || Sparkles;
                            return (
                              <motion.li key={sub.id} {...enter(0.6 + i * 0.1 + j * 0.06)}>
                                <button className="hub-feature" onClick={(e) => { e.stopPropagation(); handleNodeClick(sub.id); }}>
                                  <FeatureIcon className="hub-feature-icon" size={32} strokeWidth={1.6} aria-hidden="true" />
                                  <span>{sub.title}</span>
                                  <ArrowUpRight className="hub-feature-arrow" size={15} aria-hidden="true" />
                                </button>
                              </motion.li>
                            );
                          })}
                        </ul>
                        <button className="hub-panel-link" onClick={(e) => { e.stopPropagation(); handleNodeClick(id); }}>
                          Explore department <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>
        </div>

        <motion.footer className="hub-footer" {...enter(1.1)}>
          <span><Sparkles size={14} aria-hidden="true" /> One connected brain. Intelligence at every layer.</span>
        </motion.footer>
      </div>
    </main>
  );
}

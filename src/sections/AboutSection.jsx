import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { aboutCards } from '../data/content';
import useTiltStyle from '../utils/useTiltStyle';

const TiltCard = ({ card, index }) => {
  const { style, onMove, onLeave } = useTiltStyle();

  return (
    <motion.article
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      viewport={{ once: true, amount: 0.3 }}
      className="glass-card h-full p-6 transition duration-300 hover:border-cyan-300/50 hover:shadow-neon"
    >
      <h3 className="mb-3 text-xl font-semibold text-cyan-100">{card.title}</h3>
      <p className="text-slate-300">{card.body}</p>
    </motion.article>
  );
};

const AboutSection = () => (
  <section id="about" className="section">
    <SectionHeading
      eyebrow="About"
      title="Design-driven development with a product mindset"
      subtitle="I craft premium digital products that merge visual storytelling, smooth interactions, and scalable full-stack architecture."
    />

    <div className="grid gap-5 md:grid-cols-3">
      {aboutCards.map((card, index) => (
        <TiltCard key={card.title} card={card} index={index} />
      ))}
    </div>
  </section>
);

export default AboutSection;

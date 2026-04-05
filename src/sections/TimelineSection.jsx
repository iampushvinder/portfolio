import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { timeline } from '../data/content';

const TimelineSection = () => (
  <section id="experience" className="section">
    <SectionHeading
      eyebrow="Journey"
      title="Experience timeline"
      subtitle="A snapshot of how my path evolved from freelance beginnings to high-end full-stack delivery."
    />

    <div className="relative ml-3 border-l border-slate-700 pl-7">
      {timeline.map((item, index) => (
        <motion.article
          key={item.title}
          className="relative mb-10"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: index * 0.09 }}
        >
          <span className="absolute -left-[36px] top-1.5 h-3.5 w-3.5 rounded-full bg-cyan-300 shadow-neon" />
          <p className="text-sm font-medium text-cyan-200">{item.year}</p>
          <h3 className="mt-1 text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-2 text-slate-300">{item.description}</p>
        </motion.article>
      ))}
    </div>
  </section>
);

export default TimelineSection;

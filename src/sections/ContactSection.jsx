import { useState } from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { socialLinks } from '../data/content';
import sendContactMessage from '../utils/sendContactMessage';

const initialForm = { name: '', email: '', message: '' };

const iconMap = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
};

const ContactSection = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');

    try {
      await sendContactMessage(form);
      setStatus('success');
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section pb-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s build something unforgettable"
        subtitle="Open for freelance opportunities, product collaborations, and long-term partnerships."
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          onSubmit={onSubmit}
          className="glass-card space-y-4 p-6"
        >
          <label className="block text-sm text-slate-300">
            Name
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <label className="block text-sm text-slate-300">
            Email
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <label className="block text-sm text-slate-300">
            Message
            <textarea
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
            />
          </label>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-full border border-cyan-300/60 bg-cyan-300/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100 transition hover:bg-cyan-300/20 disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'loading' ? 'Sending...' : 'Send message'}
          </button>

          {status === 'success' && (
            <p className="text-sm text-emerald-300">Message flow triggered successfully. I’ll get back to you soon.</p>
          )}
          {status === 'error' && <p className="text-sm text-rose-300">Unable to send right now. Please try again later.</p>}
        </motion.form>

        <aside className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white">Find me online</h3>
          <p className="mt-3 text-slate-300">Let’s connect and discuss your next web experience.</p>
          <div className="mt-6 space-y-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.label];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 transition hover:border-cyan-300/60 hover:text-cyan-100"
                >
                  {Icon && <Icon size={18} />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default ContactSection;

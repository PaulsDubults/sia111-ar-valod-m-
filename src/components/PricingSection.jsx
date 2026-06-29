import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function PricingSection() {
  const { t } = useLang();
  const p = t.pricing;

  return (
    <section id="cenas" className="relative overflow-hidden py-20 md:py-28" style={{ background: 'linear-gradient(180deg, #ffffff 0%, hsl(210,60%,96%) 60%, hsl(215,65%,94%) 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-[10px] font-medium tracking-[0.2em] uppercase font-inter">{p.sectionLabel}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-playfair" style={{ color: 'hsl(210, 65%, 52%)' }}>
            {p.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-8 border border-border bg-white shadow-sm"
        >
          <p className="text-foreground font-semibold text-base mb-3 font-inter">{p.howTitle}</p>
          <p className="text-muted-foreground leading-relaxed text-sm font-inter mb-6">{p.howDesc}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {p.factors.map((f) => (
              <div key={f} className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'hsl(35, 90%, 68%)' }} />
                <span className="text-sm text-foreground/70 font-inter">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-baseline gap-2 border-l-2 pl-4" style={{ borderColor: 'hsl(210, 70%, 50%)' }}>
              <span className="text-foreground/50 text-sm font-inter">{p.priceFrom}</span>
              <span className="text-foreground font-bold text-xl font-playfair tabular-nums">{p.price}</span>
            </div>
            <a
              href="#kontakti"
              className="sm:ml-auto inline-flex items-center justify-center text-sm font-semibold px-6 py-2.5 transition-opacity hover:opacity-90 font-inter"
              style={{ background: 'hsl(35, 90%, 68%)', color: 'white' }}
            >
              {p.cta}
            </a>
          </div>
        </motion.div>

        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-6 font-inter tracking-wide uppercase">{p.extrasTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-border">
            {p.extras.map((e) => (
              <div key={e.label} className="flex items-center justify-between px-5 py-4 border-r border-b border-border">
                <span className="text-sm text-foreground font-inter">{e.label}</span>
                <span className="text-sm font-semibold font-inter tabular-nums" style={{ color: 'hsl(35, 90%, 68%)' }}>{e.price}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-5 font-inter">{p.note}</p>
        </div>
      </div>
    </section>
  );
}
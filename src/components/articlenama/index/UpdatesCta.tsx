'use client';

import { motion } from 'motion/react';
import { Home, MessageCircle, Wrench } from 'lucide-react';
import { APP_ROUTES } from '@/lib/appRoutes';
import { ARTICLENAMA_COPY } from '@/lib/articles/i18n';
import type { Locale } from '@/lib/articles/types';

const bubble = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 260, damping: 20 } },
};

export default function UpdatesCta({ locale }: { locale: Locale }) {
  const copy = ARTICLENAMA_COPY[locale].index;

  return (
    <section className="container-wide an-updates-wrap">
      <motion.div
        className="an-updates"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      >
        <div className="an-updates__copy">
          <div className="section-overline">{copy.updatesOverline}</div>
          <h2 className="an-updates__title">{copy.updatesTitle}</h2>
          <p className="an-updates__text">{copy.updatesText}</p>
          <div className="an-updates__actions">
            <a href={APP_ROUTES.registerCandidate} className="btn-accent">
              <Wrench size={18} aria-hidden="true" />
              {copy.updatesWorker}
            </a>
            <a href={APP_ROUTES.registerClient} className="an-updates__ghost">
              <Home size={18} aria-hidden="true" />
              {copy.updatesClient}
            </a>
          </div>
        </div>

        {/* Decorative chat preview — messages pop in one after another */}
        <div className="an-chat" aria-hidden="true">
          <div className="an-chat__head">
            <span className="an-chat__avatar">
              <MessageCircle size={18} />
            </span>
            <span>
              <span className="an-chat__name">{copy.chatName}</span>
              <span className="an-chat__status">{copy.chatStatus}</span>
            </span>
          </div>
          {/* One in-view trigger on the body; children stagger off it. */}
          <motion.div
            className="an-chat__body"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={{ show: { transition: { delayChildren: 0.3, staggerChildren: 0.55 } } }}
          >
            {copy.chatMessages.map((message) => (
              <motion.p
                key={message}
                className="an-chat__bubble"
                variants={bubble}
                style={{ transformOrigin: 'bottom left' }}
              >
                {message}
              </motion.p>
            ))}
            <motion.span className="an-chat__typing" variants={bubble}>
              <span /><span /><span />
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

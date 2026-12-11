'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/data';

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faqs" className="landing-section faq-section">
      <div className="container">
        <div className="section-overline">For your curiosity!</div>
        <h2 className="section-title">Recent Frequently Asked Questions</h2>
        <p className="faq-subheading">Reach out – we're building KarobarLink with the people who'll use it.</p>

        <div className="faq-list stagger">
          {FAQ_ITEMS.map((item) => (
            <div key={item.id} className="faq-item">
              <button
                type="button"
                className={`faq-trigger${expandedId === item.id ? ' is-expanded' : ''}`}
                onClick={() => toggleFAQ(item.id)}
                aria-expanded={expandedId === item.id}
                aria-controls={`faq-${item.id}`}
              >
                <span className="faq-question">{item.question}</span>
                <ChevronDown
                  size={20}
                  className="faq-chevron"
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-${item.id}`}
                className="faq-answer-wrapper"
              >
                <div className="faq-answer">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

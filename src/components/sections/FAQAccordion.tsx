import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is Cricket Master Line AI?',
      answer:
        'Cricket Master Line AI is a cricket-focused mobile application combining cricket score information with AI-powered analysis.',
    },
    {
      question: 'Does Cricket Master Line AI provide live cricket scores?',
      answer:
        "Yes. Cricket Master Line AI provides live cricket scores inside the mobile application, alongside its AI-powered analysis.",
    },
    {
      question: 'What is AI cricket analysis?',
      answer:
        'It means using artificial intelligence to interpret cricket information and surface insights that are easy to miss in a plain scorecard.',
    },
    {
      question: 'Where can I download the application?',
      answer:
        'Cricket Master Line AI is available for Android on Google Play and for iPhone on the Apple App Store. Use any download button on this website to open the official listings.',
    },
    {
      question: 'Where can I follow live cricket scores?',
      answer:
        'Live scores, ball-by-ball updates and full scorecards are provided inside the Cricket Master Line AI app. This website introduces the app and its features; download it from Google Play or the App Store to follow matches live.',
    },
    {
      question: 'How can I contact the team?',
      answer: `Use the official contact details provided on this website (${siteConfig.contact.email}).`,
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-[#0E081C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="eyebrow">
            <span>FAQ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08] font-bold font-heading text-white text-balance">
            Frequently asked questions
          </h2>

          <p className="text-base text-[#BDB4C9] leading-relaxed">
            Find answers to common questions about Cricket Master Line AI.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className="rounded-2xl card-premium overflow-hidden transition-all duration-200"
              >
                <button
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E879F9]"
                >
                  <span className="text-base sm:text-lg font-bold font-heading text-white tracking-tight">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10 text-[#E879F9] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#841770]/40' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-6 sm:px-6 pt-1 text-sm sm:text-base text-[#BDB4C9] leading-relaxed border-t border-white/5"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

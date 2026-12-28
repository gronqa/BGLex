import React, { useState } from 'react';
import { practiceAreaTitles } from '../data/firm';
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, Users, ShieldCheck, Scale, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const damages = {
  href: '/odszkodowania-katowice/',
  title: 'Odszkodowania i zadośćuczynienie',
  detail: 'Odszkodowania, renty i zadośćuczynienie',
};
const liability = {
  href: '/szkody-oc-katowice/',
  title: 'Szkody z OC sprawcy',
  detail: 'Wypadki komunikacyjne i szkody z OC',
};
const medical = {
  href: '/prawo-medyczne-katowice/',
  title: 'Prawo medyczne',
  detail: 'Błędy medyczne i prawa pacjenta',
};
const family = {
  href: '/prawo-rodzinne-katowice/',
  title: 'Prawo rodzinne i alimenty',
  detail: 'Alimenty (podwyższenie, obniżenie)',
};
const criminal = {
  href: '/prawo-karne-katowice/',
  title: 'Prawo karne i obrona',
  detail: 'Obrona przed sądem i w postępowaniu przygotowawczym',
};
const monitoring = {
  href: '/dozor-elektroniczny-katowice/',
  title: 'Dozór elektroniczny (SDE)',
  detail: 'Dozór elektroniczny (SDE, tzw. bransoleta)',
};
const divorce = {
  href: '/rozwod-katowice/',
  title: 'Rozwód w Katowicach',
  detail: 'Rozwód z orzekaniem o winie lub bez',
};

const practiceAreas = [
  {
    id: 'cywilne',
    title: practiceAreaTitles.cywilne,
    icon: Gavel,
    description: 'Kompleksowa pomoc w sprawach o odszkodowania, spadki oraz bieżące sprawy cywilne.',
    sections: [
      {
        subtitle: 'Sprawy o odszkodowanie, rentę i zadośćuczynienie',
        items: [damages, liability, medical, 'Wypadki przy pracy', 'Szkody górnicze']
      },
      {
        subtitle: 'Sprawy spadkowe',
        items: ['Stwierdzenie nabycia spadku', 'Przyjęcie bądź odrzucenie spadku', 'Dochodzenie zachowku']
      },
      {
        subtitle: 'Oddłużanie i upadłość',
        items: ['Rozwiązywanie sporów z bankami i pożyczkodawcami', 'Nieważność umów (ustalenie stosunku prawnego)', 'Wnioski o upadłość konsumencką']
      },
      {
        subtitle: 'Pozostałe sprawy cywilne',
        items: ['Gwarancja i rękojmia za wady', 'Ustanawianie służebności (w tym przesyłu)', 'Zasiedzenie i prawo rzeczowe']
      }
    ]
  },
  {
    id: 'rodzinne',
    title: practiceAreaTitles.rodzinne,
    icon: Users,
    description: 'Delikatne podejście do spraw małżeńskich, opiekuńczych oraz dotyczących małoletnich.',
    sections: [
      {
        subtitle: 'Sprawy małżeńskie',
        items: [divorce, 'Separacja małżonków', 'Podział majątku wspólnego']
      },
      {
        subtitle: 'Sprawy dotyczące małoletnich',
        items: [family, 'Regulowanie kontaktów z dziećmi', 'Ustalenie lub zaprzeczenie ojcostwa', 'Sprawy o demoralizację']
      },
      {
        subtitle: 'Pozostałe sprawy rodzinne',
        items: ['Ubezwłasnowolnienie', 'Umieszczenie w specjalistycznej jednostce medycznej']
      }
    ]
  },
  {
    id: 'karne',
    title: practiceAreaTitles.karne,
    icon: ShieldCheck,
    description: 'Skuteczna obrona i reprezentacja na każdym etapie postępowania karnego i wykonawczego.',
    sections: [
      {
        subtitle: 'Obrona Klientów',
        items: ['Udział w przesłuchaniach (świadek/podejrzany)', 'Wsparcie przy zatrzymaniu i aresztowaniu', criminal, 'Sporządzanie pism i zażaleń']
      },
      {
        subtitle: 'Postępowanie wykonawcze',
        items: ['Wyrok łączny', 'Odroczenie lub przerwa w karze', 'Warunkowe przedterminowe zwolnienie', monitoring]
      },
      {
        subtitle: 'Reprezentowanie pokrzywdzonych',
        items: ['Zawiadomienie o popełnieniu przestępstwa', 'Prywatny akt oskarżenia', 'Reprezentacja w toku całego postępowania']
      }
    ]
  },
  {
    id: 'gospodarcze',
    title: practiceAreaTitles.gospodarcze,
    icon: Scale,
    description: 'Profesjonalna obsługa prawna przedsiębiorców, spółek oraz windykacja należności.',
    sections: [
      {
        subtitle: 'Obsługa firm i spółek',
        items: ['Zakładanie, tworzenie i likwidacja spółek', 'Przygotowywanie umów i dokumentów wewnętrznych', 'Weryfikacja i negocjowanie kontraktów', 'Regulaminy współpracy']
      },
      {
        subtitle: 'Dochodzenie roszczeń',
        items: ['Windykacja należności', 'Reprezentacja w sporach sądowych gospodarczych']
      }
    ]
  }
];

const PracticeAreas = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {practiceAreas.map((area) => (
        <div 
          key={area.id}
          className={`bg-white border border-gray-100 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-xl ${
            expandedId === area.id ? 'ring-1 ring-brand-gold md:col-span-2' : ''
          }`}
        >
          <div className="flex flex-col h-full p-7 sm:p-10">
            <div className="flex items-start justify-between mb-6">
              <area.icon className="text-brand-gold" size={48} />
              <button
                aria-label={`${expandedId === area.id ? 'Zwiń' : 'Rozwiń'} – ${area.title}`}
                aria-expanded={expandedId === area.id}
                onClick={() => toggleExpand(area.id)}
                className="text-brand-gold hover:text-brand-dark transition-colors"
              >
                {expandedId === area.id ? <ChevronUp size={32} /> : <ChevronDown size={32} />}
              </button>
            </div>
            
            <h4 className="text-2xl font-serif mb-4 text-brand-dark">{area.title}</h4>
            <p className="text-gray-600 font-light text-base mb-4 leading-relaxed max-w-xl">
              {area.description}
            </p>

            {expandedId !== area.id && (
              <div className="divide-y divide-gray-100">
                {area.sections.flatMap(section => section.items.map(item => typeof item === 'string' ? null : (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 py-3 text-brand-dark font-semibold hover:underline underline-offset-4 decoration-brand-gold"
                  >
                    {item.title}
                    <ArrowRight size={17} className="shrink-0 text-brand-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                )))}
              </div>
            )}

            <AnimatePresence>
              {expandedId === area.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4 pt-8 border-t border-gray-100">
                    {area.sections.map((section, idx) => (
                      <div key={idx}>
                        <h5 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4">
                          {section.subtitle}
                        </h5>
                        <ul className="space-y-3">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-3 text-sm text-gray-600 font-light leading-snug">
                              <span className="w-1.5 h-1.5 bg-brand-gold/40 rounded-full mt-1.5 shrink-0"></span>
                              {typeof item === 'string' ? item : (
                                <a href={item.href} className="text-brand-dark underline underline-offset-4 hover:decoration-brand-gold">
                                  {item.detail} <ArrowRight size={14} className="inline" aria-hidden="true" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-auto pt-5">
              <button
                onClick={() => toggleExpand(area.id)}
                aria-expanded={expandedId === area.id}
                className="text-brand-dark text-xs uppercase tracking-widest font-bold flex items-center hover:text-brand-gold transition-colors group py-2"
              >
                {expandedId === area.id ? 'Zwiń szczegóły' : 'Zobacz więcej'}
                <span className={`ml-2 transition-transform duration-300 ${expandedId === area.id ? 'rotate-180' : 'group-hover:translate-y-1'}`}>
                  <ChevronDown size={14} />
                </span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PracticeAreas;

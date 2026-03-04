import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface ServicePageProps {
  title: string;
  h1?: string;
  description: string;
  content: {
    intro: string;
    sections: {
      title: string;
      text: string;
    }[];
    benefits: string[];
    faq: {
      q: string;
      a: string;
    }[];
  };
  onCtaClick: () => void;
}

export default function ServicePage({ title, h1, description, content, onCtaClick }: ServicePageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{title} | Dachsanierung Berlin</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://dachsanierungberlin.de/leistungen/${title.toLowerCase().replace(/\s+/g, '-')}`} />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">{h1 || title}</h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            {description}
          </p>
          <button 
            onClick={onCtaClick}
            className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide text-lg transition-all shadow-lg shadow-primary/25"
          >
            Kosten berechnen
          </button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="prose prose-lg prose-slate max-w-none">
              <p className="lead text-xl text-slate-600 font-medium">
                {content.intro}
              </p>
              
              {content.sections.map((section, idx) => (
                <div key={idx} className="mt-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">{section.text}</p>
                </div>
              ))}
            </div>

            {/* Benefits Box */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Ihre Vorteile bei einer {title}</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <span className="text-slate-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ Section */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Häufige Fragen</h3>
              <div className="space-y-4">
                {content.faq.map((item, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl p-6">
                    <h4 className="font-bold text-slate-900 mb-2">{item.q}</h4>
                    <p className="text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Jetzt Angebot anfordern</h3>
                <p className="text-slate-300 mb-6">
                  Erhalten Sie eine unverbindliche Kostenschätzung für Ihre {title} in Berlin.
                </p>
                <button 
                  onClick={onCtaClick}
                  className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors uppercase tracking-wide"
                >
                  Offerte einholen <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-wide text-sm">Warum wir?</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
                    <span>Regionale Berliner Fachbetriebe</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">2</div>
                    <span>Kostenlos & Unverbindlich</span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">3</div>
                    <span>Schnelle Vermittlung</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

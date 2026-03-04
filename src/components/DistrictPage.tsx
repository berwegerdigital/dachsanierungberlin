import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';

interface DistrictPageProps {
  title: string;
  h1: string;
  description: string;
  content: {
    intro: string;
    sections: {
      title: string;
      text: string;
    }[];
  };
  onCtaClick: () => void;
}

export default function DistrictPage({ title, h1, description, content, onCtaClick }: DistrictPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{title} | Dachsanierung Berlin</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://dachsanierungberlin.de/bezirke/${title.toLowerCase().replace(/\s+/g, '-')}`} />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-2 text-primary mb-4 font-medium uppercase tracking-wider">
            <MapPin className="w-5 h-5" />
            <span>Bezirk {title}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight max-w-4xl">{h1}</h1>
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
              <p className="lead text-xl text-slate-600 font-medium whitespace-pre-line">
                {content.intro}
              </p>

              {content.sections.map((section, idx) => (
                <div key={idx} className="mt-10">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {section.text}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Box */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 mt-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Dachsanierung in {title} geplant?</h3>
              <p className="text-slate-600 mb-6">
                Wir helfen Ihnen, den passenden Fachbetrieb in Ihrem Bezirk zu finden. Starten Sie jetzt Ihre Anfrage und erhalten Sie unverbindliche Angebote.
              </p>
              <button
                onClick={onCtaClick}
                className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2"
              >
                Jetzt anfragen <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-wide text-sm">Ihre Vorteile</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Regionale Fachbetriebe aus {title} und Umgebung</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Kenntnis der lokalen Bauvorschriften</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Kurze Anfahrtswege</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>Persönliche Beratung vor Ort</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-4">Kostenlos & Unverbindlich</h3>
                <p className="text-slate-300 mb-6 text-sm">
                  Unser Service ist für Eigentümer komplett kostenlos. Sie gehen keine Verpflichtungen ein.
                </p>
                <button
                  onClick={onCtaClick}
                  className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors uppercase tracking-wide text-sm"
                >
                  Offerte einholen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

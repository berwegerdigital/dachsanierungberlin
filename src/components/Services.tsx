import React from 'react';
import { Shield, Hammer, Home, Thermometer, ArrowRight, Building2, Wrench } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: "Dachsanierung",
    description: "Komplette Erneuerung der Dacheindeckung und Unterkonstruktion für langfristigen Werterhalt."
  },
  {
    icon: Hammer,
    title: "Steildach Sanierung",
    description: "Fachgerechte Sanierung von Steildächern mit Ziegeln, Schiefer oder Betondachsteinen."
  },
  {
    icon: Building2,
    title: "Flachdach Sanierung",
    description: "Abdichtung und Sanierung von Flachdächern mit Bitumen oder Kunststoffbahnen."
  },
  {
    icon: Thermometer,
    title: "Dachdämmung",
    description: "Energetische Sanierung nach GEG-Standards zur Senkung Ihrer Heizkosten."
  },
  {
    icon: Wrench,
    title: "Dachreparatur",
    description: "Schnelle Hilfe bei Sturmschäden, undichten Stellen oder losen Ziegeln."
  }
];

export default function Services() {
  return (
    <section id="leistungen" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Unsere Leistungen rund ums Dach</h2>
          <p className="text-slate-600 text-lg">
            Wir vermitteln spezialisierte Fachbetriebe für alle Arbeiten an Ihrem Dach in Berlin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="w-7 h-7 text-slate-900" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              <a href="#kalkulator" className="inline-flex items-center text-primary-hover font-bold text-sm uppercase tracking-wide hover:underline">
                Anfrage starten <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

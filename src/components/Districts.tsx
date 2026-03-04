import React from 'react';
import { MapPin } from 'lucide-react';

const districts = [
  "Pankow",
  "Charlottenburg-Wilmersdorf",
  "Friedrichshain-Kreuzberg",
  "Mitte",
  "Neukölln",
  "Tempelhof-Schöneberg",
  "Steglitz-Zehlendorf",
  "Spandau",
  "Reinickendorf",
  "Lichtenberg"
];

export default function Districts() {
  return (
    <section id="bezirke" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Dachsanierung in ganz Berlin</h2>
          <p className="text-slate-600 text-lg">
            Wir vermitteln Dachsanierungen in allen Berliner Bezirken – vom Altbau in Mitte bis zum Einfamilienhaus in Spandau.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {districts.map((district, index) => (
            <a 
              key={index} 
              href="#kalkulator"
              className="group flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-primary hover:bg-white hover:shadow-lg transition-all text-center"
            >
              <MapPin className="w-8 h-8 text-slate-400 mb-3 group-hover:text-primary transition-colors" />
              <span className="font-semibold text-slate-800 group-hover:text-primary-hover transition-colors">{district}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

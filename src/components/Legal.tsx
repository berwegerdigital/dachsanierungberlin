import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface LegalProps {
  type: 'imprint' | 'privacy';
  onBack: () => void;
}

export default function Legal({ type, onBack }: LegalProps) {
  return (
    <div className="min-h-screen bg-white py-12 px-4 md:px-8">
      <div className="container mx-auto max-w-3xl">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-primary font-bold uppercase tracking-wide mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" /> Zurück zur Startseite
        </button>

        {type === 'imprint' ? (
          <div className="prose prose-slate max-w-none">
            <h1 className="text-4xl font-display font-bold mb-8">Impressum</h1>
            
            <h3>Kontaktadresse</h3>
            <p>
              Berweger Solutions<br />
              Starenstrasse 23<br />
              4103 Bottmingen<br />
              Schweiz
            </p>

            <h3>Haftungsausschluss</h3>
            <p>
              Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.
            </p>
            <p>
              Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.
            </p>

            <h3>Urheberrechte</h3>
            <p>
              Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich Berweger Solutions oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.
            </p>
          </div>
        ) : (
          <div className="prose prose-slate max-w-none">
            <h1 className="text-4xl font-display font-bold mb-8">Datenschutzerklärung</h1>
            
            <h3>1. Datenschutz auf einen Blick</h3>
            <p>
              <strong>Allgemeine Hinweise</strong><br />
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>

            <h3>2. Datenerfassung auf unserer Website</h3>
            <p>
              <strong>Kontaktformular / Offerten-Rechner</strong><br />
              Wenn Sie uns per Kontaktformular oder über den Offerten-Rechner Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter, außer an die vermittelten Fachbetriebe zur Angebotserstellung.
            </p>

            <p>
              <strong>Cookies</strong><br />
              Unsere Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
            </p>

            <h3>3. Analyse-Tools und Tools von Drittanbietern</h3>
            <p>
              Beim Besuch unserer Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das geschieht vor allem mit Cookies und mit sogenannten Analyseprogrammen.
            </p>
            
            <h3>4. SSL- bzw. TLS-Verschlüsselung</h3>
            <p>
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL-bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

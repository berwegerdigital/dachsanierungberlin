import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { HardHat, Phone, Mail, Menu, X, CheckCircle2, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import Calculator from './components/Calculator';
import Services from './components/Services';
import Districts from './components/Districts';
import SEO from './components/SEO';
import Legal from './components/Legal';
import ServicePage from './components/ServicePage';
import DistrictPage from './components/DistrictPage';
import Contact from './components/Contact';
import { servicesData } from './data/services';
import { districtsData } from './data/districts';

type View = 'home' | 'imprint' | 'privacy' | 'contact' | keyof typeof servicesData | keyof typeof districtsData;

const getViewFromPath = (): View => {
  const path = typeof window !== 'undefined' ? window.location.pathname.replace(/^\/|\/$/g, '') : '';
  if (!path) return 'home';
  if (path === 'impressum') return 'imprint';
  if (path === 'datenschutz') return 'privacy';
  if (path === 'contact') return 'contact';
  if (path.startsWith('leistungen/')) {
    const service = path.split('/')[1];
    if (service in servicesData) return service as View;
  }
  if (path.startsWith('bezirke/')) {
    const district = path.split('/')[1];
    if (district in districtsData) return district as View;
  }
  if (path in servicesData) return path as View;
  if (path in districtsData) return path as View;
  return 'home';
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isDistrictsOpen, setIsDistrictsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>(getViewFromPath());

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getViewFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToCalculator = () => {
    if (currentView !== 'home') {
      setCurrentView('home');
      window.history.pushState({}, '', '/');
      // Wait for render then scroll
      setTimeout(() => {
        const element = document.getElementById('kalkulator');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById('kalkulator');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const navigateTo = (view: View) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsDistrictsOpen(false);
    window.scrollTo(0, 0);

    let path = '/';
    if (view === 'imprint') path = '/impressum';
    else if (view === 'privacy') path = '/datenschutz';
    else if (view === 'contact') path = '/contact';
    else if (view in servicesData) path = `/leistungen/${view}`;
    else if (view in districtsData) path = `/bezirke/${view}`;

    window.history.pushState({}, '', path);
  };

  const renderContent = () => {
    if (currentView === 'imprint' || currentView === 'privacy') {
      return (
        <>
          <SEO title={currentView === 'imprint' ? 'Impressum' : 'Datenschutz'} />
          <Legal type={currentView} onBack={() => navigateTo('home')} />
        </>
      );
    }

    if (currentView === 'contact') {
      return (
        <>
          <SEO title="Kontakt" />
          <Contact />
        </>
      );
    }

    if (currentView in servicesData) {
      const service = servicesData[currentView as keyof typeof servicesData];
      return <ServicePage {...service} onCtaClick={scrollToCalculator} />;
    }

    if (currentView in districtsData) {
      const district = districtsData[currentView as keyof typeof districtsData];
      return <DistrictPage {...district} onCtaClick={scrollToCalculator} />;
    }

    return (
      <>
        {/* Hero Section */}
        <section className="relative bg-slate-900 text-white overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/hero.jpg"
              alt="Dachsanierung Baustelle Berlin"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 via-slate-900/20 to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight sm:tracking-normal w-full overflow-hidden text-ellipsis sm:overflow-visible">
                  Dachsanierung <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">in Berlin</span>
                </h1>
                <p className="text-xl text-slate-300 max-w-lg leading-relaxed">
                  Wir verbinden private Eigentümer mit erfahrenen Dachdecker-Fachbetrieben in Ihrer Region. Kostenlos und unverbindlich.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={scrollToCalculator}
                    className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide text-lg transition-all transform hover:scale-105 shadow-lg shadow-primary/25"
                  >
                    Kosten berechnen
                  </button>
                </div>

                <div className="flex items-center gap-6 pt-4 text-sm font-medium text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Regionale Fachbetriebe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Unverbindlich</span>
                  </div>
                </div>
              </div>

              {/* Calculator Container - Floating */}
              <div id="kalkulator" className="relative">
                <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-xl pointer-events-none"></div>
                <Calculator />
              </div>
            </div>
          </div>
        </section>

        <Services />

        {/* Why Professional Section */}
        <section id="vorteile" className="py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                <img
                  src="/dachdecker.jpg"
                  alt="Professioneller Dachdecker bei der Arbeit"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <div className="bg-primary text-white font-bold px-4 py-2 rounded-lg inline-block mb-2">
                    MEISTERBETRIEBE
                  </div>
                  <p className="text-white font-display text-2xl uppercase">Qualität die hält</p>
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Warum eine professionelle Dachsanierung wichtig ist</h2>
                <p className="text-slate-400 text-lg">
                  Ein saniertes Dach ist mehr als nur Optik. Es ist der wichtigste Schutz Ihres Hauses und eine Investition in die Zukunft.
                </p>

                <ul className="space-y-6">
                  {[
                    "Werterhalt und Wertsteigerung Ihrer Immobilie",
                    "Signifikante Senkung der Energiekosten durch Dämmung",
                    "Schutz vor Feuchtigkeit, Schimmel und Folgeschäden",
                    "Fachgerechte Ausführung nach aktuellen GEG-Standards"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="bg-primary/20 p-2 rounded-full mt-1">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToCalculator}
                  className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide text-lg transition-all shadow-lg shadow-primary/20 mt-4"
                >
                  Kosten berechnen
                </button>
              </div>
            </div>
          </div>
        </section>

        <Districts />

        {/* About Us */}
        <section id="ueber-uns" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Über Dachsanierung Berlin</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Wir sind eine unabhängige Vermittlungsplattform für Dachsanierungen in Berlin. Unser Ziel ist es, private Eigentümer einfach und sicher mit qualifizierten Fachbetrieben aus der Region zusammenzubringen. Wir führen selbst keine Handwerksarbeiten durch, sondern sorgen dafür, dass Sie den passenden Experten für Ihr Projekt finden.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-display font-bold text-primary mb-2">100%</div>
                <div className="text-slate-600 font-medium">Kostenlos für Eigentümer</div>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <div className="text-xl font-display font-bold text-primary mb-2 uppercase">Schnell & Einfach</div>
                <div className="text-slate-600 text-sm">
                  Einmal anfragen, passende Profis finden.
                </div>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-display font-bold text-primary mb-2">Berlin</div>
                <div className="text-slate-600 font-medium">Regionaler Fokus</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Häufige Fragen zur Dachsanierung</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  q: "Wie lange dauert eine Dachsanierung?",
                  a: "Die Dauer hängt von der Größe und Art des Daches ab. Eine komplette Neueindeckung eines Einfamilienhauses dauert in der Regel 1-2 Wochen. Wetterbedingungen können den Zeitplan beeinflussen."
                },
                {
                  q: "Was kostet eine Dachsanierung in Berlin?",
                  a: "Die Kosten variieren stark je nach Material, Dämmung und Fläche. Als grobe Orientierung können Sie mit 150€ bis 300€ pro Quadratmeter rechnen. Nutzen Sie unseren Kalkulator für eine genauere Einschätzung."
                },
                {
                  q: "Brauche ich eine Genehmigung?",
                  a: "Für reine Instandhaltungsarbeiten meist nicht. Wenn Sie jedoch die Dachform ändern, Gauben einbauen oder den Dachstuhl verändern, ist oft eine Baugenehmigung erforderlich. Ihr Fachbetrieb berät Sie hierzu."
                },
                {
                  q: "Wann lohnt sich eine Dämmung?",
                  a: "Eine Dämmung lohnt sich fast immer, wenn das Dach ohnehin saniert wird. Sie sparen Heizkosten und steigern den Wohnkomfort. Zudem ist eine Dämmung nach GEG bei Sanierungen von mehr als 10% der Fläche oft gesetzlich vorgeschrieben."
                },
                {
                  q: "Welche Förderungen gibt es?",
                  a: "Die KfW und das BAFA bieten attraktive Zuschüsse und Kredite für energetische Sanierungen. Bis zu 20% der Kosten können erstattet werden. Ein Energieberater ist hierfür oft notwendig."
                },
                {
                  q: "Kann ich während der Sanierung im Haus wohnen?",
                  a: "Ja, in den meisten Fällen ist das möglich. Lärm und Schmutz sind jedoch unvermeidbar. Bei sehr umfangreichen Arbeiten am Dachstuhl kann ein kurzzeitiger Auszug ratsam sein."
                },
                {
                  q: "Wie finde ich den richtigen Dachdecker?",
                  a: "Achten Sie auf Meisterbetriebe aus der Region, Referenzen und eine transparente Angebotserstellung. Unser Service verbindet Sie gezielt mit geprüften Fachbetrieben in Berlin."
                },
                {
                  q: "Was ist der Unterschied zwischen Neueindeckung und Sanierung?",
                  a: "Bei einer Neueindeckung wird nur das Obermaterial (Ziegel) getauscht. Eine Sanierung umfasst oft auch Dämmung, Unterspannbahn und ggf. Reparaturen am Dachstuhl."
                },
                {
                  q: "Wie lange hält ein neues Dach?",
                  a: "Ein fachgerecht gedecktes Steildach hält 40 bis 60 Jahre. Flachdächer haben eine Lebensdauer von ca. 20 bis 30 Jahren, abhängig von Material und Wartung."
                },
                {
                  q: "Lohnt sich eine Photovoltaikanlage?",
                  a: "Absolut. Eine Dachsanierung ist der ideale Zeitpunkt für die Installation von PV-Anlagen, da Gerüste bereits stehen und die Dachhaut intakt ist. Berlin hat zudem eine Solarpflicht für bestimmte Umbauten."
                },
                {
                  q: "Was passiert bei Asbest?",
                  a: "Alte Wellplatten können Asbest enthalten. Diese müssen von zertifizierten Spezialfirmen unter strengen Sicherheitsauflagen entsorgt werden. Wir vermitteln entsprechende Experten."
                },
                {
                  q: "Ist eine Dachbegrünung sinnvoll?",
                  a: "Ja, besonders auf Flachdächern. Sie schützt die Abdichtung vor UV-Strahlung, verbessert das Mikroklima und speichert Regenwasser. Zudem gibt es hierfür oft Förderungen."
                },
                {
                  q: "Welche Dachform ist am besten?",
                  a: "Das hängt von Bebauungsplan und Nutzung ab. Steildächer sind langlebig und wartungsarm. Flachdächer bieten moderne Optik und Nutzungsmöglichkeiten (Terrasse, Begrünung)."
                },
                {
                  q: "Was kostet eine Dachdämmung?",
                  a: "Eine Aufsparrendämmung kostet ca. 150-250€/m², eine Zwischensparrendämmung ca. 60-100€/m². Die Investition amortisiert sich durch Heizkostenersparnis."
                },
                {
                  q: "Wie oft muss ein Dach gewartet werden?",
                  a: "Wir empfehlen eine jährliche Inspektion, idealerweise im Herbst. So können kleine Schäden frühzeitig erkannt und teure Folgeschäden vermieden werden."
                },
                {
                  q: "Was tun bei Sturmschäden?",
                  a: "Dokumentieren Sie den Schaden sofort (Fotos) und melden Sie ihn Ihrer Versicherung. Kontaktieren Sie dann einen Dachdecker für eine Notabdichtung."
                },
                {
                  q: "Gibt es eine Gewährleistung?",
                  a: "Ja, nach VOB/B beträgt die Gewährleistung 4 Jahre, nach BGB 5 Jahre. Seriöse Fachbetriebe stehen für ihre Arbeit gerade."
                },
                {
                  q: "Kann ich Eigenleistung erbringen?",
                  a: "Bei Abrissarbeiten ist das bedingt möglich. Dämmung und Eindeckung gehören jedoch in Profihände, um Bauschäden und den Verlust von Gewährleistungsansprüchen zu vermeiden."
                }
              ].map((item, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-6 hover:border-primary/50 transition-colors bg-slate-50">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{item.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <HelmetProvider>
      <div className="min-h-screen flex flex-col font-sans text-slate-900">
        <SEO />

        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigateTo('home')}
            >
              <img src="/logo_new.png" alt="Dachsanierung Berlin" className="h-16 w-auto" />
              <span className="font-display font-bold text-xl text-slate-900">Dachsanierung Berlin</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <div className="relative group">
                <button
                  className="flex items-center gap-1 font-medium text-slate-600 hover:text-primary transition-colors py-2"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  Leistungen <ChevronDown className="w-4 h-4" />
                </button>

                {/* Dropdown */}
                <div
                  className={`absolute top-full left-0 w-64 bg-white border border-slate-100 shadow-xl rounded-xl py-2 transition-all duration-200 transform origin-top-left ${isServicesOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  {Object.entries(servicesData).map(([key, service]) => (
                    <button
                      key={key}
                      onClick={() => navigateTo(key as View)}
                      className="block w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors font-medium"
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <button
                  className="flex items-center gap-1 font-medium text-slate-600 hover:text-primary transition-colors py-2"
                  onMouseEnter={() => setIsDistrictsOpen(true)}
                  onClick={() => setIsDistrictsOpen(!isDistrictsOpen)}
                >
                  Bezirke <ChevronDown className="w-4 h-4" />
                </button>

                {/* Dropdown */}
                <div
                  className={`absolute top-full left-0 w-64 bg-white border border-slate-100 shadow-xl rounded-xl py-2 transition-all duration-200 transform origin-top-left ${isDistrictsOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                  onMouseLeave={() => setIsDistrictsOpen(false)}
                >
                  {Object.entries(districtsData).map(([key, district]) => (
                    <button
                      key={key}
                      onClick={() => navigateTo(key as View)}
                      className="block w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors font-medium"
                    >
                      {district.title}
                    </button>
                  ))}
                </div>
              </div>

              <a href="#vorteile" onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('vorteile')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="font-medium text-slate-600 hover:text-primary transition-colors">Vorteile</a>
              <a href="#faq" onClick={(e) => { e.preventDefault(); navigateTo('home'); setTimeout(() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="font-medium text-slate-600 hover:text-primary transition-colors">FAQ</a>
              <button
                onClick={scrollToCalculator}
                className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-lg font-bold uppercase text-sm tracking-wide transition-colors"
              >
                Kosten berechnen
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 top-20 shadow-lg p-4 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
              <div className="font-bold text-slate-900 pb-2 border-b border-slate-100">Leistungen</div>
              {Object.entries(servicesData).map(([key, service]) => (
                <button
                  key={key}
                  onClick={() => navigateTo(key as View)}
                  className="text-left pl-4 text-slate-600 hover:text-primary py-1"
                >
                  {service.title}
                </button>
              ))}

              <div className="font-bold text-slate-900 pb-2 border-b border-slate-100 mt-2">Bezirke</div>
              {Object.entries(districtsData).map(([key, district]) => (
                <button
                  key={key}
                  onClick={() => navigateTo(key as View)}
                  className="text-left pl-4 text-slate-600 hover:text-primary py-1"
                >
                  {district.title}
                </button>
              ))}

              <div className="border-t border-slate-100 my-2"></div>
              <a href="#vorteile" onClick={() => { setIsMenuOpen(false); navigateTo('home'); }} className="font-medium text-slate-600 py-2">Vorteile</a>
              <a href="#faq" onClick={() => { setIsMenuOpen(false); navigateTo('home'); }} className="font-medium text-slate-600 py-2">FAQ</a>
              <button
                onClick={scrollToCalculator}
                className="bg-primary text-white w-full py-3 rounded-lg font-bold uppercase text-sm tracking-wide"
              >
                Kosten berechnen
              </button>
            </div>
          )}
        </header>

        <main className="flex-grow">
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <div className="mb-6">
                  <span className="text-white font-bold text-xl">Dachsanierung Berlin</span>
                </div>
                <p className="max-w-sm mb-6">
                  Wir verbinden private Eigentümer mit erfahrenen Dachdecker-Fachbetrieben in Ihrer Region.
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="text-white font-bold hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" /> Kontakt aufnehmen
                </button>
              </div>

              <div>
                <h4 className="text-white font-bold uppercase tracking-wider mb-6">Navigation</h4>
                <ul className="space-y-3">
                  <li><button onClick={() => navigateTo('home')} className="hover:text-primary transition-colors">Startseite</button></li>
                  <li><button onClick={() => navigateTo('dachsanierung')} className="hover:text-primary transition-colors">Dachsanierung</button></li>
                  <li><button onClick={() => navigateTo('steildach')} className="hover:text-primary transition-colors">Steildach</button></li>
                  <li><button onClick={() => navigateTo('flachdach')} className="hover:text-primary transition-colors">Flachdach</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold uppercase tracking-wider mb-6">Rechtliches</h4>
                <ul className="space-y-3">
                  <li><button onClick={() => navigateTo('imprint')} className="hover:text-primary transition-colors">Impressum</button></li>
                  <li><button onClick={() => navigateTo('privacy')} className="hover:text-primary transition-colors">Datenschutz</button></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-8 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
              <p>&copy; {new Date().getFullYear()} Dachsanierung Berlin. Alle Rechte vorbehalten.</p>
            </div>
          </div>
        </footer>
      </div>
    </HelmetProvider>
  );
}

export default App;


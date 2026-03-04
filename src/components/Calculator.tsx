import React, { useState } from 'react';
import { CheckCircle, ArrowRight, Loader2, ShieldCheck, Home, HelpCircle, MapPin, Phone, Mail, User, Lock, Ruler, Calendar, ThermometerSun } from 'lucide-react';

type Step = 1 | 2 | 3;

const Calculator: React.FC = () => {
  const [step, setStep] = useState<Step>(1);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Step 1
  const [roofType, setRoofType] = useState('');
  const [projectType, setProjectType] = useState('');
  const [errors1, setErrors1] = useState<Record<string, string>>({});

  // Step 2
  const [area, setArea] = useState('');
  const [buildYear, setBuildYear] = useState('');
  const [insulation, setInsulation] = useState('');
  const [location, setLocation] = useState('');
  const [errors2, setErrors2] = useState<Record<string, string>>({});

  // Step 3
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors3, setErrors3] = useState<Record<string, string>>({});

  const goToStep2 = () => {
    const e: Record<string, string> = {};
    if (!roofType) e.roofType = 'Bitte Dachform wählen.';
    if (!projectType) e.projectType = 'Bitte Projektart wählen.';
    setErrors1(e);
    if (Object.keys(e).length === 0) setStep(2);
  };

  const goToStep3 = () => {
    const e: Record<string, string> = {};
    if (!area) e.area = 'Bitte Dachfläche wählen.';
    if (!buildYear) e.buildYear = 'Bitte Baujahr wählen.';
    if (!insulation) e.insulation = 'Bitte Dämmung wählen.';
    if (!/^\d{5}$/.test(location)) e.location = 'Bitte gültige 5-stellige PLZ eingeben.';
    setErrors2(e);
    if (Object.keys(e).length === 0) setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = 'Bitte Namen eingeben.';
    if (phone.trim().length < 6) err.phone = 'Bitte Telefonnummer eingeben.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = 'Bitte gültige E-Mail eingeben.';
    setErrors3(err);
    if (Object.keys(err).length > 0) return;

    setStatus('submitting');
    try {
      const payload = {
        _subject: 'Neue Lead-Anfrage: Dachsanierung Berlin',
        _captcha: 'false',
        _template: 'table',
        Dachform: roofType,
        Projektart: projectType,
        'Dachfläche': area,
        Baujahr: buildYear,
        Dämmung: insulation,
        PLZ: location,
        Name: name,
        Telefon: phone,
        Email: email,
      };

      const response = await fetch('https://formsubmit.co/ajax/berwegersolutions@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success === 'true') {
        setStatus('success');
      } else {
        console.error('FormSubmit Error:', result);
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setStatus('error');
    }
  };

  // Success screen
  if (status === 'success') {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-primary text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-9 h-9 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold mb-3 text-slate-900">Anfrage erfolgreich gesendet!</h3>
        <p className="text-slate-600">
          Vielen Dank, <strong>{name}</strong>. Wir suchen nun den passenden Fachbetrieb in Ihrer Nähe und melden uns bald bei Ihnen.
        </p>
      </div>
    );
  }

  // Pill button for option selection
  const Opt = ({
    value,
    value,
    current,
    onSelect,
    children,
  }: {
    value: string;
    current: string;
    onSelect: (v: string) => void;
    children: React.ReactNode;
    key?: React.Key;
  }) => {
    const active = current === value;
    return (
      <button
        type="button"
        onClick={() => onSelect(value)}
        className={
          'w-full text-left border-2 rounded-xl px-4 py-3 flex items-center gap-3 transition-all ' +
          (active
            ? 'border-primary bg-primary/5 text-primary'
            : 'border-slate-200 bg-white text-slate-600 hover:border-primary/50')
        }
      >
        <span
          className={
            'w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center ' +
            (active ? 'border-primary' : 'border-slate-300')
          }
        >
          {active && <span className="w-2.5 h-2.5 rounded-full bg-primary block" />}
        </span>
        <span className="font-semibold text-sm leading-tight">{children}</span>
      </button>
    );
  };

  return (
    <div className="bg-sky-50 rounded-2xl shadow-xl overflow-hidden border border-sky-100">
      {/* Header */}
      <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-white text-lg tracking-wide">KOSTENRECHNER</span>
        <span className="text-primary font-mono text-sm">SCHRITT {step} / 3</span>
      </div>

      {/* Progress */}
      <div className="h-1 bg-slate-800">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="p-6 md:p-8">

        {/* ── STEP 1 ──────────────────────────────────────────────────── */}
        {step === 1 && (
          <div className="space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                1. Welche Dachform betrifft Ihr Projekt?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Opt value="Steildach" current={roofType} onSelect={v => { setRoofType(v); setErrors1(p => { const e = { ...p }; delete e.roofType; return e; }); }}>
                  <Home className="w-5 h-5 inline-block mr-1 shrink-0" /> Steildach
                </Opt>
                <Opt value="Flachdach" current={roofType} onSelect={v => { setRoofType(v); setErrors1(p => { const e = { ...p }; delete e.roofType; return e; }); }}>
                  <span className="inline-block w-5 h-1 border-b-4 border-current mr-1 relative top-[-1px]" /> Flachdach
                </Opt>
                <Opt value="Weiß nicht genau" current={roofType} onSelect={v => { setRoofType(v); setErrors1(p => { const e = { ...p }; delete e.roofType; return e; }); }}>
                  <HelpCircle className="w-5 h-5 inline-block mr-1 shrink-0" /> Weiß nicht genau
                </Opt>
              </div>
              {errors1.roofType && <p className="text-red-500 text-sm">{errors1.roofType}</p>}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                2. Was soll gemacht werden?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Komplette Dachsanierung', 'Teil-Sanierung', 'Dachreparatur', 'Dachdämmung', 'Noch unsicher / Beratung gewünscht'].map(opt => (
                  <Opt key={opt} value={opt} current={projectType} onSelect={v => { setProjectType(v); setErrors1(p => { const e = { ...p }; delete e.projectType; return e; }); }}>
                    {opt}
                  </Opt>
                ))}
              </div>
              {errors1.projectType && <p className="text-red-500 text-sm">{errors1.projectType}</p>}
            </div>

            <div className="flex items-start gap-3 bg-primary/5 border border-primary/10 rounded-xl p-4">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600"><strong>Ihre Daten sind sicher.</strong> Wir nutzen diese Angaben nur zur Kostenschätzung.</p>
            </div>

            <button
              type="button"
              onClick={goToStep2}
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors uppercase tracking-wide shadow-lg shadow-primary/20"
            >
              Weiter zu Schritt 2 <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* ── STEP 2 ──────────────────────────────────────────────────── */}
        {step === 2 && (
          <div className="space-y-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {/* Q3 */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-primary" /> 3. Dachfläche (ca.)
                </p>
                <div className="flex flex-col gap-2">
                  {['Unter 80 m²', '80 – 150 m²', '150 – 250 m²', 'Über 250 m²', 'Weiß nicht genau'].map(opt => (
                    <Opt key={opt} value={opt} current={area} onSelect={v => { setArea(v); setErrors2(p => { const e = { ...p }; delete e.area; return e; }); }}>
                      {opt}
                    </Opt>
                  ))}
                </div>
                {errors2.area && <p className="text-red-500 text-sm">{errors2.area}</p>}
              </div>

              {/* Q4 */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" /> 4. Baujahr des Hauses
                </p>
                <div className="flex flex-col gap-2">
                  {['Vor 1950', '1950 – 1980', '1980 – 2000', 'Nach 2000', 'Weiß nicht'].map(opt => (
                    <Opt key={opt} value={opt} current={buildYear} onSelect={v => { setBuildYear(v); setErrors2(p => { const e = { ...p }; delete e.buildYear; return e; }); }}>
                      {opt}
                    </Opt>
                  ))}
                </div>
                {errors2.buildYear && <p className="text-red-500 text-sm">{errors2.buildYear}</p>}
              </div>
            </div>

            {/* Q5 */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <ThermometerSun className="w-3.5 h-3.5 text-primary" /> 5. Soll das Dach gedämmt werden?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Ja', 'Nein', 'Beratung gewünscht'].map(opt => (
                  <Opt key={opt} value={opt} current={insulation} onSelect={v => { setInsulation(v); setErrors2(p => { const e = { ...p }; delete e.insulation; return e; }); }}>
                    {opt}
                  </Opt>
                ))}
              </div>
              {errors2.insulation && <p className="text-red-500 text-sm">{errors2.insulation}</p>}
            </div>

            {/* Q6 */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                6. PLZ des Objekts
              </p>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={location}
                  onChange={e => { setLocation(e.target.value); setErrors2(p => { const er = { ...p }; delete er.location; return er; }); }}
                  placeholder="z.B. 10115"
                  className={
                    'w-full pl-12 pr-4 py-4 border-2 rounded-xl outline-none transition-all bg-white text-slate-900 placeholder:text-slate-400 font-medium text-lg ' +
                    (errors2.location ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-primary')
                  }
                />
              </div>
              {errors2.location && <p className="text-red-500 text-sm">{errors2.location}</p>}
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-4 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Zurück
              </button>
              <button
                type="button"
                onClick={goToStep3}
                className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors uppercase tracking-wide shadow-lg shadow-primary/20"
              >
                Weiter <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3 ──────────────────────────────────────────────────── */}
        {step === 3 && (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-4">
              <ShieldCheck className="w-7 h-7 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-900 font-medium leading-relaxed">
                <strong>Fast geschafft!</strong> Geben Sie Ihre Kontaktdaten ein, damit wir Sie mit einem passenden Fachbetrieb in Berlin verbinden können.
              </p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">7. Ihr Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setErrors3(p => { const er = { ...p }; delete er.name; return er; }); }}
                  placeholder="Max Mustermann"
                  className={
                    'w-full pl-12 pr-4 py-4 border-2 rounded-xl outline-none transition-all bg-white text-slate-900 placeholder:text-slate-400 font-medium ' +
                    (errors3.name ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-primary')
                  }
                />
              </div>
              {errors3.name && <p className="text-red-500 text-sm">{errors3.name}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">8. Telefon</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setErrors3(p => { const er = { ...p }; delete er.phone; return er; }); }}
                    placeholder="030 12345678"
                    className={
                      'w-full pl-12 pr-4 py-4 border-2 rounded-xl outline-none transition-all bg-white text-slate-900 placeholder:text-slate-400 font-medium ' +
                      (errors3.phone ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-primary')
                    }
                  />
                </div>
                {errors3.phone && <p className="text-red-500 text-sm">{errors3.phone}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">9. E-Mail</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setErrors3(p => { const er = { ...p }; delete er.email; return er; }); }}
                    placeholder="max@beispiel.de"
                    className={
                      'w-full pl-12 pr-4 py-4 border-2 rounded-xl outline-none transition-all bg-white text-slate-900 placeholder:text-slate-400 font-medium ' +
                      (errors3.email ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-primary')
                    }
                  />
                </div>
                {errors3.email && <p className="text-red-500 text-sm">{errors3.email}</p>}
              </div>
            </div>

            {status === 'error' && (
              <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 text-sm text-center">
                Fehler beim Senden. Bitte versuchen Sie es später erneut.
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={status === 'submitting'}
                  className="px-6 py-4 border-2 border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
                >
                  Zurück
                </button>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors uppercase tracking-wide shadow-lg shadow-primary/20 disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Wird gesendet…</>
                  ) : (
                    <>Kosten berechnen <CheckCircle className="w-5 h-5" /></>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <Lock className="w-3.5 h-3.5" />
                <span>SSL-verschlüsselt · Daten werden nicht weitergegeben.</span>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

export default Calculator;

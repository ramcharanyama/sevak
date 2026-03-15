import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Camera, Check, X } from 'lucide-react';
import { DOMAINS, SERVICES } from '../data/dummyData';
import { useApp } from '../context/AppContext';

const STEPS = ['Personal', 'Services', 'Pricing', 'Availability'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ProviderOnboardingScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useApp();
  const [step, setStep] = useState(0);

  // Step 1 state
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  // Step 2 state
  const [expandedDomain, setExpandedDomain] = useState(null);
  const [selectedServices, setSelectedServices] = useState({});

  // Step 3 state
  const [prices, setPrices] = useState({});

  // Step 4 state
  const [availableDays, setAvailableDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');

  const allSelectedServices = Object.values(selectedServices).flat();

  const toggleService = (domain, service) => {
    setSelectedServices(prev => {
      const current = prev[domain] || [];
      const exists = current.some(s => s.id === service.id);
      return {
        ...prev,
        [domain]: exists ? current.filter(s => s.id !== service.id) : [...current, service],
      };
    });
  };

  const toggleDay = (day) => {
    setAvailableDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else {
      showToast('🎉 Profile created successfully!');
      navigate('/provider-dashboard');
    }
  };

  const canNext = () => {
    if (step === 0) return name.trim().length > 1 && city.trim().length > 1;
    if (step === 1) return allSelectedServices.length > 0;
    return true;
  };

  return (
    <div className="screen bg-white">
      {/* Header with Progress */}
      <div className="px-4 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-4">
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} className="w-9 h-9 rounded-xl bg-card flex items-center justify-center">
              <ChevronLeft size={18} className="text-gray-700" />
            </button>
          )}
          <div className="flex-1">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{STEPS[step]}</span>
              <span>{t('step_of', { step: step + 1, total: STEPS.length })}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-36">
        {/* Step 1: Personal Details */}
        {step === 0 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-black text-gray-900 mb-1">{t('personal_details')}</h2>
            <p className="text-gray-500 text-sm mb-6">Tell us about yourself</p>

            {/* Photo Upload */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-card border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer">
                  <Camera size={24} className="text-gray-400 mb-1" />
                  <p className="text-[10px] text-gray-400 text-center">Upload Photo</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('full_name')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t('enter_name')}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" className="input-field" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{t('city')}</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder={t('enter_city')}
                  className="input-field"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Select Services */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-black text-gray-900 mb-1">{t('select_services')}</h2>
            <p className="text-gray-500 text-sm mb-4">{t('services_hint')}</p>

            {/* Selected chips */}
            {allSelectedServices.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4 p-3 bg-accent/10 rounded-2xl border border-accent/30">
                {allSelectedServices.map(s => (
                  <span key={s.id} className="chip chip-accent text-xs gap-1">
                    {s.icon} {s.label}
                    <button onClick={() => {
                      const domain = Object.keys(selectedServices).find(d => selectedServices[d].some(sv => sv.id === s.id));
                      if (domain) toggleService(domain, s);
                    }}>
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Domain Accordions */}
            <div className="space-y-2">
              {DOMAINS.map(domain => {
                const count = (selectedServices[domain.id] || []).length;
                const isOpen = expandedDomain === domain.id;
                return (
                  <div key={domain.id} className="card overflow-hidden">
                    <button
                      onClick={() => setExpandedDomain(isOpen ? null : domain.id)}
                      className="w-full flex items-center gap-3"
                    >
                      <span className="text-2xl">{domain.icon}</span>
                      <span className="flex-1 font-semibold text-gray-800 text-left text-sm">{domain.label}</span>
                      {count > 0 && <span className="badge badge-green text-[10px]">{count} selected</span>}
                      <ChevronRight size={16} className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2">
                        {(SERVICES[domain.id] || []).map(service => {
                          const selected = (selectedServices[domain.id] || []).some(s => s.id === service.id);
                          return (
                            <button
                              key={service.id}
                              onClick={() => toggleService(domain.id, service)}
                              className={`flex items-center gap-2 p-2.5 rounded-xl text-left text-sm transition-all duration-150 ${
                                selected ? 'bg-primary/10 border border-primary/30 text-primary' : 'bg-gray-50 border border-transparent text-gray-700'
                              }`}
                            >
                              <span>{service.icon}</span>
                              <span className="flex-1 text-xs font-medium">{service.label}</span>
                              {selected && <Check size={12} className="text-primary flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Pricing */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-black text-gray-900 mb-1">{t('set_pricing')}</h2>
            <p className="text-gray-500 text-sm mb-4">{t('price_per_service')}</p>
            <div className="space-y-3">
              {allSelectedServices.length === 0 ? (
                <div className="card text-center py-8">
                  <p className="text-4xl mb-3">💰</p>
                  <p className="text-gray-500 text-sm">Go back and select services first</p>
                </div>
              ) : (
                allSelectedServices.map(s => (
                  <div key={s.id} className="card flex items-center gap-3">
                    <span className="text-2xl">{s.icon}</span>
                    <span className="flex-1 font-semibold text-gray-800 text-sm">{s.label}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500 text-sm">₹</span>
                      <input
                        type="number"
                        placeholder="0"
                        value={prices[s.id] || ''}
                        onChange={e => setPrices(p => ({ ...p, [s.id]: e.target.value }))}
                        className="w-20 text-sm text-right bg-card border border-gray-100 rounded-xl px-2 py-1.5 outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Step 4: Availability */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-black text-gray-900 mb-1">{t('set_availability')}</h2>
            <p className="text-gray-500 text-sm mb-4">{t('choose_days')}</p>

            {/* Day Toggles */}
            <div className="card mb-4">
              <p className="text-sm font-semibold text-gray-700 mb-3">Available Days</p>
              <div className="flex gap-2 flex-wrap">
                {DAYS.map(day => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`w-12 h-12 rounded-xl text-sm font-bold transition-all duration-200 active:scale-90 ${
                      availableDays.includes(day) ? 'bg-primary text-white' : 'bg-card text-gray-500 border border-gray-100'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Range */}
            <div className="card">
              <p className="text-sm font-semibold text-gray-700 mb-3">{t('time_range')}</p>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">Start Time</p>
                  <input
                    type="time"
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                    className="input-field text-sm"
                  />
                </div>
                <div className="text-gray-400 mt-4">—</div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">End Time</p>
                  <input
                    type="time"
                    value={endTime}
                    onChange={e => setEndTime(e.target.value)}
                    className="input-field text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pb-8 pt-3 bg-gradient-to-t from-white via-white to-transparent">
        <button
          onClick={handleNext}
          disabled={!canNext()}
          className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {step === STEPS.length - 1 ? t('finish') : t('next')} →
        </button>
      </div>
    </div>
  );
}

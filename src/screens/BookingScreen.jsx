import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, MapPin, Clock, ChevronLeft as Prev, ChevronRight as Next } from 'lucide-react';
import { PROVIDERS, TIME_SLOTS } from '../data/dummyData';
import { useApp } from '../context/AppContext';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export default function BookingScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useApp();

  const provider = PROVIDERS.find(p => p.id === id);
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear,  setCurrentYear]  = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedService, setSelectedService] = useState(provider?.serviceLabels[0] || '');
  const [address, setAddress] = useState('');

  const getDaysInMonth = (m, y) => new Date(y, m + 1, 0).getDate();
  const getFirstDay    = (m, y) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay    = getFirstDay(currentMonth, currentYear);

  const handlePrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const handleNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const isPast = (day) => {
    const d = new Date(currentYear, currentMonth, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const formatDate = (day) => day ? `${day} ${MONTHS[currentMonth]} ${currentYear}` : '';

  const handleConfirm = () => {
    showToast(t('toast_booking_confirmed'));
    setTimeout(() => navigate('/my-bookings'), 500);
  };

  if (!provider) return null;

  return (
    <div className="min-h-dvh bg-white pb-32">
      {/* Header */}
      <div className="flex items-center px-4 sm:px-6 pt-12 pb-4 gap-3 sticky top-0 bg-white z-10 border-b border-gray-50">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl bg-card flex items-center justify-center hover:bg-gray-100">
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Book Service</h1>
        <div className="ml-auto flex items-center gap-2">
          <img src={provider.avatar} alt={provider.name} className="w-8 h-8 rounded-xl object-cover" />
          <p className="text-sm font-semibold text-gray-700">{provider.name}</p>
        </div>
      </div>

      {/* Main content — 2 col on desktop */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto lg:grid lg:grid-cols-2 lg:gap-8 lg:pt-6">
        <div>
          {/* Service Selector */}
          <div className="mb-4 pt-4 lg:pt-0">
            <p className="text-sm font-semibold text-gray-700 mb-2">Select Service</p>
            <div className="flex gap-2 flex-wrap">
              {provider.serviceLabels.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedService(s)}
                  className={`chip ${selectedService === s ? 'chip-active' : ''}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="mb-4">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <button onClick={handlePrevMonth} className="w-8 h-8 rounded-xl bg-card flex items-center justify-center hover:bg-gray-200">
                  <Prev size={16} className="text-gray-600 rotate-180" />
                </button>
                <p className="font-bold text-gray-900">{MONTHS[currentMonth]} {currentYear}</p>
                <button onClick={handleNextMonth} className="w-8 h-8 rounded-xl bg-card flex items-center justify-center hover:bg-gray-200">
                  <Next size={16} className="text-gray-600" />
                </button>
              </div>

              <div className="grid grid-cols-7 mb-2">
                {DAYS.map(d => <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d.slice(0,3)}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-y-1">
                {Array(firstDay).fill(null).map((_, i) => <div key={`e-${i}`} />)}
                {Array(daysInMonth).fill(null).map((_, i) => {
                  const day = i + 1;
                  const isToday    = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                  const isSelected = selectedDate === day;
                  const past       = isPast(day);
                  return (
                    <button
                      key={day}
                      onClick={() => !past && setSelectedDate(day)}
                      className={`cal-day mx-auto
                        ${isSelected ? 'bg-primary text-white font-bold' : ''}
                        ${isToday && !isSelected ? 'ring-2 ring-primary ring-offset-1 font-bold text-primary' : ''}
                        ${past ? 'cal-day-disabled' : !isSelected ? 'hover:bg-gray-100' : ''}
                      `}
                      disabled={past}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Time Slots */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">{t('select_time')}</p>
            <div className="flex gap-2 flex-wrap">
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={`chip flex-shrink-0 ${selectedTime === slot ? 'chip-active' : ''}`}
                >
                  <Clock size={12} /> {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — address + summary */}
        <div>
          {/* Address */}
          <div className="mb-4 pt-4 lg:pt-0">
            <p className="text-sm font-semibold text-gray-700 mb-2">{t('your_address')}</p>
            <div className="relative">
              <MapPin size={16} className="absolute left-4 top-4 text-gray-400" />
              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder={t('enter_address')}
                className="input-field pl-10 min-h-[80px] resize-none"
                rows={3}
              />
            </div>
          </div>

          {/* Booking Summary */}
          {(selectedDate || selectedTime) && (
            <div className="mb-4">
              <h3 className="section-title mb-3">{t('booking_summary')}</h3>
              <div className="card space-y-3">
                <div className="flex items-center gap-3">
                  <img src={provider.avatar} alt={provider.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{provider.name}</p>
                    <p className="text-xs text-gray-500">{provider.category}</p>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="space-y-2 text-sm">
                  <Row label="Service" value={selectedService} />
                  {selectedDate && <Row label="Date" value={formatDate(selectedDate)} />}
                  {selectedTime && <Row label="Time" value={selectedTime} />}
                  {address && <Row label="Address" value={address.slice(0, 45) + (address.length > 45 ? '...' : '')} />}
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700">Starting from</span>
                  <span className="text-lg font-black text-primary">{provider.priceRange.split('–')[0].trim()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Confirm on desktop (inline) */}
          <div className="hidden lg:block">
            <button
              onClick={handleConfirm}
              disabled={!selectedDate || !selectedTime}
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t('confirm_booking')}
            </button>
          </div>
        </div>
      </div>

      {/* Fixed button on mobile/tablet */}
      <div className="fixed bottom-0 left-0 right-0 px-4 pb-6 pt-3 bg-gradient-to-t from-white via-white to-transparent lg:hidden">
        <button
          onClick={handleConfirm}
          disabled={!selectedDate || !selectedTime}
          className="btn-primary w-full max-w-lg mx-auto disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t('confirm_booking')}
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-800 text-right max-w-[60%]">{value}</span>
    </div>
  );
}

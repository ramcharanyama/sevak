import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { WEEK_STATS } from '../data/dummyData';

const ACTIVE_DAY = 'Thu';

export default function StatsScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [period, setPeriod] = useState('week');

  const metrics = [
    { label: 'Total Bookings', value: '32', change: '+8',        icon: '📋', color: 'bg-primary/10 text-primary' },
    { label: 'Total Earnings', value: '₹24,800', change: '+₹3,200', icon: '💰', color: 'bg-accent/30 text-primary' },
    { label: 'Rating',         value: '4.8 ⭐',  change: '+0.2',    icon: '⭐', color: 'bg-amber-100 text-amber-700' },
    { label: 'Reviews',        value: '24',       change: '+6',      icon: '💬', color: 'bg-blue-100 text-blue-700' },
  ];

  return (
    <div className="page-bottom-pad">
      {/* Header */}
      <div className="px-page pt-10 lg:pt-8 pb-4 flex items-center justify-between">
        <h1 className="text-2xl font-black text-gray-900">{t('statistics')}</h1>
        <div className="flex bg-card rounded-xl p-1">
          {['week', 'month', 'year'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                period === p ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop: side-by-side chart + metrics */}
      <div className="px-page lg:grid lg:grid-cols-5 lg:gap-6 lg:items-start">

        {/* Chart — takes 3 cols on desktop */}
        <div className="mb-5 lg:mb-0 lg:col-span-3">
          <div className="card h-full">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-gray-500 font-medium">Bookings This {period}</p>
                <p className="text-3xl font-black text-gray-900">32 <span className="text-sm text-primary font-semibold">+8%</span></p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-primary" />
                  <span className="text-xs text-gray-500">Active</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-accent" />
                  <span className="text-xs text-gray-500">Other</span>
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={WEEK_STATS} barSize={28} barCategoryGap={8}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 500 }}
                />
                <YAxis hide />
                <Tooltip
                  cursor={false}
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="bg-gray-900 text-white text-xs px-2.5 py-1.5 rounded-xl shadow-lg">
                        {payload[0].payload.bookings} bookings
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="bookings" radius={[6, 6, 0, 0]}>
                  {WEEK_STATS.map(entry => (
                    <Cell key={entry.day} fill={entry.day === ACTIVE_DAY ? '#1E6B4A' : '#A8D672'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="flex justify-around mt-1">
              {WEEK_STATS.map(d => (
                <div key={d.day} className="text-center">
                  <p className={`text-[10px] font-bold ${d.day === ACTIVE_DAY ? 'text-primary' : 'text-gray-400'}`}>
                    {d.percent}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics + Performance — takes 2 cols on desktop */}
        <div className="lg:col-span-2 space-y-4">
          {/* Metric Cards — 2×2 grid */}
          <div className="grid grid-cols-2 gap-3">
            {metrics.map(metric => (
              <div key={metric.label} className="card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl">{metric.icon}</span>
                  <span className={`badge text-[10px] font-bold ${metric.color}`}>{metric.change}</span>
                </div>
                <p className="text-xl font-black text-gray-900">{metric.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Performance */}
          <div className="card" style={{ background: 'linear-gradient(135deg, #1E6B4A 0%, #2D8D62 100%)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp size={24} color="white" />
              </div>
              <div>
                <p className="text-white font-bold">Performance</p>
                <p className="text-white/70 text-xs">You're in top 15% this month! 🎉</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-white/70 mb-1">
                <span>Progress to next level</span>
                <span>68%</span>
              </div>
              <div className="h-2 rounded-full bg-white/20">
                <div className="h-full w-[68%] rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

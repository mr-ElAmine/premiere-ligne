import {useTranslations} from 'next-intl';
import {Car, Truck, Container, Check} from 'lucide-react';
import {Link} from '@/i18n/navigation';

const vehicleData = [
  {Icon: Car},
  {Icon: Truck},
  {Icon: Container},
] as const;

const specRows = [
  {label: 'Charge utile', key: 'payload'},
  {label: 'Volume', key: 'volume'},
  {label: 'Palettes', key: 'palettes'},
  {label: 'Dimensions', key: 'dimensions'},
] as const;

const zoneRows = [
  {zone: 'A', key: 'zoneA', dot: 'bg-accent', pill: 'text-accent bg-accent/10', priceClass: 'text-accent'},
  {zone: 'B', key: 'zoneB', dot: 'bg-blue-500', pill: 'text-blue-400 bg-blue-500/10', priceClass: ''},
  {zone: 'C', key: 'zoneC', dot: 'bg-emerald-500', pill: 'text-emerald-400 bg-emerald-500/10', priceClass: ''},
] as const;

export function VehiclePricing() {
  const t = useTranslations('transport');
  const tc = useTranslations('common');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-0 lg:gap-x-5 items-start">
      {[0, 1, 2].map((i) => {
        const {Icon} = vehicleData[i];
        const isHl = i === 1;

        return (
          <div
            key={i}
            className={`
              relative flex flex-col bg-surface rounded-2xl border overflow-hidden
              transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20
              ${isHl
                ? 'border-accent/30 lg:border-accent/40 lg:scale-[1.03] lg:z-10 lg:shadow-xl lg:shadow-accent/5'
                : 'border-white/[0.06]'
              }
            `}
          >
            {/* Recommended badge */}
            {isHl && (
              <div className="absolute top-4 right-4 lg:top-5 lg:right-5">
                <span className="px-3 py-1 bg-accent text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {tc('recommended')}
                </span>
              </div>
            )}

            {/* ── Header ── */}
            <div className={`px-6 pt-7 pb-5 ${isHl ? 'lg:bg-accent/[0.04]' : ''}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${isHl ? 'bg-accent/15' : 'bg-white/[0.04]'}`}>
                <Icon className={`w-6 h-6 ${isHl ? 'text-accent' : 'text-white/30'}`} />
              </div>
              <h3 className="text-xl font-bold font-heading leading-tight pr-20">
                {t(`vehicles.items.${i}.name`)}
              </h3>
              <p className="text-sm text-white/40 mt-1.5 leading-relaxed">
                {t(`vehicles.items.${i}.description`)}
              </p>
            </div>

            {/* ── Specs ── */}
            <div className="border-t border-white/[0.05]">
              <div className="px-6 py-1">
                {specRows.map((row, idx) => (
                  <div
                    key={row.key}
                    className={`flex items-center justify-between py-3.5 ${idx < specRows.length - 1 ? 'border-b border-white/[0.04]' : ''}`}
                  >
                    <span className="text-sm text-white/40">{row.label}</span>
                    <span className="text-sm font-semibold tabular-nums">
                      {t(`vehicles.items.${i}.${row.key}`)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Zone pricing ── */}
            <div className={`border-t border-white/[0.05] ${isHl ? 'lg:bg-accent/[0.02]' : ''}`}>
              <div className="px-6 py-5 flex-1 flex flex-col">
                <p className="text-[10px] text-white/25 uppercase tracking-[0.2em] mb-4">
                  Tarifs IDF
                </p>

                <div className="space-y-3 flex-1">
                  {zoneRows.map((z) => (
                    <div key={z.key} className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5 text-sm text-white/50">
                        <span className={`w-2 h-2 rounded-full ${z.dot}`} />
                        Zone {z.zone}
                      </span>
                      <span className={`text-xl font-bold font-heading tabular-nums ${z.priceClass}`}>
                        {t(`vehicles.items.${i}.${z.key}`)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* National */}
                <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-sm text-white/40">National</span>
                  <span className="text-sm font-semibold tabular-nums text-white/70">
                    {t(`vehicles.items.${i}.national`)}
                  </span>
                </div>
              </div>
            </div>

            {/* ── CTA ── */}
            <div className="px-6 pb-6 pt-2">
              <Link
                href="/contact"
                className={`
                  w-full flex items-center justify-center gap-2 py-3.5 rounded-lg text-sm font-semibold transition-colors
                  ${isHl
                    ? 'bg-accent hover:bg-accent-light text-white'
                    : 'bg-white/[0.04] border border-white/[0.08] text-white/70 hover:text-white hover:border-white/15'
                  }
                `}
              >
                <Check className="w-4 h-4" />
                {tc('getQuote')}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

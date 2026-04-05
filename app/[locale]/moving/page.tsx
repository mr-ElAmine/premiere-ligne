import { useTranslations } from "next-intl";
import {
  ClipboardCheck,
  Package,
  Truck,
  Home,
  Check,
  ArrowRight,
  ChevronRight,
  Shield,
  Star,
  Crown,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

const processIcons = [ClipboardCheck, Package, Truck, Home];
const packageIcons = [Shield, Truck, Star, Crown];

export default function MovingPage() {
  const t = useTranslations("moving");
  const tc = useTranslations("common");
  const tn = useTranslations("nav");

  return (
    <>
      {/* ── COMPACT HERO ── */}
      <section className="relative bg-surface overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">
              {tn("home")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{tn("moving")}</span>
          </nav>

          <p className="text-accent font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            {t("hero.subtitle")}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading">
            {t("hero.title")}
          </h1>
        </div>
      </section>

      {/* ── PROCESS SECTION ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-center mb-16">
            {t("process.title")}
          </h2>

          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {[0, 1, 2, 3].map((i) => {
                const Icon = processIcons[i];
                return (
                  <div key={i} className="text-center">
                    {/* Circle with icon */}
                    <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mb-5 relative z-10">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    {/* Step number below circle */}
                    <span className="text-accent font-bold text-sm font-heading tracking-wider tabular-nums">
                      {t(`process.steps.${i}.number`)}
                    </span>
                    <h3 className="text-lg font-semibold mt-2 mb-2">
                      {t(`process.steps.${i}.title`)}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                      {t(`process.steps.${i}.description`)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING GRID ── */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-semibold text-sm tracking-[0.2em] uppercase mb-2 text-center">
            {t("pricing.subtitle")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-center mb-14">
            {t("pricing.title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const isHighlighted = i === 1;
              const pkg = t.raw(`pricing.packages.${i}`) as {
                features: string[];
                highlighted: boolean;
              };
              const Icon = packageIcons[i];

              return (
                <div
                  key={i}
                  className={`relative bg-dark p-6 border-l-4 transition-all duration-200 flex flex-col ${
                    isHighlighted
                      ? "border-l-accent border-accent/20 shadow-lg shadow-accent/5"
                      : "border-l-white/10 border-white/5 hover:-translate-y-1"
                  }`}
                >
                  {isHighlighted && (
                    <span className="absolute -top-3 left-6 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full uppercase tracking-wider">
                      {tc("recommended")}
                    </span>
                  )}

                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${isHighlighted ? "bg-accent/15" : "bg-white/[0.04]"}`}
                  >
                    <Icon
                      className={`w-5 h-5 ${isHighlighted ? "text-accent" : "text-white/30"}`}
                    />
                  </div>

                  <h3 className="text-xl font-bold font-heading mb-1">
                    {t(`pricing.packages.${i}.name`)}
                  </h3>
                  <p className="text-sm text-white/40 mb-6">
                    {t(`pricing.packages.${i}.description`)}
                  </p>

                  <ul className="space-y-4 flex-1 mb-6">
                    {pkg.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${isHighlighted ? "text-accent" : "text-white/30"}`}
                        />
                        <span className="text-white/60">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-md font-semibold text-sm transition-colors mt-10 ${
                      isHighlighted
                        ? "bg-accent hover:bg-accent-light text-white"
                        : "border border-white/15 text-white/70 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {tc("getQuote")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

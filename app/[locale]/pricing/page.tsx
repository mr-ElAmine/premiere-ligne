import { useTranslations } from "next-intl";
import {
  Check,
  X,
  ChevronDown,
  ArrowRight,
  Shield,
  Truck,
  Crown,
  Star,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

const packageIcons = [Shield, Truck, Star, Crown];

export default function PricingPage() {
  const t = useTranslations("pricing");
  const tPackages = useTranslations("moving.pricing");
  const tCommon = useTranslations("common");

  const packageKeys = ["eco", "standard", "silver", "prestige"] as const;

  return (
    <>
      {/* ── COMPACT HERO ── */}
      <section className="relative bg-surface py-20 overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-white/70">Tarifs</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading">
            {t("hero.title")}
          </h1>
          <p className="mt-3 text-white/50 text-lg">{t("hero.subtitle")}</p>
        </div>
      </section>

      {/* ── PRICING CARDS ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            {t("packages.title")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-heading">
            {t("packages.title")}
          </h2>
          <p className="text-white/50 max-w-2xl mb-12">
            {t("packages.subtitle")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const pkg = tPackages.raw(`packages.${i}`) as {
                name: string;
                description: string;
                features: string[];
                highlighted: boolean;
              };
              const Icon = packageIcons[i];

              return (
                <div
                  key={i}
                  className={`relative bg-surface rounded-lg p-6 border transition-transform hover:-translate-y-1 duration-200 flex flex-col ${
                    pkg.highlighted
                      ? "border-accent ring-1 ring-accent/30"
                      : "border-white/5"
                  }`}
                >
                  {pkg.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-xs font-bold rounded-full uppercase tracking-wider">
                      {tCommon("recommended")}
                    </span>
                  )}

                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>

                  <h3 className="text-xl font-bold font-heading mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-white/50 mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-5 flex-1 mb-6">
                    {pkg.features.map((feature, j) => (
                      <li key={j} className="flex gap-2 text-sm">
                        <Check className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                        <span className="text-white/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`inline-flex items-center justify-center gap-2 w-full px-6 py-3 font-semibold rounded-md transition-colors text-sm mt-10 ${
                      pkg.highlighted
                        ? "bg-accent hover:bg-accent-light text-white"
                        : "border border-white/20 text-white hover:bg-white/5"
                    }`}
                  >
                    Demander un devis
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── COMPARISON ── */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 font-heading">
            {t("compare.title")}
          </h2>

          {/* Mobile: stacked cards per package */}
          <div className="sm:hidden space-y-6">
            {packageKeys.map((key) => {
              const label =
                key === "eco"
                  ? "Economique"
                  : key.charAt(0).toUpperCase() + key.slice(1);
              const features = t.raw("compare.features") as Array<{
                name: string;
                eco: boolean;
                standard: boolean;
                silver: boolean;
                prestige: boolean;
              }>;
              return (
                <div
                  key={key}
                  className={`rounded-lg border p-5 ${key === "standard" ? "border-accent/30 bg-accent/[0.03]" : "border-white/5 bg-dark"}`}
                >
                  <h3
                    className={`font-bold font-heading text-base mb-4 ${key === "standard" ? "text-accent" : "text-white/80"}`}
                  >
                    {label}
                  </h3>
                  <ul className="space-y-2.5">
                    {features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm">
                        {f[key] ? (
                          <Check className="w-4 h-4 text-accent shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-white/15 shrink-0" />
                        )}
                        <span
                          className={f[key] ? "text-white/70" : "text-white/30"}
                        >
                          {f.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Desktop: table */}
          <div className="hidden sm:block overflow-x-auto rounded-lg border border-white/5">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-dark">
                  <th className="text-left p-4 font-semibold text-white/70 min-w-[200px]">
                    Fonctionnalite
                  </th>
                  {packageKeys.map((key) => (
                    <th
                      key={key}
                      className={`p-4 text-center font-semibold capitalize min-w-[120px] ${
                        key === "standard" ? "text-accent" : "text-white/70"
                      }`}
                    >
                      {key === "eco"
                        ? "Economique"
                        : key.charAt(0).toUpperCase() + key.slice(1)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(
                  t.raw("compare.features") as Array<{
                    name: string;
                    eco: boolean;
                    standard: boolean;
                    silver: boolean;
                    prestige: boolean;
                  }>
                ).map((feature, i) => (
                  <tr
                    key={i}
                    className={`border-t border-white/5 ${
                      i % 2 === 0 ? "bg-dark/50" : "bg-surface"
                    }`}
                  >
                    <td className="p-4 text-white/70">{feature.name}</td>
                    {packageKeys.map((key) => (
                      <td key={key} className="p-4 text-center">
                        {feature[key] ? (
                          <Check className="w-5 h-5 text-accent mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-white/20 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── PRICING FAQ ── */}
      <section className="bg-dark py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-heading">
            {t("faq.title")}
          </h2>

          <div className="space-y-3 mt-8">
            {[0, 1, 2].map((i) => (
              <details
                key={i}
                className="group bg-surface rounded-lg border border-white/5 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-white/[0.02] transition-colors">
                  <span className="font-medium text-sm pr-4">
                    {t(`faq.items.${i}.question`)}
                  </span>
                  <ChevronDown className="w-4 h-4 text-white/40 shrink-0 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <div className="px-5 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                  {t(`faq.items.${i}.answer`)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ChevronRight,
  ClipboardCheck,
  Package,
  Truck,
  Home,
  Boxes,
  Globe,
  Layers,
  Check,
  Warehouse,
  Clock,
  KeyRound,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";

const stepIcons = [ClipboardCheck, Package, Truck, Home];
const transportIcons = [Package, Boxes, Layers, Globe];
const storageIcons = [Warehouse, Clock, KeyRound, ShieldCheck];

export default function ServicesPage() {
  const t = useTranslations("services");
  const nav = useTranslations("nav");
  const common = useTranslations("common");

  return (
    <>
      {/* ── COMPACT HERO ── */}
      <section className="relative bg-surface py-24 overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="absolute -right-20 top-0 w-[400px] h-full bg-primary/20 -skew-x-12 origin-top-right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">
              {nav("home")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{t("hero.title")}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-heading">
            {t("hero.title")}
          </h1>
          <p className="mt-4 text-lg text-white/50 max-w-xl">
            {t("hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── SECTION 1: DEMENAGEMENT ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
                {t("tabs.moving")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading">
                {t("moving.title")}
              </h2>
            </div>
            <Link
              href="/moving"
              className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-all"
            >
              {common("learnMore")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-white/50 max-w-2xl leading-relaxed -mt-6 mb-12">
            {t("moving.description")}
          </p>

          {/* 4-step process cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const Icon = stepIcons[i];
              return (
                <div
                  key={i}
                  className="relative bg-surface
                   p-6 border-l-4 border-accent group hover:-translate-y-1 transition-transform duration-200"
                >
                  <span className="text-6xl font-bold text-accent/[0.06] font-heading absolute top-1 right-3 tabular-nums leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {t(`moving.steps.${i}.title`)}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {t(`moving.steps.${i}.description`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: TRANSPORT ── */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
                {t("tabs.transport")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 font-heading">
                {t("transport.title")}
              </h2>
            </div>
            <Link
              href="/transport"
              className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-all"
            >
              {common("learnMore")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-white/50 max-w-2xl leading-relaxed -mt-6 mb-12">
            {t("transport.description")}
          </p>

          {/* Transport type cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const Icon = transportIcons[i];
              return (
                <div
                  key={i}
                  className="group bg-dark rounded-lg p-6 border border-white/5 hover:border-accent/30 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`transport.types.${i}.title`)}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {t(`transport.types.${i}.description`)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Destinations */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/6">
            {[
              {
                icon: MapPin,
                label: "France",
                desc: "Tout le territoire metropolitain",
                accent: "text-accent",
              },
              {
                icon: Globe,
                label: "Europe",
                desc: "Espagne, Portugal, Allemagne, Belgique",
                accent: "text-blue-400",
              },
              {
                icon: Truck,
                label: "Afrique",
                desc: "Cameroun, Sénégal, Côte d'Ivoire, Mali",
                accent: "text-emerald-400",
              },
            ].map((dest) => (
              <div
                key={dest.label}
                className="py-8 sm:py-6 sm:px-8 text-center sm:text-left"
              >
                <dest.icon
                  className={`w-6 h-6 ${dest.accent} mb-3 mx-auto sm:mx-0`}
                />
                <h3 className="text-xl font-bold font-heading mb-1">
                  {dest.label}
                </h3>
                <p className="text-sm text-white/35 leading-relaxed">
                  {dest.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: STOCKAGE ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
                {t("tabs.storage")}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6 font-heading">
                {t("storage.title")}
              </h2>
              <p className="text-white/50 leading-relaxed mb-10">
                {t("storage.description")}
              </p>

              {/* Feature list */}
              <div className="space-y-4">
                {[0, 1, 2, 3].map((i) => {
                  const Icon = storageIcons[i];
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-4 bg-surface rounded-lg px-5 py-4 border border-white/5"
                    >
                      <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-sm font-medium">
                        {t(`storage.features.${i}`)}
                      </span>
                      <Check className="w-5 h-5 text-accent ml-auto shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Storage image */}
            <div className="hidden lg:block">
              <div className="rounded-lg overflow-hidden border border-white/5">
                <img
                  src="/images/storage-warehouse.jpg"
                  alt="Entrepot de stockage"
                  className="w-full object-cover aspect-[4/5]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading">
            Besoin d'un devis ?
          </h2>
          <p className="mt-3 text-white/80 max-w-lg mx-auto">
            Contactez-nous pour un devis gratuit et personnalise.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-surface hover:bg-dark text-white font-semibold rounded-md transition-colors"
          >
            {common("getQuote")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

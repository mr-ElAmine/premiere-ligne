import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Calendar,
  Globe,
  TrendingUp,
  Boxes,
  ChevronRight,
} from "lucide-react";

const timelineIcons = [Calendar, Globe, TrendingUp, Boxes];

export default function AboutPage() {
  const t = useTranslations("about");
  const nav = useTranslations("nav");

  return (
    <>
      {/* ── COMPACT HERO ── */}
      <section className="relative bg-surface py-24 overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="absolute -right-20 top-0 w-[400px] h-full bg-primary/20 -skew-x-12 origin-top-right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link
              href="/"
              className="hover:text-white/70 transition-colors"
            >
              {nav("home")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{nav("about")}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            {t("hero.title")}
          </h1>
          <p className="mt-4 text-lg text-white/50 max-w-xl">
            {t("hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── COMPANY STORY ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text + timeline */}
            <div>
              <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
                {t("story.tag")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-heading">
                {t("story.title")}
              </h2>
              <p className="text-white/50 leading-relaxed mb-12">
                {t("story.description")}
              </p>

              {/* Vertical timeline */}
              <div className="relative space-y-10">
                {/* Vertical line */}
                <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-accent/20" />

                {[0, 1, 2, 3].map((i) => {
                  const Icon = timelineIcons[i];
                  return (
                    <div key={i} className="flex gap-6 items-start">
                      {/* Icon dot on the line - opaque bg to cover the vertical line */}
                      <div className="shrink-0 w-10 h-10 rounded-full bg-dark border-2 border-accent flex items-center justify-center relative z-10">
                        <Icon className="w-4 h-4 text-accent" />
                      </div>
                      {/* Content */}
                      <div>
                        <span className="text-accent font-bold text-sm font-heading tabular-nums">
                          {t(`story.timeline.${i}.year`)}
                        </span>
                        <h3 className="text-lg font-semibold mt-1">
                          {t(`story.timeline.${i}.title`)}
                        </h3>
                        <p className="text-sm text-white/50 mt-1">
                          {t(`story.timeline.${i}.description`)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: image */}
            <div className="hidden lg:block">
              <div className="rounded-lg overflow-hidden border border-white/5">
                <img
                  src="/images/about-team.jpg"
                  alt="PREMIERE LIGNE - Equipe et logistique"
                  className="w-full h-full object-cover aspect-[4/5]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="bg-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <span className="text-4xl sm:text-5xl font-bold font-heading tabular-nums">
                  {t(`stats.${i}.value`)}
                  {t(`stats.${i}.suffix`)}
                </span>
                <p className="text-sm text-white/70 mt-2">
                  {t(`stats.${i}.label`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

const contactSchema = z.object({
  nom: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Adresse email invalide"),
  telephone: z.string().min(1, "Le telephone est requis"),
  serviceType: z.string().min(1, "Selectionnez un service"),
  date: z.string().optional(),
  adresseDepart: z.string().optional(),
  adresseArrivee: z.string().optional(),
  volume: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nom: "",
      email: "",
      telephone: "",
      serviceType: "",
      date: "",
      adresseDepart: "",
      adresseArrivee: "",
      volume: "",
      message: "",
    },
  });

  const serviceTypes = t.raw("serviceTypes") as string[];
  const volumes = t.raw("volumes") as string[];

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Contact form submitted:", data);
      toast.success(t("success"));
      reset();
    } catch {
      toast.error(t("error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full bg-surface border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors";

  const selectClasses =
    "w-full bg-surface border border-white/10 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-colors appearance-none";

  return (
    <div className="bg-surface rounded-lg border border-white/5 p-6 sm:p-8">
      <h2 className="text-2xl font-bold font-heading mb-6">{t("title")}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Row: Name + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("name")} *
            </label>
            <input
              {...register("nom")}
              className={inputClasses}
              placeholder="Jean Dupont"
            />
            {errors.nom && (
              <p className="mt-1 text-xs text-red-500">{errors.nom.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("email")} *
            </label>
            <input
              {...register("email")}
              type="email"
              className={inputClasses}
              placeholder="jean@exemple.fr"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Row: Phone + Service Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("phone")} *
            </label>
            <input
              {...register("telephone")}
              type="tel"
              className={inputClasses}
              placeholder="06 12 34 56 78"
            />
            {errors.telephone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.telephone.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("serviceType")} *
            </label>
            <select {...register("serviceType")} className={selectClasses}>
              <option value="">-- Choisir --</option>
              {serviceTypes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.serviceType && (
              <p className="mt-1 text-xs text-red-500">
                {errors.serviceType.message}
              </p>
            )}
          </div>
        </div>

        {/* Row: Date + Volume */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("date")}
            </label>
            <input
              {...register("date")}
              type="date"
              className={inputClasses}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("volume")}
            </label>
            <select {...register("volume")} className={selectClasses}>
              <option value="">-- Choisir --</option>
              {volumes.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row: Address From + To */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("from")}
            </label>
            <input
              {...register("adresseDepart")}
              className={inputClasses}
              placeholder="Paris, France"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-1.5">
              {t("to")}
            </label>
            <input
              {...register("adresseArrivee")}
              className={inputClasses}
              placeholder="Douala, Cameroun"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-1.5">
            {t("message")}
          </label>
          <textarea
            {...register("message")}
            rows={4}
            className={inputClasses + " resize-none"}
            placeholder={t("messagePlaceholder")}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-md transition-colors"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              {t("submit")}
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

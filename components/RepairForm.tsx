"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";

const repairSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  repairType: z.enum([
    "nettoyage",
    "mise-a-taille",
    "restauration",
    "autre",
  ], {
    required_error: "Veuillez sélectionner un type de réparation",
  }),
  description: z.string().min(10, "Veuillez décrire votre demande (minimum 10 caractères)"),
  image: z.any().optional(),
});

type RepairFormData = z.infer<typeof repairSchema>;

export default function RepairForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RepairFormData>({
    resolver: zodResolver(repairSchema),
  });

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const onSubmit = async (data: RepairFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      if (data.phone) formData.append("phone", data.phone);
      formData.append("repairType", data.repairType);
      formData.append("description", data.description);
      
      if (data.image && data.image.length > 0) {
        formData.append("image", data.image[0]);
      }

      const response = await fetch("/api/repair", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur est survenue");
      }

      setSubmitSuccess(true);
      reset();
      
      // Nettoyer le timeout précédent s'il existe
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Réinitialiser le message de succès après 5 secondes
      timeoutRef.current = setTimeout(() => {
        setSubmitSuccess(false);
        timeoutRef.current = null;
      }, 5000);
    } catch (error) {
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : "Une erreur est survenue. Veuillez réessayer."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 md:p-12 rounded-2xl shadow-luxury">
      <div className="space-y-6 md:space-y-8">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-3">
            Nom complet <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 bg-off-white"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm text-red-600 font-medium" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-3">
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 bg-off-white"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-600 font-medium" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-3">
            Téléphone
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 bg-off-white"
          />
        </div>

        {/* Repair Type */}
        <div>
          <label htmlFor="repairType" className="block text-sm font-semibold text-charcoal mb-3">
            Type de réparation <span className="text-gold">*</span>
          </label>
          <select
            id="repairType"
            {...register("repairType")}
            className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 bg-off-white"
            aria-invalid={errors.repairType ? "true" : "false"}
            aria-describedby={errors.repairType ? "repairType-error" : undefined}
          >
            <option value="">Sélectionnez un type</option>
            <option value="nettoyage">Nettoyage</option>
            <option value="mise-a-taille">Mise à taille</option>
            <option value="restauration">Restauration bijoux anciens</option>
            <option value="autre">Autre</option>
          </select>
          {errors.repairType && (
            <p id="repairType-error" className="mt-2 text-sm text-red-600 font-medium" role="alert">
              {errors.repairType.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-charcoal mb-3">
            Description de votre demande <span className="text-gold">*</span>
          </label>
          <textarea
            id="description"
            rows={6}
            {...register("description")}
            className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 resize-none bg-off-white"
            aria-invalid={errors.description ? "true" : "false"}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description && (
            <p id="description-error" className="mt-2 text-sm text-red-600 font-medium" role="alert">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Image Upload */}
        <div>
          <label htmlFor="image" className="block text-sm font-semibold text-charcoal mb-3">
            Photo de votre bijou <span className="text-charcoal/50 font-normal">(optionnel)</span>
          </label>
          <div className="relative">
            <input
              id="image"
              type="file"
              accept="image/*"
              {...register("image")}
              className="w-full px-5 py-3 border-2 border-charcoal/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-300 bg-off-white file:mr-4 file:py-2 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gold/10 file:text-charcoal hover:file:bg-gold/20 file:cursor-pointer file:transition-colors"
            />
          </div>
          <p className="mt-2 text-sm text-charcoal/60">
            Formats acceptés : JPG, PNG, WEBP (max 5MB)
          </p>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800"
            role="alert"
          >
            <p className="font-medium">Message envoyé avec succès !</p>
            <p className="text-sm mt-1">Nous vous répondrons dans les plus brefs délais.</p>
          </motion.div>
        )}

        {/* Error Message */}
        {submitError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800"
            role="alert"
          >
            <p>{submitError}</p>
          </motion.div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative w-full px-10 py-4 bg-gold text-charcoal font-semibold text-lg rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 focus-visible-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-luxury hover:shadow-luxury-hover"
        >
          <span className="relative z-10">
            {isSubmitting ? "Envoi en cours..." : "Envoyer la demande"}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-gold to-[#F4D03F] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </form>
  );
}


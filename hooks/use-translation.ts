"use client"

import { useLanguage } from "@/context/language-context"
import { translations } from "@/lib/data"

export function useTranslation() {
  const { locale, setLocale } = useLanguage()

  const t = translations[locale]

  return { t, locale, setLocale }
}

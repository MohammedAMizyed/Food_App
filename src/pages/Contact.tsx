import { useState, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import PageHero from "@/components/PageHero"
import Reveal from "@/components/Reveal"
import SectionTitle from "@/components/SectionTitle"
import { cn } from "@/lib/utils"

const contactInfo = [
  { icon: FiMapPin, key: "visit", lines: ["contact.info.street", "contact.info.city"] },
  { icon: FiPhone, key: "call", lines: ["+970 59 000 0000", "+970 59 111 1111"] },
  { icon: FiMail, key: "email", lines: ["hello@foodapp.com", "support@foodapp.com"] },
]

const hours = [
  { day: "weekdays", time: "10:00 AM – 11:00 PM" },
  { day: "saturday", time: "11:00 AM – 12:00 AM" },
  { day: "sunday", time: "12:00 PM – 10:00 PM" },
]

type FormState = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = { name: "", email: "", subject: "", message: "" }

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = "contact.errors.name"
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "contact.errors.email"
  if (form.message.trim().length < 10) errors.message = "contact.errors.message"
  return errors
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-all duration-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    // No backend yet — this is where the message would be sent to an API.
    setSubmitted(true)
    setForm(emptyForm)
  }

  return (
    <>
      <PageHero crumbs={[{ label: t("contact.crumb") }]} />

      <section className="container py-16">
        <SectionTitle title={t("contact.title")} subtitle={t("contact.subtitle")} className="mb-12" />

        <div className="grid gap-6 sm:grid-cols-3">
          {contactInfo.map(({ icon: Icon, key, lines }, i) => (
            <Reveal key={key} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-white/5 bg-[#1d1d1d] p-6 text-center text-white transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-500/10 text-2xl text-red-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white">
                  <Icon />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{t(`contact.info.${key}`)}</h3>
                {lines.map((line) => (
                  <p key={line} dir={key === "visit" ? undefined : "ltr"} className="text-white/65">
                    {line.startsWith("contact.") ? t(line) : line}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container grid gap-8 pb-10 lg:grid-cols-[3fr_2fr]">
        {/* Form */}
        <Reveal>
          <div className="rounded-3xl border border-white/5 bg-[#1d1d1d] p-6 text-white sm:p-10">
            <h2 className="secondaryFont mb-2 text-[30px] sm:text-[40px]">{t("contact.formTitle")}</h2>
            <p className="mb-8 text-white/60">
              {t("contact.formText")}
            </p>

            {submitted ? (
              <div className="flex animate-in fade-in zoom-in-95 flex-col items-center gap-4 py-10 text-center duration-500">
                <FiCheckCircle className="text-6xl text-green-500" />
                <h3 className="text-2xl font-semibold">{t("contact.thanks")}</h3>
                <p className="text-white/65">{t("contact.thanksText")}</p>
                <Button
                  variant="outline"
                  className="mt-2 rounded-full bg-transparent text-white"
                  onClick={() => setSubmitted(false)}
                >
                  {t("contact.another")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field label={t("contact.name")} error={errors.name && t(errors.name)}>
                  <input
                    className={cn(inputClass, errors.name && "border-red-500")}
                    placeholder={t("contact.namePlaceholder")}
                    value={form.name}
                    onChange={(e) => update("name")(e.target.value)}
                  />
                </Field>
                <Field label={t("contact.email")} error={errors.email && t(errors.email)}>
                  <input
                    type="email"
                    dir="ltr"
                    className={cn(inputClass, errors.email && "border-red-500")}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => update("email")(e.target.value)}
                  />
                </Field>
                <Field label={t("contact.subject")} className="sm:col-span-2">
                  <input
                    className={inputClass}
                    placeholder={t("contact.subjectPlaceholder")}
                    value={form.subject}
                    onChange={(e) => update("subject")(e.target.value)}
                  />
                </Field>
                <Field label={t("contact.message")} error={errors.message && t(errors.message)} className="sm:col-span-2">
                  <textarea
                    rows={5}
                    className={cn(inputClass, "resize-none", errors.message && "border-red-500")}
                    placeholder={t("contact.messagePlaceholder")}
                    value={form.message}
                    onChange={(e) => update("message")(e.target.value)}
                  />
                </Field>
                <Button
                  type="submit"
                  variant="destructive"
                  className="group rounded-full py-6 text-lg transition-transform active:scale-95 sm:col-span-2 sm:w-fit sm:px-10"
                >
                  {t("contact.send")}
                  <FiSend className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </Button>
              </form>
            )}
          </div>
        </Reveal>

        {/* Opening hours */}
        <Reveal delay={150}>
          <div className="h-full rounded-3xl bg-linear-to-br from-[#D62828] to-[#7a1010] p-6 text-white sm:p-10">
            <FiClock className="mb-4 text-4xl" />
            <h2 className="secondaryFont mb-6 text-[30px] sm:text-[40px]">{t("contact.hoursTitle")}</h2>
            <ul className="space-y-4">
              {hours.map(({ day, time }) => (
                <li
                  key={day}
                  className="flex flex-col justify-between gap-1 border-b border-white/20 pb-3 sm:flex-row"
                >
                  <span className="font-semibold">{t(`contact.hours.${day}`)}</span>
                  <span dir="ltr" className="text-white/80">{time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-white/80">
              {t("contact.hoursNote")}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="text-sm font-medium text-white/80">{label}</span>
      {children}
      {error && (
        <span className="animate-in fade-in slide-in-from-top-1 text-sm text-red-400">
          {error}
        </span>
      )}
    </label>
  )
}

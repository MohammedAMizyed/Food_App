import { cn } from "@/lib/utils"

type Props = {
  title: string
  subtitle?: string
  className?: string
}

export default function SectionTitle({ title, subtitle = title, className }: Props) {
  return (
    <div className={cn("text-center text-white", className)}>
      <h3 className="text-[18px] sm:text-[20px] font-medium uppercase">{subtitle}</h3>
      <h2 className="secondaryFont text-[30px] sm:text-[54px] font-medium">{title}</h2>
    </div>
  )
}

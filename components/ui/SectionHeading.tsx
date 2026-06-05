import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, copy, align = "left" }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", align === "center" && "mx-auto max-w-3xl text-center")}>
      <p className="section-label mb-4">{eyebrow}</p>
      <h2 className="font-syne text-3xl font-bold tracking-[-0.03em] text-on-surface md:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 max-w-2xl text-base leading-7 text-on-muted/70">{copy}</p> : null}
    </div>
  );
}

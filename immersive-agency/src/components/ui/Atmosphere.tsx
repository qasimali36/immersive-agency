type Variant = "aurora" | "radar" | "columns" | "beams" | "orbit";

const rings = [0.36, 0.52, 0.68, 0.84];

export function Atmosphere({
  variant = "aurora",
  className = "",
  tone = "lime",
}: {
  variant?: Variant;
  className?: string;
  tone?: "lime" | "blue" | "mixed";
}) {
  const accent =
    tone === "blue" ? "rgba(108,140,255,0.55)" : tone === "mixed" ? "rgba(108,140,255,0.58)" : "rgba(215,255,58,0.55)";

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-grid opacity-60" />

      {variant === "aurora" && (
        <>
          <div className="aurora aurora-lime animate-drift left-[8%] top-[12%] h-[44vw] w-[44vw]" />
          <div className="aurora aurora-blue animate-drift-slow right-[-6%] top-[2%] h-[36vw] w-[36vw]" />
          <div className="aurora aurora-mint animate-drift left-[38%] bottom-[-18%] h-[40vw] w-[40vw]" />
        </>
      )}

      {variant === "radar" && (
        <div className="absolute right-[-16%] top-1/2 aspect-square w-[92vw] -translate-y-1/2 md:right-[-8%] md:w-[64vw]">
          {rings.map((r, i) => (
            <div
              key={r}
              className="absolute rounded-full border"
              style={{
                inset: `${(1 - r) * 50}%`,
                borderColor: i === 0 ? accent : "rgba(244,242,236,0.09)",
              }}
            />
          ))}
          <div
            className="animate-spin-slow absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, ${accent}, transparent 22%, transparent 78%, rgba(108,140,255,0.3), transparent)`,
              maskImage: "radial-gradient(circle, transparent 12%, black 13%, black 100%)",
              WebkitMaskImage: "radial-gradient(circle, transparent 12%, black 13%, black 100%)",
              opacity: 0.55,
            }}
          />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D7FF3A] shadow-[0_0_40px_10px_rgba(215,255,58,0.25)]" />
        </div>
      )}

      {variant === "columns" && (
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="relative h-full flex-1 border-r border-[rgba(244,242,236,0.055)] last:border-r-0">
              {i === 2 && <div className="absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#D7FF3A]/[0.06] to-transparent" />}
              {i === 4 && <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#6C8CFF]/[0.09] to-transparent" />}
            </div>
          ))}
        </div>
      )}

      {variant === "beams" && (
        <>
          <div
            className="absolute -top-[30%] left-[12%] h-[160%] w-[16vw] rotate-[24deg] opacity-40 blur-[2px]"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(215,255,58,0.16), transparent)" }}
          />
          <div
            className="absolute -top-[20%] left-[54%] h-[150%] w-[8vw] rotate-[18deg] opacity-30 blur-[3px]"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(244,242,236,0.16), transparent)" }}
          />
          <div className="aurora aurora-blue animate-drift-slow right-[-10%] top-[-10%] h-[36vw] w-[36vw]" />
        </>
      )}

      {variant === "orbit" && (
        <div className="absolute left-1/2 top-1/2 aspect-square w-[86vw] -translate-x-1/2 -translate-y-1/2 md:w-[58vw]">
          <div className="absolute inset-0 rounded-full border border-[rgba(244,242,236,0.1)]" />
          <div className="absolute inset-[9%] rounded-full border border-[rgba(244,242,236,0.07)]" />
          <div className="absolute inset-[22%] rounded-full border border-[rgba(215,255,58,0.2)]" />
          <div className="animate-spin-slower absolute inset-[9%]">
            <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#D7FF3A]" />
          </div>
          <div className="animate-spin-slow absolute inset-[22%]">
            <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#6C8CFF]" />
          </div>
          <div className="animate-pulse-soft absolute inset-[36%] rounded-full bg-[#6C8CFF]/[0.12] blur-2xl" />
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_10%,transparent_25%,rgba(7,9,14,0.72)_94%)]" />
    </div>
  );
}

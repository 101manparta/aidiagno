export function GlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-left vibrant royal blue to cyan wave orb */}
      <div
        className="absolute -top-40 -left-36 w-[560px] h-[560px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(7, 86, 184, 0.58) 0%, rgba(56, 189, 248, 0.42) 55%, rgba(56, 189, 248, 0) 78%)',
        }}
      />

      {/* Top-right aqua & mint emerald luminous wave */}
      <div
        className="absolute -top-24 -right-32 w-[540px] h-[540px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(22, 160, 133, 0.45) 0%, rgba(56, 189, 248, 0.38) 52%, rgba(255, 255, 255, 0) 78%)',
        }}
      />

      {/* Mid-canvas flowing blue-mint glass refraction band */}
      <div
        className="absolute top-[36%] left-1/2 -translate-x-1/2 w-[920px] h-[440px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'linear-gradient(120deg, rgba(7, 86, 184, 0.30) 0%, rgba(56, 189, 248, 0.35) 48%, rgba(22, 160, 133, 0.32) 100%)',
        }}
      />

      {/* Bottom-left soft cyan glow */}
      <div
        className="absolute bottom-[-140px] -left-24 w-[480px] h-[480px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 40% 60%, rgba(56, 189, 248, 0.45) 0%, rgba(7, 86, 184, 0.20) 55%, transparent 78%)',
        }}
      />

      {/* Bottom-right mint-green glow */}
      <div
        className="absolute bottom-[-120px] right-[-100px] w-[500px] h-[500px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 60% 60%, rgba(22, 160, 133, 0.42) 0%, rgba(56, 189, 248, 0.25) 55%, transparent 78%)',
        }}
      />
    </div>
  );
}

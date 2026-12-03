// Strip shown at the top of every sample site so nobody mistakes it for a real business.

export default function SampleBanner({ brand }: { brand: string }) {
  return (
    <div className="bg-[#193B55] px-4 py-2 text-center font-body text-[14px] leading-snug text-[#F7F4EC]">
      Sample website made by Shed30. {brand} is a made-up business.{" "}
      <a href="/examples" className="font-bold text-[#8FD6D2] hover:text-white">
        ← Back to examples
      </a>
    </div>
  );
}

export function MadeByShed30({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      Sample website by{" "}
      <a href="/" className="font-bold underline-offset-2 hover:underline" style={{ color: "inherit" }}>
        Shed30
      </a>
    </span>
  );
}

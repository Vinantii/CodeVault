export function DottedMap() {
  return (
    <div className="absolute inset-0 opacity-30 md:opacity-20 pointer-events-none overflow-hidden">
      <img
        src="/world-map-dotted.png"
        alt="World Map"
        className="absolute top-1/2 left-1/2 md:left-0 w-[200%] md:w-full -translate-x-1/2 md:translate-x-0 -translate-y-1/2 opacity-50 md:opacity-30"
      />
    </div>
  );
}

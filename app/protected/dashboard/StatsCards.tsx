export default function StatsCards({ count }: { count: number }) {
  return (
    <div className="bg-neutral-900 p-6 rounded-xl">
      <h2 className="text-lg text-neutral-400">
        Events Registered
      </h2>

      <p className="text-4xl font-bold mt-2">
        {count}
      </p>
    </div>
  );
}

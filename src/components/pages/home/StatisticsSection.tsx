export function StatisticsSection() {
  const stats = [
    { metric: "Ten Thousand Plus", label: "Wardrobes Transformed" },
    { metric: "Five Hundred Plus", label: "Exclusive Silhouettes" },
    { metric: "Ninety Nine Percent", label: "Satisfaction Rate" },
    { metric: "Twelve", label: "Global Flagship Points" },
  ];

  return (
    <section className="py-16 bg-stone-900 text-white">
      <div className="container mx-auto px-6 grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={index} className="space-y-2">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#F7E7CE]">
              {stat.metric}
            </div>
            <div className="text-sm uppercase tracking-widest text-stone-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
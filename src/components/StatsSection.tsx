const stats = [
  { value: '50K+', label: 'Clientes Satisfechos' },
  { value: '500%', label: 'Más Efectivo' },
  { value: '90 días', label: 'Resultados Garantizados' },
  { value: '4.9★', label: 'Calificación Promedio' }
];

export const StatsSection = () => {
  return (
    <section className="py-20 bg-gradient-premium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-white/80 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
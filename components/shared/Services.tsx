export default function Services() {
  return (
    <section className="py-24 bg-neutral-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-(--gold) mb-16">
          Nuestros Servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Corte Clásico",
              desc: "Estilo tradicional con técnicas modernas.",
              price: "$12.000",
            },
            {
              title: "Barba Premium",
              desc: "Perfilado y cuidado profesional de barba.",
              price: "$8.000",
            },
            {
              title: "Full Service",
              desc: "Corte + barba + lavado + styling.",
              price: "$18.000",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-neutral-800 p-10 text-center shadow-xl border-t-4 border-(--gold) flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-4">{s.title}</h3>
                <p className="text-gray-400 mb-10">{s.desc}</p>
              </div>

              <span className="text-4xl font-bold text-(--gold)">
                {s.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

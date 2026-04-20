const testimonials = [
  {
    text: "Excelente atención y profesionalismo. El mejor corte que me han hecho.",
    author: "Carlos R.",
  },
  {
    text: "Ambiente increíble y muy buenos precios. Totalmente recomendado.",
    author: "Miguel A.",
  },
  {
    text: "La barba quedó perfecta. Se nota la experiencia del barbero.",
    author: "Juan P.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white text-black">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-(--gold)">
          Lo que dicen nuestros clientes
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-neutral-100 p-10 shadow-xl border-t-4 border-(--gold) hover:-translate-y-2 transition-transform duration-300"
            >
              <p className="mb-8 text-gray-700 text-lg leading-relaxed">
                “{t.text}”
              </p>

              <span className="font-semibold text-black">— {t.author}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

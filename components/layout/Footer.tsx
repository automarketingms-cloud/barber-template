export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {/* Marca */}
        <div>
          <h3 className="text-2xl font-bold text-(--gold) mb-4">
            Barbería Premium
          </h3>
          <p className="text-gray-400">
            Estilo, precisión y experiencia en cada corte.
          </p>
        </div>

        {/* Horarios */}
        <div>
          <h4 className="font-semibold mb-4">Horarios</h4>
          <ul className="text-gray-400 space-y-2">
            <li>Lunes a Viernes: 10:00 – 20:00</li>
            <li>Sábado: 10:00 – 18:00</li>
            <li>Domingo: Cerrado</li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="font-semibold mb-4">Contacto</h4>
          <ul className="text-gray-400 space-y-2">
            <li>WhatsApp: +56 9 1234 5678</li>
            <li>Dirección: Tu dirección aquí</li>
            <li>Instagram: @tubarberia</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-12 text-sm">
        © {new Date().getFullYear()} Barbería Premium. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}

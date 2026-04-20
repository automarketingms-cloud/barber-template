import ScrollLink from "@/components/ScrollLink";

export default function Navbar() {
  return (
    <nav className="w-full border-b text-(--gold) p-4 flex justify-between fixed top-0 left-0 z-50">
      <h1 className="font-bold text-xl">Barber Studio</h1>

      <div className="flex gap-6">
        <ScrollLink href="/#inicio">Inicio</ScrollLink>
        <ScrollLink href="/#services">Servicios</ScrollLink>
        <ScrollLink href="/#contact">Contacto</ScrollLink>
      </div>
    </nav>
  );
}

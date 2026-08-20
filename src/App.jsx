import React, { useState } from 'react';

// Componente del Formulario para Agendar
function FormularioCita() {
  const [formData, setFormData] = useState({
    nombre: '',
    servicio: 'Corte Clásico Tradicional ($150 MXN)',
    fecha: '',
    hora: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mensaje = `Hola, me gustaría agendar una cita.%0A- *Nombre:* ${formData.nombre}%0A- *Servicio:* ${formData.servicio}%0A- *Fecha:* ${formData.fecha}%0A- *Hora:* ${formData.hora}`;
    window.open(`https://wa.me/525562029822?text=${mensaje}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-lg mx-auto space-y-4">
      <h3 className="font-serif text-2xl text-azul-marino font-bold mb-2 text-center">Reserva tu Lugar</h3>
      <p className="text-sm text-gray-500 text-center mb-6">Selecciona el día y hora para atenderte sin esperas.</p>
      
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre Completo</label>
        <input
          type="text"
          required
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-dorado-bronce outline-none text-gray-800"
          placeholder="Ej. Luis Hernández"
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Servicio</label>
        <select
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-dorado-bronce outline-none text-gray-800"
          onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
        >
          <option>Corte Clásico Tradicional ($150 MXN)</option>
          <option>Fade / Desvanecido Fino ($180 MXN)</option>
          <option>Servicio Completo (Corte + Barba) ($220 MXN)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha</label>
          <input
            type="date"
            required
            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-dorado-bronce outline-none text-gray-800"
            onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Hora</label>
          <input
            type="time"
            required
            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-dorado-bronce outline-none text-gray-800"
            onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-dorado-bronce text-azul-marino font-bold py-3.5 rounded-xl hover:bg-yellow-500 transition shadow-md mt-4"
      >
        Enviar Solicitud por WhatsApp
      </button>
    </form>
  );
}

// Componente Principal
export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const servicios = [
    {
      nombre: 'Corte Clásico Tradicional',
      precio: '$150 MXN',
      desc: 'Técnica artesanal con tijera y máquina, adaptada a tu estilo. Incluye lavado y peinado.',
      popular: false
    },
    {
      nombre: 'Fade / Desvanecido Fino',
      precio: '$180 MXN',
      desc: 'Degradado de alta definición pulido al detalle. Acabado simétrico y alineación impecable.',
      popular: true
    },
    {
      nombre: 'Servicio Completo (Corte + Barba)',
      precio: '$220 MXN',
      desc: 'Experiencia integral con toalla caliente, aceites esenciales y perfilado a navaja.',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-dorado-bronce selection:text-azul-marino">
      {/* Navegación */}
      <header className="bg-azul-marino/95 backdrop-blur-md border-b border-white/10 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo + Nombre integrados correctamente */}
          <a href="#" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Logo Barbería El Corte Fino" 
              className="h-10 w-auto object-contain"
            />
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-dorado-bronce">
              BARBERÍA EL CORTE FINO
            </span>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#inicio" className="hover:text-dorado-bronce transition">Inicio</a>
            <a href="#servicios" className="hover:text-dorado-bronce transition">Servicios</a>
            <a href="#reservar" className="hover:text-dorado-bronce transition">Reservar</a>
            <a href="#ubicacion" className="hover:text-dorado-bronce transition">Ubicación</a>
            <a
              href="#reservar"
              className="bg-dorado-bronce text-azul-marino px-5 py-2.5 rounded-full font-semibold hover:bg-yellow-500 transition shadow-lg shadow-dorado-bronce/20"
            >
              Agendar Cita
            </a>
          </nav>

          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menú Mobile opcional al presionar el botón de hamburguesa */}
        {menuAbierto && (
          <nav className="md:hidden bg-azul-marino border-t border-white/10 px-6 py-4 flex flex-col space-y-4 text-sm font-medium">
            <a href="#inicio" onClick={() => setMenuAbierto(false)} className="hover:text-dorado-bronce transition">Inicio</a>
            <a href="#servicios" onClick={() => setMenuAbierto(false)} className="hover:text-dorado-bronce transition">Servicios</a>
            <a href="#reservar" onClick={() => setMenuAbierto(false)} className="hover:text-dorado-bronce transition">Reservar</a>
            <a href="#ubicacion" onClick={() => setMenuAbierto(false)} className="hover:text-dorado-bronce transition">Ubicación</a>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative bg-azul-marino text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <img
            src="/logo.png"
            alt="Barbería El Corte Fino"
            className="h-28 w-auto mx-auto mb-2 object-contain"
          />
          <span className="inline-block uppercase tracking-widest text-xs font-semibold text-dorado-bronce bg-dorado-bronce/10 px-4 py-1.5 rounded-full border border-dorado-bronce/20">
            Corte de Precisión & Tradición
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-extrabold text-white leading-tight">
            Oficio Artesanal y <br /><span className="text-dorado-bronce">Trato de Confianza</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
            Atención personalizada sin prisas y con precios claros desde el primer momento.
          </p>
          <div className="pt-4">
            <a
              href="#reservar"
              className="bg-dorado-bronce text-azul-marino font-bold px-8 py-4 rounded-full text-lg hover:bg-yellow-500 transition inline-block shadow-xl shadow-dorado-bronce/20"
            >
              Reservar Cita
            </a>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-azul-marino font-bold mb-3">Servicios & Precios</h2>
          <p className="text-gray-600">Tarifas transparentes sin cobros ocultos.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicios.map((s, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-2xl p-8 flex flex-col justify-between border ${
                s.popular ? 'border-dorado-bronce shadow-2xl scale-105' : 'border-gray-200'
              }`}
            >
              <div>
                <h3 className="font-serif text-2xl text-azul-marino font-bold mb-3">{s.nombre}</h3>
                <p className="text-gray-600 text-sm mb-6">{s.desc}</p>
              </div>
              <div className="pt-6 border-t border-gray-100 flex items-baseline justify-between">
                <span className="text-xs text-gray-500 font-semibold uppercase">Precio Fijo</span>
                <span className="text-3xl font-extrabold text-dorado-bronce">{s.precio}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sección Formulario de Reserva */}
      <section id="reservar" className="py-20 px-6 bg-gris-claro border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <FormularioCita />
        </div>
      </section>

      {/* Ubicación y Mapa */}
      <section id="ubicacion" className="bg-azul-marino text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-white">Ubicación y Horarios</h2>
            <div className="space-y-4 text-gray-300">
              <p>📍 <strong>Dirección:</strong> Calle Principal #123, Colonia Centro</p>
              <p>🕒 <strong>Horario:</strong> Lunes a Sábado de 10:00 AM a 8:00 PM</p>
            </div>
          </div>
          
          {/* Mapa Interactivo */}
          <div className="w-full h-72 rounded-2xl overflow-hidden shadow-lg border border-white/10">
            <iframe
              title="Ubicación Barbería El Corte Fino"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.661647413008!2d-99.1686937!3d19.4270206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTksMjUnMzcuMyJOIDk5wrAxMCcwNy4zIlc!5e0!3m2!1ses!2smx!4v1600000000000!5m2!1ses!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        <p>© 2026 Barbería El Corte Fino. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

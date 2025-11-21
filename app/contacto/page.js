import ContactForm from '../../components/ContactForm'

export const metadata = {
  title: 'Contacto - LATINFOLK',
  description: 'Contáctanos — LATINFOLK Radio'
}

export default function ContactoPage(){
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''
  const whatsappLink = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Hola!')}` : null

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <a href="/" className="text-gray-500 hover:text-black mb-8 inline-flex items-center font-bold text-xs uppercase tracking-widest transition-colors group">← Volver</a>

        <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Contacto</h1>
        <p className="text-gray-600 mt-3 max-w-3xl">¿Tienes sugerencias, dudas o quieres anunciar con nosotros? Escríbenos usando el formulario o contáctanos por WhatsApp.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-black text-gray-900 mb-3">Envíanos un mensaje</h2>
            <ContactForm />
          </div>

          <aside className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-lg font-black text-gray-900 mb-3">Otras formas de contacto</h3>
            <p className="text-gray-600 mb-4">Correo: <a href="mailto:info@latinfolk.radio" className="text-lime-400">info@latinfolk.radio</a></p>

            {whatsappLink ? (
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-block px-4 py-3 bg-lime-600 hover:bg-lime-700 text-white rounded-md font-bold">Abrir WhatsApp</a>
            ) : (
              <p className="text-gray-500">Configura `NEXT_PUBLIC_WHATSAPP_NUMBER` en .env.local para habilitar WhatsApp.</p>
            )}

            <div className="mt-6 text-sm text-gray-500">
              <p>Horario de atención: Lun–Vie 09:00–18:00</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

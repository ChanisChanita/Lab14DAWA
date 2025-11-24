import { personalInfo } from '@/lib/data'

export const metadata = {
  title: 'Contacto',
  description: 'Ponte en contacto conmigo para nuevos proyectos, consultas o colaboraciones.'
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-6 py-12">

      <h1 className="text-center text-4xl font-bold mb-4">Contacto</h1>
      <p className="text-center text-gray-600 max-w-xl mx-auto mb-12">
        ¿Tienes un proyecto en mente? ¿Quieres colaborar? Estoy siempre abierta a nuevas
        oportunidades y conversaciones.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Form */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Envíame un mensaje</h2>

          <form className="space-y-4">
            <div>
              <label className="block mb-1">Nombre*</label>
              <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Tu nombre" />
            </div>

            <div>
              <label className="block mb-1">Email*</label>
              <input type="email" className="w-full border rounded-lg px-3 py-2" placeholder="tu@email.com" />
            </div>

            <div>
              <label className="block mb-1">Asunto*</label>
              <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="¿De qué quieres hablar?" />
            </div>

            <div>
              <label className="block mb-1">Mensaje*</label>
              <textarea className="w-full border rounded-lg px-3 py-2 h-28" placeholder="Cuéntame más sobre tu idea..." />
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Contact info */}
        <div className="bg-blue-50 shadow rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Información de Contacto</h2>

          <p><strong>Email:</strong> {personalInfo.email}</p>
          <p className="mt-2"><strong>Ubicación:</strong> Lima, Perú</p>
          <p className="mt-2"><strong>Teléfono:</strong> +51 999 000 000</p>

          <h3 className="mt-6 font-bold">Conéctate Conmigo</h3>

          <div className="flex gap-4 mt-3">
            <a href={personalInfo.github} target="_blank" className="text-blue-700 underline">GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" className="text-blue-700 underline">LinkedIn</a>
          </div>
        </div>

      </div>
    </div>
  )
}

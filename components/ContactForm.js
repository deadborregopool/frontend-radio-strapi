"use client"
import { useState } from 'react'

export default function ContactForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    setLoading(true)
    setStatus(null)
    try{
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
      const json = await res.json()
      if(res.ok){
        setStatus({ type: 'success', message: 'Mensaje enviado. Gracias!' })
        setName('')
        setEmail('')
        setMessage('')
      } else {
        setStatus({ type: 'error', message: json?.error || 'Error enviando el mensaje' })
      }
    }catch(err){
      setStatus({ type: 'error', message: 'Error de red. Intenta más tarde.' })
    }finally{
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Nombre</label>
        <input required value={name} onChange={e=>setName(e.target.value)} className="w-full px-4 py-2 rounded-md bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lime-300" placeholder="Tu nombre" />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Correo</label>
        <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-4 py-2 rounded-md bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lime-300" placeholder="tu@correo.com" />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Mensaje</label>
        <textarea required value={message} onChange={e=>setMessage(e.target.value)} rows={6} className="w-full px-4 py-2 rounded-md bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lime-300" placeholder="Escribe tu mensaje..."></textarea>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={loading} className="px-6 py-2 bg-lime-600 hover:bg-lime-700 text-white rounded-md font-bold transition">
          {loading ? 'Enviando...' : 'Enviar mensaje'}
        </button>
        <button type="button" onClick={()=>{ setName(''); setEmail(''); setMessage(''); setStatus(null); }} className="px-4 py-2 bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200 rounded-md shadow-sm font-semibold">Limpiar</button>
      </div>

      {status && (
        <div className={`mt-2 p-3 rounded-md ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {status.message}
        </div>
      )}
    </form>
  )
}

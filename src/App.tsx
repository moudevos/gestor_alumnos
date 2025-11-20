import './index.css'
import { User } from 'lucide-react'

function App() {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <div className="animate-fade-in p-6 rounded-xl bg-slate-800 shadow-lg">
        <User className="w-10 h-10 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-center">Sistema Académico</h1>
        <p className="text-slate-300 mt-2 text-center">React + Vite + TS + Tailwind</p>
      </div>
    </div>
  )
}

export default App

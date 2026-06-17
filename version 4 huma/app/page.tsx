import Link from 'next/link';
import { ArrowRight, Sparkles, Check, X, Zap, Crown, Infinity } from 'lucide-react';

const BASIC_KEYS = [
  'BASIC-A1B2C3D4E5F6','BASIC-G7H8I9J0K1L2','BASIC-M3N4O5P6Q7R8',
  'BASIC-S9T0U1V2W3X4','BASIC-Y5Z6A7B8C9D0','BASIC-E1F2G3H4I5J6',
  'BASIC-K7L8M9N0O1P2','BASIC-Q3R4S5T6U7V8','BASIC-W9X0Y1Z2A3B4','BASIC-C5D6E7F8G9H0',
];
const PRO_KEYS = [
  'PRO-A1B2C3D4E5F6G7','PRO-H8I9J0K1L2M3N4','PRO-O5P6Q7R8S9T0U1',
  'PRO-V2W3X4Y5Z6A7B8','PRO-C9D0E1F2G3H4I5','PRO-J6K7L8M9N0O1P2',
  'PRO-Q3R4S5T6U7V8W9','PRO-X0Y1Z2A3B4C5D6','PRO-E7F8G9H0I1J2K3','PRO-L4M5N6O7P8Q9R0',
];
const UNL_KEYS = [
  'UNL-A1B2C3D4E5F6G7','UNL-H8I9J0K1L2M3N4','UNL-O5P6Q7R8S9T0U1',
  'UNL-V2W3X4Y5Z6A7B8','UNL-C9D0E1F2G3H4I5','UNL-J6K7L8M9N0O1P2',
  'UNL-Q3R4S5T6U7V8W9','UNL-X0Y1Z2A3B4C5D6','UNL-E7F8G9H0I1J2K3','UNL-L4M5N6O7P8Q9R0',
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-lg border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">AI HUMANIZER PRO</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#precios" className="text-gray-400 hover:text-white transition text-sm">Precios</a>
            <Link
              href="/login"
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Ingresar
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-purple-700/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            Powered by Claude AI
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent leading-tight">
            Humaniza tu texto con IA
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Transforma textos generados por IA en escritura académica natural. Ideal para tesis, ensayos y trabajos universitarios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-lg hover:opacity-90 transition"
            >
              Comenzar ahora
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#precios"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800 rounded-xl font-semibold text-lg hover:bg-gray-700 transition"
            >
              Ver planes
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-6 border-t border-gray-900">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: '⚡', title: 'Ultra rápido', desc: 'Resultados en segundos con Claude Haiku' },
            { icon: '🎓', title: 'Tono académico', desc: 'Transformaciones precisas para escritura universitaria' },
            { icon: '🔍', title: 'Diferencias resaltadas', desc: 'Ve exactamente qué palabras cambiaron' },
          ].map((f) => (
            <div key={f.title} className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PRICING */}
      <div id="precios" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Planes y Precios
            </h2>
            <p className="text-gray-400 text-lg">Compra tu clave y comienza a humanizar al instante. Sin suscripciones.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* BASIC */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-3xl p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Basic</h3>
                  <p className="text-blue-400 text-sm font-semibold">15,000 palabras</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold">$15</span>
                <span className="text-gray-400 ml-2">/ key</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  '15,000 palabras en total',
                  'Hasta 2,000 palabras por análisis',
                  'Acceso ilimitado al humanizador',
                  'Sin fecha de vencimiento',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                <li className="flex items-start gap-2 text-sm text-gray-500">
                  <X className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                  Prioridad en procesamiento
                </li>
              </ul>

              <div className="bg-gray-800/60 rounded-xl p-4 mb-6">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">Keys disponibles</p>
                <div className="space-y-1">
                  {BASIC_KEYS.slice(0, 3).map((k) => (
                    <code key={k} className="block text-xs text-blue-300 font-mono bg-black/40 rounded px-2 py-1">{k}</code>
                  ))}
                  <p className="text-xs text-gray-600 mt-1">+{BASIC_KEYS.length - 3} más disponibles</p>
                </div>
              </div>

              <a
                href="https://wa.me/?text=Quiero%20comprar%20un%20plan%20Basic%20de%20AI%20Humanizer%20Pro"
                target="_blank"
                className="w-full py-3 text-center bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Comprar Basic — $15
              </a>
            </div>

            {/* PRO — destacado */}
            <div className="bg-gradient-to-b from-purple-900/60 to-pink-900/40 border-2 border-purple-500 rounded-3xl p-8 flex flex-col relative scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xs font-bold uppercase tracking-wider">
                Más popular
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Pro</h3>
                  <p className="text-purple-400 text-sm font-semibold">50,000 palabras</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold">$25</span>
                <span className="text-gray-400 ml-2">/ key</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  '50,000 palabras en total',
                  'Hasta 2,000 palabras por análisis',
                  'Acceso ilimitado al humanizador',
                  'Sin fecha de vencimiento',
                  'Procesamiento prioritario',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-200">
                    <Check className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="bg-black/30 rounded-xl p-4 mb-6">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">Keys disponibles</p>
                <div className="space-y-1">
                  {PRO_KEYS.slice(0, 3).map((k) => (
                    <code key={k} className="block text-xs text-purple-300 font-mono bg-black/40 rounded px-2 py-1">{k}</code>
                  ))}
                  <p className="text-xs text-gray-600 mt-1">+{PRO_KEYS.length - 3} más disponibles</p>
                </div>
              </div>

              <a
                href="https://wa.me/?text=Quiero%20comprar%20un%20plan%20Pro%20de%20AI%20Humanizer%20Pro"
                target="_blank"
                className="w-full py-3 text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Comprar Pro — $25
              </a>
            </div>

            {/* UNLIMITED */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-3xl p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <Infinity className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Unlimited</h3>
                  <p className="text-yellow-400 text-sm font-semibold">Sin límite</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold">$40</span>
                <span className="text-gray-400 ml-2">/ key</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {[
                  'Palabras ilimitadas',
                  'Hasta 2,000 palabras por análisis',
                  'Acceso ilimitado al humanizador',
                  'Sin fecha de vencimiento',
                  'Máxima prioridad',
                  'Soporte directo por WhatsApp',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="bg-gray-800/60 rounded-xl p-4 mb-6">
                <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wider">Keys disponibles</p>
                <div className="space-y-1">
                  {UNL_KEYS.slice(0, 3).map((k) => (
                    <code key={k} className="block text-xs text-yellow-300 font-mono bg-black/40 rounded px-2 py-1">{k}</code>
                  ))}
                  <p className="text-xs text-gray-600 mt-1">+{UNL_KEYS.length - 3} más disponibles</p>
                </div>
              </div>

              <a
                href="https://wa.me/?text=Quiero%20comprar%20un%20plan%20Unlimited%20de%20AI%20Humanizer%20Pro"
                target="_blank"
                className="w-full py-3 text-center bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Comprar Unlimited — $40
              </a>
            </div>
          </div>

          {/* Nota de compra */}
          <div className="mt-12 text-center bg-gray-900/40 border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm">
              💡 Al comprar recibes tu <span className="text-white font-semibold">clave de acceso única</span> por WhatsApp o correo. Ingrésala en la app y listo — sin registro, sin contraseñas.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-8 px-6 text-center text-gray-600 text-sm">
        <p>© 2025 AI Humanizer Pro · Potenciado por Claude de Anthropic</p>
      </footer>
    </div>
  );
}

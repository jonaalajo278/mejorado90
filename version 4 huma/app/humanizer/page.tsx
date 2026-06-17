'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles, Copy, RotateCcw, Loader2,
  LogOut, AlertCircle, Check, Zap, Crown, Infinity,
} from 'lucide-react';
import { diffWords } from '@/lib/diff';

const PLAN_COLORS = {
  basic: 'from-blue-500 to-cyan-500',
  pro: 'from-purple-600 to-pink-600',
  unlimited: 'from-yellow-500 to-orange-500',
};

const PLAN_ICONS = {
  basic: Zap,
  pro: Crown,
  unlimited: Infinity,
};

const DETECTORS = [
  { name: 'Turnitin', emoji: '📘' },
  { name: 'GPTZero', emoji: '🔵' },
  { name: 'Copyleak', emoji: '©️' },
  { name: 'ZeroGPT', emoji: '🟣' },
  { name: 'QuillBot', emoji: '🟢' },
  { name: 'Writer', emoji: '⚫' },
  { name: 'Sapling', emoji: '🔻' },
  { name: 'Originality', emoji: '🧠' },
];

export default function HumanizerPage() {
  const router = useRouter();
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);
  const [wordsUsed, setWordsUsed] = useState(0);
  const [wordLimit, setWordLimit] = useState(0);
  const [requestLimit, setRequestLimit] = useState(2000);
  const [planLabel, setPlanLabel] = useState('');

  useEffect(() => {
    fetch('/api/humanize')
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setPlan(d.plan);
          setWordsUsed(d.wordsUsed);
          setWordLimit(d.wordLimit);
          setRequestLimit(d.requestLimit || 2000);
          setPlanLabel(d.label);
        }
      });
  }, []);

  const handleInputChange = (text: string) => {
    setInputText(text);
    const words = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
    setWordCount(words);
    setError('');
  };

  const handleHumanize = async () => {
    if (!inputText.trim()) return;
    if (wordCount > requestLimit) {
      setError(`Máximo ${requestLimit.toLocaleString()} palabras por análisis con tu plan. Tienes ${wordCount.toLocaleString()}.`);
      return;
    }

    setError('');
    setIsProcessing(true);
    setOutputText('');

    try {
      const response = await fetch('/api/humanize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      if (data.success) {
        setOutputText(data.data.humanizedText);
        setWordsUsed(data.data.wordsUsed);
        setWordLimit(data.data.wordLimit);
        setRequestLimit(data.data.requestLimit || requestLimit);
        setPlan(data.data.plan);
      } else {
        setError(data.error || 'Error al humanizar el texto');
      }
    } catch (err) {
      setError('Ocurrió un error al humanizar el texto');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      handleInputChange(text);
    } catch {}
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleReset = () => {
    setInputText('');
    setOutputText('');
    setWordCount(0);
    setError('');
  };

  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    router.push('/login');
    router.refresh();
  };

  const diffTokens = outputText ? diffWords(inputText, outputText) : [];

  const usagePercent = wordLimit > 0 ? Math.min((wordsUsed / wordLimit) * 100, 100) : 0;
  const wordsRemaining = wordLimit > 0 ? Math.max(wordLimit - wordsUsed, 0) : Infinity;
  const isOverLimit = wordCount > requestLimit;
  const isPlanExhausted = wordLimit > 0 && wordsUsed >= wordLimit;

  const PlanIcon = plan ? PLAN_ICONS[plan as keyof typeof PLAN_ICONS] || Zap : Zap;
  const planGradient = plan ? PLAN_COLORS[plan as keyof typeof PLAN_COLORS] : 'from-gray-600 to-gray-500';

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-lg border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">AI HUMANIZER PRO</span>
          </Link>

          <div className="flex items-center gap-4">
            {plan && (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${planGradient} text-white text-sm font-semibold`}>
                <PlanIcon className="w-3.5 h-3.5" />
                <span>{planLabel}</span>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-24 px-6 pb-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Humanizador de Texto
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Pega tu texto, presiona "Humanizar" y mira los cambios resaltados en el resultado.
            </p>
          </div>

          {/* Plan usage bar */}
          {plan && (
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <PlanIcon style={{ color: plan === 'basic' ? '#06b6d4' : plan === 'pro' ? '#a855f7' : '#f59e0b', width: '1rem', height: '1rem' }} />
                  <span className="font-semibold text-sm">Plan {planLabel}</span>
                </div>
                <span className="text-sm text-gray-400">
                  {plan === 'unlimited'
                    ? `${wordsUsed.toLocaleString()} palabras usadas · Sin límite`
                    : `${wordsUsed.toLocaleString()} / ${wordLimit.toLocaleString()} palabras`}
                </span>
              </div>

              {plan !== 'unlimited' && (
                <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-2.5 rounded-full bg-gradient-to-r ${
                      usagePercent >= 90 ? 'from-red-500 to-rose-600' :
                      usagePercent >= 70 ? 'from-yellow-500 to-orange-500' :
                      planGradient
                    } transition-all duration-500`}
                    style={{ width: `${usagePercent}%` }}
                  />
                </div>
              )}

              {plan !== 'unlimited' && wordsRemaining !== Infinity && (
                <p className="text-xs text-gray-500 mt-2">
                  {isPlanExhausted
                    ? '⚠️ Límite alcanzado. Adquiere un nuevo plan para continuar.'
                    : `${wordsRemaining.toLocaleString()} palabras restantes en tu plan`}
                </p>
              )}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-600/20 border border-red-600 rounded-xl p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-400">{error}</p>
            </div>
          )}

          {/* Editor — fondo blanco */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">

            {/* Input */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between bg-white">
                <span className="font-semibold text-gray-800">Texto original</span>
                <span className={`text-sm font-mono ${isOverLimit ? 'text-red-500' : 'text-gray-400'}`}>
                  {wordCount.toLocaleString()}/{requestLimit.toLocaleString()} palabras
                </span>
              </div>

              {/* Mini barra de progreso */}
              <div className="h-1 w-full bg-gray-100">
                <div
                  className={`h-1 transition-all duration-300 ${
                    isOverLimit ? 'bg-red-500' :
                    wordCount / requestLimit > 0.8 ? 'bg-yellow-400' :
                    'bg-purple-500'
                  }`}
                  style={{ width: `${Math.min((wordCount / requestLimit) * 100, 100)}%` }}
                />
              </div>

              <div className="p-5 bg-white">
                <textarea
                  value={inputText}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Pega aquí el texto que quieres humanizar..."
                  className="w-full h-72 bg-transparent resize-none outline-none text-gray-800 placeholder-gray-300 text-[15px] leading-relaxed"
                />
                {isOverLimit && (
                  <p className="text-red-500 text-xs mb-2">
                    ⚠️ Máximo {requestLimit.toLocaleString()} palabras por análisis
                  </p>
                )}
                <div className="flex gap-3 mt-2">
                  <button
                    onClick={handlePaste}
                    className="flex items-center gap-2 px-5 py-2.5 bg-purple-50 border border-purple-200 text-purple-700 rounded-lg hover:bg-purple-100 transition text-sm font-medium"
                  >
                    <Copy className="w-4 h-4" />
                    Pegar texto
                  </button>
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-800">Texto humanizado</span>
                  {outputText && (
                    <span className="text-xs px-2 py-1 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-200">
                      resaltado = cambios
                    </span>
                  )}
                </div>
                {outputText && (
                  <button
                    onClick={handleCopy}
                    className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-2 font-medium"
                  >
                    {copied ? <><Check className="w-4 h-4" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar</>}
                  </button>
                )}
              </div>
              <div className="h-1 w-full bg-gray-100" />
              <div className="p-5 bg-white">
                {!outputText && !isProcessing && (
                  <div className="h-72 flex items-center justify-center text-gray-300 text-center px-4 text-[15px]">
                    El resultado humanizado aparecerá aquí
                  </div>
                )}
                {isProcessing && (
                  <div className="h-72 flex items-center justify-center">
                    <div className="text-center">
                      <Loader2 className="w-12 h-12 animate-spin text-purple-500 mx-auto mb-4" />
                      <p className="text-gray-400">Humanizando...</p>
                    </div>
                  </div>
                )}
                {outputText && !isProcessing && (
                  <div className="h-72 overflow-auto text-gray-800 whitespace-pre-wrap leading-relaxed text-[15px]">
                    {diffTokens.map((token, idx) =>
                      token.changed ? (
                        <span key={idx} className="bg-cyan-100 text-cyan-700 rounded px-0.5">
                          {token.text}
                        </span>
                      ) : (
                        <span key={idx}>{token.text}</span>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </button>
            <button
              onClick={handleHumanize}
              disabled={!inputText.trim() || isProcessing || wordCount === 0 || isOverLimit || isPlanExhausted}
              className="flex items-center gap-2 px-12 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <><Loader2 className="w-5 h-5 animate-spin" /><span>Procesando...</span></>
              ) : (
                <><Sparkles className="w-5 h-5" /><span>Humanizar</span></>
              )}
            </button>
          </div>

          {isPlanExhausted && (
            <div className="mb-10 text-center">
              <p className="text-yellow-400 mb-3">Tu plan se ha agotado. Adquiere más palabras:</p>
              <a
                href="/#precios"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg font-semibold hover:opacity-90 transition"
              >
                <Crown className="w-5 h-5" />
                Ver Planes
              </a>
            </div>
          )}

          {/* AI Detectors section */}
          <div className="border-t border-gray-800 pt-10">
            <p className="text-center text-gray-400 text-sm mb-6 font-medium tracking-wide uppercase">
              AI Humanizer puede evadir estos detectores de IA
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {DETECTORS.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center gap-2 px-4 py-2.5 bg-gray-900/60 border border-gray-800 rounded-xl text-sm text-gray-300 hover:border-purple-500/40 transition"
                >
                  <span className="text-lg">{d.emoji}</span>
                  <span className="font-medium">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { WhatsAppIcon } from './Brand'
import { whatsappLink } from '../config/siteConfig'

const questions = [
  { q: 'My sister ___ in a bank.', options: ['work', 'works', 'working', 'is work'], answer: 1 },
  { q: 'Yesterday we ___ to the cinema.', options: ['go', 'goed', 'went', 'have gone'], answer: 2 },
  { q: 'I ___ here for three years.', options: ['live', 'am living', 'lived', 'have lived'], answer: 3 },
  { q: 'If it rains tomorrow, we ___ at home.', options: ['stay', 'will stay', 'would stay', 'stayed'], answer: 1 },
  { q: 'She suggested ___ the meeting to Friday.', options: ['to move', 'moving', 'move', 'moved'], answer: 1 },
]

function getLevel(score) {
  if (score <= 2) return { name: 'Inicial', text: 'Estás en el punto ideal para construir bases sólidas y ganar confianza desde cero.' }
  if (score <= 4) return { name: 'Intermedio', text: 'Ya tenés una buena base. Con práctica conversacional vas a dar un salto grande.' }
  return { name: 'Avanzado', text: 'Tenés un gran nivel. Podemos enfocarnos en fluidez, precisión y vocabulario específico.' }
}

export default function LevelTest() {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const done = step >= questions.length
  const progress = Math.round((Math.min(step, questions.length) / questions.length) * 100)

  const next = () => {
    if (selected === null) return
    if (selected === questions[step].answer) setScore((s) => s + 1)
    setSelected(null)
    setStep((s) => s + 1)
  }
  const reset = () => { setStep(0); setScore(0); setSelected(null) }

  const level = getLevel(score)

  return (
    <section id="test" aria-labelledby="test-titulo" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 id="test-titulo" className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">Test de nivel rápido</h2>
          <p className="mt-3 text-lg text-slate-700">5 preguntas, menos de 2 minutos. Un resultado orientativo para empezar.</p>
        </div>

        <div className="mt-8 rounded-3xl bg-snow p-6 ring-1 ring-slate-200 sm:p-8">
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>{done ? 'Completado' : `Pregunta ${step + 1} de ${questions.length}`}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del test">
            <div className="h-full rounded-full bg-royal transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>

          {!done ? (
            <fieldset className="mt-6">
              <legend className="font-display text-xl font-bold text-navy-950">{questions[step].q}</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {questions[step].options.map((opt, i) => (
                  <label key={opt}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 bg-white px-4 py-3 font-medium transition ${
                      selected === i ? 'border-royal bg-royal-soft text-navy-950' : 'border-slate-200 text-slate-800 hover:border-royal/50'}`}>
                    <input type="radio" name={`q${step}`} checked={selected === i} onChange={() => setSelected(i)} className="h-4 w-4 accent-royal" />
                    {opt}
                  </label>
                ))}
              </div>
              <button type="button" onClick={next} disabled={selected === null}
                className="mt-6 rounded-full bg-royal px-7 py-3 font-semibold text-white transition hover:bg-navy-900 disabled:cursor-not-allowed disabled:bg-slate-400">
                {step === questions.length - 1 ? 'Ver resultado' : 'Siguiente'}
              </button>
            </fieldset>
          ) : (
            <div className="mt-6 text-center" aria-live="polite">
              <p className="text-sm font-medium text-slate-700">Tu nivel orientativo es</p>
              <p className="mt-1 font-display text-4xl font-extrabold text-royal">{level.name}</p>
              <p className="mt-1 text-sm text-slate-600">{score} de {questions.length} respuestas correctas</p>
              <p className="mx-auto mt-4 max-w-md text-slate-700">{level.text} Es un resultado orientativo: en la entrevista afinamos tu nivel real.</p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={whatsappLink(`Hola! Hice el test de nivel de English O'Clock y mi resultado fue: ${level.name} (${score}/${questions.length}). Quiero coordinar horarios.`)}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 font-semibold text-white transition hover:bg-crimson-dark">
                  <WhatsAppIcon size={20} /> Enviar resultado por WhatsApp
                </a>
                <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-royal hover:bg-white">
                  <RotateCcw size={16} aria-hidden="true" /> Repetir test
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

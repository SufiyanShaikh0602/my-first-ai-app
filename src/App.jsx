import { useState } from 'react'

export default function App() {
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')

  const handleClick = () => {
    setMessage('Hello from my first deployed app!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center px-4">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 w-full max-w-lg text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-400/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-indigo-300 text-sm font-medium tracking-wide">
            Powered by Claude
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight mb-4">
          My First{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            AI App
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-lg mb-12">
          Built using Claude and deployed on Vercel
        </p>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type something..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition mb-4"
          />

          <button
            onClick={handleClick}
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-150 cursor-pointer"
          >
            Say Hello
          </button>

          {/* Response message */}
          {message && (
            <div className="mt-6 p-4 bg-indigo-500/10 border border-indigo-400/20 rounded-xl">
              <p className="text-indigo-200 font-medium">{message}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-8 text-slate-600 text-sm">
          React · Vite · Tailwind CSS
        </p>
      </div>
    </div>
  )
}

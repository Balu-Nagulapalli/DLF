import { matches } from '../../data/mockData';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export function BigScreenMode() {
  const liveMatch = matches.find((m) => m.status === 'live');

  if (!liveMatch) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--vb-dark-green)] to-[var(--vb-gradient-end)] flex items-center justify-center text-white">
        <div className="text-center">
          <div className="text-8xl mb-8">🏐</div>
          <h1 className="text-6xl mb-4">No Live Match</h1>
          <p className="text-2xl text-white/70">Check back soon!</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-8 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--vb-dark-green)] to-[var(--vb-gradient-end)] text-white p-8 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border-4 border-white" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full border-4 border-white" />
      </div>

      {/* Back Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-black/20 hover:bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Exit</span>
      </Link>

      {/* Live Indicator */}
      <div className="absolute top-6 right-6 z-10 flex items-center gap-3 bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full">
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-4 h-4 bg-[var(--vb-red)] rounded-full shadow-lg"
        />
        <span className="text-2xl uppercase tracking-wider">Live</span>
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center max-w-7xl mx-auto">
        {/* Tournament Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-3">ASR Volleyball Tournament</h1>
          <p className="text-2xl text-[var(--vb-yellow)]">Gollavilli</p>
        </div>

        {/* Match Info */}
        <div className="w-full max-w-6xl">
          {/* Category & Set Badge */}
          <div className="text-center mb-8">
            <span className="bg-[var(--vb-yellow)] text-[var(--vb-dark-green)] px-8 py-3 rounded-full text-2xl uppercase tracking-wider inline-block shadow-2xl">
              {liveMatch.category} • Set {liveMatch.setsA + liveMatch.setsB + 1}
            </span>
          </div>

          {/* Teams and Scores */}
          <div className="space-y-12">
            {/* Team A */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-3xl p-12 shadow-2xl"
            >
              <div className="flex-1">
                <h2 className="text-5xl tracking-tight">{liveMatch.teamA}</h2>
              </div>
              <motion.div
                key={liveMatch.scoreA}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-[10rem] leading-none ml-8 min-w-[280px] text-right"
                style={{ 
                  textShadow: '0 8px 16px rgba(0,0,0,0.3)',
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                {liveMatch.scoreA}
              </motion.div>
            </motion.div>

            {/* VS Divider with Set Score */}
            <div className="relative">
              <div className="flex items-center gap-6">
                <div className="flex-1 h-1 bg-white/30 rounded-full" />
                <div className="text-center">
                  <div className="text-[var(--vb-yellow)] text-4xl mb-2 uppercase tracking-wider">vs</div>
                  <div className="bg-white/20 backdrop-blur-md rounded-2xl px-8 py-4">
                    <p className="text-white/70 text-xl mb-1">Sets</p>
                    <p className="text-5xl">
                      {liveMatch.setsA} - {liveMatch.setsB}
                    </p>
                  </div>
                </div>
                <div className="flex-1 h-1 bg-white/30 rounded-full" />
              </div>
            </div>

            {/* Team B */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-3xl p-12 shadow-2xl"
            >
              <div className="flex-1">
                <h2 className="text-5xl tracking-tight">{liveMatch.teamB}</h2>
              </div>
              <motion.div
                key={liveMatch.scoreB}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-[10rem] leading-none ml-8 min-w-[280px] text-right"
                style={{ 
                  textShadow: '0 8px 16px rgba(0,0,0,0.3)',
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                {liveMatch.scoreB}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-xl text-white/60">Powered by ASR Volleyball Association</p>
        </div>
      </div>
    </div>
  );
}

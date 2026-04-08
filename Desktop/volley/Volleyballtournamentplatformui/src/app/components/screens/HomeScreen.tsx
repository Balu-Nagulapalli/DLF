import { matches } from '../../data/mockData';
import { Clock, Users, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export function HomeScreen() {
  const liveMatch = matches.find((m) => m.status === 'live');
  const nextMatch = matches.find((m) => m.status === 'upcoming');
  const recentCompleted = matches.filter((m) => m.status === 'completed').slice(0, 2);

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Live Match Card */}
      {liveMatch && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, var(--vb-dark-green) 0%, var(--vb-gradient-end) 100%)',
          }}
        >
          {/* Live Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2.5 h-2.5 bg-[var(--vb-red)] rounded-full shadow-lg"
            />
            <span className="text-white text-sm uppercase tracking-wider">Live</span>
          </div>

          <div className="px-6 py-8">
            {/* Category Badge */}
            <div className="text-center mb-4">
              <span className="bg-[var(--vb-yellow)] text-[var(--vb-dark-green)] px-4 py-1 rounded-full text-xs uppercase tracking-wider">
                {liveMatch.category} • Set {liveMatch.setsA + liveMatch.setsB + 1}
              </span>
            </div>

            {/* Teams and Scores */}
            <div className="space-y-6">
              {/* Team A */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-white text-2xl tracking-tight">{liveMatch.teamA}</h2>
                </div>
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-6xl text-white ml-4 min-w-[80px] text-right"
                  style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
                >
                  {liveMatch.scoreA}
                </motion.div>
              </div>

              {/* VS Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-white/30" />
                <span className="text-[var(--vb-yellow)] text-sm uppercase tracking-wider">vs</span>
                <div className="flex-1 h-px bg-white/30" />
              </div>

              {/* Team B */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-white text-2xl tracking-tight">{liveMatch.teamB}</h2>
                </div>
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-6xl text-white ml-4 min-w-[80px] text-right"
                  style={{ textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}
                >
                  {liveMatch.scoreB}
                </motion.div>
              </div>
            </div>

            {/* Set Score */}
            <div className="mt-8 text-center bg-white/10 backdrop-blur-sm rounded-xl py-3">
              <p className="text-white/70 text-sm mb-1">Sets</p>
              <p className="text-white text-2xl">
                {liveMatch.setsA} - {liveMatch.setsB}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Next Match */}
      {nextMatch && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-[var(--vb-orange)]" />
            <h3 className="text-[var(--vb-dark-green)]">Next Match</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-900">{nextMatch.teamA}</p>
              </div>
              <span className="text-[var(--vb-orange)] mx-4">vs</span>
              <div className="flex-1 text-right">
                <p className="text-gray-900">{nextMatch.teamB}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2 border-t border-gray-100">
              <span className="bg-[var(--vb-yellow)]/20 text-[var(--vb-dark-green)] px-3 py-1 rounded-full text-sm">
                {nextMatch.time}
              </span>
              <span className="bg-[var(--vb-dark-green)]/10 text-[var(--vb-dark-green)] px-3 py-1 rounded-full text-sm uppercase">
                {nextMatch.category}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Recent Results */}
      {recentCompleted.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-gray-700 mb-3 px-1">Recent Results</h3>
          <div className="space-y-3">
            {recentCompleted.map((match) => (
              <div key={match.id} className="bg-white rounded-xl shadow p-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex-1">
                    <p className="text-gray-900">{match.teamA}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{match.time}</p>
                  </div>
                  <div className="mx-4 text-center">
                    <p className="text-[var(--vb-dark-green)]">
                      {match.scoreA} - {match.scoreB}
                    </p>
                    <p className="text-gray-400 text-xs">
                      ({match.setsA}-{match.setsB})
                    </p>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-gray-900">{match.teamB}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <a
          href="/schedule"
          className="bg-gradient-to-br from-[var(--vb-dark-green)] to-[var(--vb-gradient-end)] text-white rounded-xl p-4 text-center shadow-lg"
        >
          <Calendar className="w-6 h-6 mx-auto mb-2" />
          <p className="text-sm">Full Schedule</p>
        </a>
        <a
          href="/bigscreen"
          className="bg-gradient-to-br from-[var(--vb-orange)] to-[#ff5722] text-white rounded-xl p-4 text-center shadow-lg"
        >
          <Users className="w-6 h-6 mx-auto mb-2" />
          <p className="text-sm">Big Screen</p>
        </a>
      </div>
    </div>
  );
}
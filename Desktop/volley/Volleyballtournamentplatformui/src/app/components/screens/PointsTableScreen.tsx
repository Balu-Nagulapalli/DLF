import { teams } from '../../data/mockData';
import { Trophy, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export function PointsTableScreen() {
  // Sort teams by points (descending), then by wins
  const sortedTeams = [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.wins - a.wins;
  });

  return (
    <div className="px-4 py-6 space-y-6">
      <div>
        <h2 className="text-2xl text-[var(--vb-dark-green)] mb-1">Points Table</h2>
        <p className="text-gray-600 text-sm">Tournament Standings</p>
      </div>

      {/* Top 3 Highlight */}
      <div className="grid grid-cols-3 gap-3">
        {sortedTeams.slice(0, 3).map((team, index) => {
          const colors = [
            'from-yellow-400 to-yellow-500',
            'from-gray-300 to-gray-400',
            'from-orange-300 to-orange-400',
          ];
          const icons = ['🥇', '🥈', '🥉'];

          return (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${colors[index]} rounded-xl p-4 text-center shadow-lg`}
            >
              <div className="text-3xl mb-2">{icons[index]}</div>
              <p className="text-xs text-gray-800 mb-1">#{index + 1}</p>
              <p className="text-sm text-gray-900 line-clamp-2 min-h-[2.5rem]">
                {team.name}
              </p>
              <p className="text-xl mt-2 text-gray-900">{team.points} pts</p>
            </motion.div>
          );
        })}
      </div>

      {/* Full Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-gradient-to-r from-[var(--vb-dark-green)] to-[var(--vb-gradient-end)] text-white px-4 py-3">
          <div className="grid grid-cols-[auto_1fr_repeat(4,auto)] gap-3 items-center text-xs uppercase tracking-wider">
            <div className="w-8 text-center">#</div>
            <div>Team</div>
            <div className="w-10 text-center">P</div>
            <div className="w-10 text-center">W</div>
            <div className="w-10 text-center">L</div>
            <div className="w-12 text-center">Pts</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-100">
          {sortedTeams.map((team, index) => {
            const isTopThree = index < 3;
            
            return (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`grid grid-cols-[auto_1fr_repeat(4,auto)] gap-3 items-center px-4 py-4 hover:bg-gray-50 transition-colors ${
                  isTopThree ? 'bg-[var(--vb-yellow)]/10' : ''
                }`}
              >
                <div className="w-8 text-center">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs mx-auto ${
                      isTopThree
                        ? 'bg-[var(--vb-dark-green)] text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-900">{team.name}</span>
                  {index === 0 && <Trophy className="w-4 h-4 text-[var(--vb-yellow)]" />}
                  {isTopThree && index > 0 && <TrendingUp className="w-4 h-4 text-[var(--vb-orange)]" />}
                </div>
                <div className="w-10 text-center text-gray-600 text-sm">{team.played}</div>
                <div className="w-10 text-center text-green-600 text-sm">{team.wins}</div>
                <div className="w-10 text-center text-red-600 text-sm">{team.losses}</div>
                <div className="w-12 text-center">
                  <span className="inline-block bg-[var(--vb-dark-green)] text-white px-2 py-1 rounded-md text-sm">
                    {team.points}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-sm text-gray-600 mb-2">Legend:</p>
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>P - Played</div>
          <div>W - Wins</div>
          <div>L - Losses</div>
          <div>Pts - Points</div>
        </div>
      </div>
    </div>
  );
}

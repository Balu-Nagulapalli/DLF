import { matches } from '../../data/mockData';
import { Clock, Circle } from 'lucide-react';
import { motion } from 'motion/react';

export function ScheduleScreen() {
  const upcomingMatches = matches.filter((m) => m.status === 'upcoming');
  const liveMatches = matches.filter((m) => m.status === 'live');
  const completedMatches = matches.filter((m) => m.status === 'completed');

  const StatusBadge = ({ status }: { status: string }) => {
    const styles = {
      upcoming: 'bg-green-100 text-green-700 border-green-200',
      live: 'bg-red-100 text-red-700 border-red-200',
      completed: 'bg-gray-100 text-gray-700 border-gray-200',
    };

    const icons = {
      upcoming: '🟢',
      live: '🔴',
      completed: '⚪',
    };

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs uppercase tracking-wider border ${
          styles[status as keyof typeof styles]
        }`}
      >
        <span>{icons[status as keyof typeof icons]}</span>
        {status}
      </span>
    );
  };

  const MatchCard = ({ match, index }: { match: any; index: number }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 text-[var(--vb-orange)]">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{match.time}</span>
        </div>
        <StatusBadge status={match.status} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-gray-900 text-lg">{match.teamA}</p>
          </div>
          {match.status !== 'upcoming' ? (
            <div className="text-center px-3">
              <p className="text-[var(--vb-dark-green)] text-xl">
                {match.scoreA} - {match.scoreB}
              </p>
              <p className="text-gray-400 text-xs">
                ({match.setsA}-{match.setsB})
              </p>
            </div>
          ) : (
            <span className="text-gray-400">vs</span>
          )}
          <div className="flex-1 text-right">
            <p className="text-gray-900 text-lg">{match.teamB}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="bg-[var(--vb-dark-green)]/10 text-[var(--vb-dark-green)] px-3 py-1 rounded-full text-xs uppercase">
            {match.category}
          </span>
          {match.status === 'live' && (
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[var(--vb-red)] text-xs uppercase tracking-wider flex items-center gap-1"
            >
              <Circle className="w-2 h-2 fill-current" />
              Live Now
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="px-4 py-6 space-y-6">
      <div>
        <h2 className="text-2xl text-[var(--vb-dark-green)] mb-1">Match Schedule</h2>
        <p className="text-gray-600 text-sm">Day & Night Tournament</p>
      </div>

      {/* Live Matches */}
      {liveMatches.length > 0 && (
        <div>
          <h3 className="text-[var(--vb-red)] mb-3 flex items-center gap-2">
            <Circle className="w-3 h-3 fill-current" />
            Live Now
          </h3>
          <div className="space-y-3">
            {liveMatches.map((match, index) => (
              <MatchCard key={match.id} match={match} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Matches */}
      {upcomingMatches.length > 0 && (
        <div>
          <h3 className="text-[var(--vb-dark-green)] mb-3">Upcoming</h3>
          <div className="space-y-3">
            {upcomingMatches.map((match, index) => (
              <MatchCard key={match.id} match={match} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Matches */}
      {completedMatches.length > 0 && (
        <div>
          <h3 className="text-gray-700 mb-3">Completed</h3>
          <div className="space-y-3">
            {completedMatches.map((match, index) => (
              <MatchCard key={match.id} match={match} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

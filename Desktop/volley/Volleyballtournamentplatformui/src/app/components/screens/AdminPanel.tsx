import { useState } from 'react';
import { matches } from '../../data/mockData';
import { Plus, Minus, RotateCcw, Square, Upload, Home } from 'lucide-react';
import { Link } from 'react-router';

export function AdminPanel() {
  const [selectedMatch, setSelectedMatch] = useState(matches[0].id);
  const currentMatch = matches.find((m) => m.id === selectedMatch);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
        <div className="px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl">Admin Panel</h1>
            <p className="text-sm text-gray-400">Match Control Center</p>
          </div>
          <Link
            to="/"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <Home className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        {/* Match Selector */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <label className="block text-sm text-gray-300 mb-3">Select Match</label>
          <select
            value={selectedMatch}
            onChange={(e) => setSelectedMatch(e.target.value)}
            className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--vb-orange)]"
          >
            {matches.map((match) => (
              <option key={match.id} value={match.id} className="bg-gray-800">
                {match.teamA} vs {match.teamB} - {match.time}
              </option>
            ))}
          </select>
        </div>

        {/* Current Match Info */}
        {currentMatch && (
          <div className="bg-gradient-to-br from-[var(--vb-dark-green)] to-[var(--vb-gradient-end)] rounded-xl p-5 shadow-2xl">
            <div className="text-center mb-4">
              <span className="bg-[var(--vb-yellow)] text-[var(--vb-dark-green)] px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                {currentMatch.status}
              </span>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <p className="text-white/70 text-sm mb-1">{currentMatch.teamA}</p>
                <p className="text-6xl text-white">{currentMatch.scoreA}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-white/30" />
                <span className="text-sm text-[var(--vb-yellow)]">Sets: {currentMatch.setsA}-{currentMatch.setsB}</span>
                <div className="flex-1 h-px bg-white/30" />
              </div>

              <div className="text-center">
                <p className="text-white/70 text-sm mb-1">{currentMatch.teamB}</p>
                <p className="text-6xl text-white">{currentMatch.scoreB}</p>
              </div>
            </div>
          </div>
        )}

        {/* Score Control - Team A */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
          <h3 className="text-lg mb-4 text-center text-[var(--vb-yellow)]">{currentMatch?.teamA}</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-xl py-6 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
              <Plus className="w-8 h-8" />
              <span className="text-sm">Add Point</span>
            </button>
            <button className="bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-xl py-6 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
              <Minus className="w-8 h-8" />
              <span className="text-sm">Remove Point</span>
            </button>
          </div>
        </div>

        {/* Score Control - Team B */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
          <h3 className="text-lg mb-4 text-center text-[var(--vb-yellow)]">{currentMatch?.teamB}</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-xl py-6 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
              <Plus className="w-8 h-8" />
              <span className="text-sm">Add Point</span>
            </button>
            <button className="bg-red-600 hover:bg-red-700 active:scale-95 text-white rounded-xl py-6 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
              <Minus className="w-8 h-8" />
              <span className="text-sm">Remove Point</span>
            </button>
          </div>
        </div>

        {/* Match Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-[var(--vb-orange)] hover:bg-[var(--vb-orange)]/80 active:scale-95 text-white rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
            <Square className="w-6 h-6" />
            <span className="text-sm">End Set</span>
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
            <Square className="w-6 h-6" />
            <span className="text-sm">End Match</span>
          </button>
        </div>

        {/* Additional Controls */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-yellow-600 hover:bg-yellow-700 active:scale-95 text-white rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
            <RotateCcw className="w-6 h-6" />
            <span className="text-sm">Undo</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-xl py-5 flex flex-col items-center justify-center gap-2 transition-all shadow-lg">
            <Upload className="w-6 h-6" />
            <span className="text-sm">Upload Photo</span>
          </button>
        </div>

        {/* Quick Access */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <h3 className="text-sm text-gray-300 mb-3">Quick Access</h3>
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/bigscreen"
              className="bg-black/30 hover:bg-black/50 text-white rounded-lg py-3 text-center text-sm transition-colors"
            >
              Big Screen View
            </Link>
            <Link
              to="/"
              className="bg-black/30 hover:bg-black/50 text-white rounded-lg py-3 text-center text-sm transition-colors"
            >
              Public View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

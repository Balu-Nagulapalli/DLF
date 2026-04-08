// Mock data for the tournament

export interface Team {
  id: string;
  name: string;
  played: number;
  wins: number;
  losses: number;
  points: number;
}

export interface Match {
  id: string;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  setsA: number;
  setsB: number;
  status: 'upcoming' | 'live' | 'completed';
  time: string;
  category: 'men' | 'women';
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  timestamp: string;
  matchLabel: string;
}

export const teams: Team[] = [
  { id: '1', name: 'Thunder Spikes', played: 4, wins: 4, losses: 0, points: 8 },
  { id: '2', name: 'Storm Blockers', played: 4, wins: 3, losses: 1, points: 6 },
  { id: '3', name: 'Lightning Smashers', played: 4, wins: 2, losses: 2, points: 4 },
  { id: '4', name: 'Eagle Setters', played: 4, wins: 2, losses: 2, points: 4 },
  { id: '5', name: 'Phoenix Defenders', played: 4, wins: 1, losses: 3, points: 2 },
  { id: '6', name: 'Titan Warriors', played: 4, wins: 0, losses: 4, points: 0 },
];

export const matches: Match[] = [
  {
    id: '1',
    teamA: 'Thunder Spikes',
    teamB: 'Storm Blockers',
    scoreA: 23,
    scoreB: 21,
    setsA: 2,
    setsB: 1,
    status: 'live',
    time: '7:30 PM',
    category: 'men',
  },
  {
    id: '2',
    teamA: 'Lightning Smashers',
    teamB: 'Eagle Setters',
    scoreA: 0,
    scoreB: 0,
    setsA: 0,
    setsB: 0,
    status: 'upcoming',
    time: '8:30 PM',
    category: 'men',
  },
  {
    id: '3',
    teamA: 'Phoenix Defenders',
    teamB: 'Titan Warriors',
    scoreA: 25,
    scoreB: 18,
    setsA: 2,
    setsB: 0,
    status: 'completed',
    time: '6:00 PM',
    category: 'women',
  },
  {
    id: '4',
    teamA: 'Thunder Spikes',
    teamB: 'Lightning Smashers',
    scoreA: 0,
    scoreB: 0,
    setsA: 0,
    setsB: 0,
    status: 'upcoming',
    time: '10:00 AM',
    category: 'men',
  },
  {
    id: '5',
    teamA: 'Storm Blockers',
    teamB: 'Phoenix Defenders',
    scoreA: 0,
    scoreB: 0,
    setsA: 0,
    setsB: 0,
    status: 'upcoming',
    time: '11:00 AM',
    category: 'women',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    url: 'volleyball-match-action',
    caption: 'Intense spike action',
    timestamp: '7:15 PM',
    matchLabel: 'Thunder Spikes vs Storm Blockers',
  },
  {
    id: '2',
    url: 'volleyball-team-celebration',
    caption: 'Team celebration',
    timestamp: '6:45 PM',
    matchLabel: 'Phoenix Defenders vs Titan Warriors',
  },
  {
    id: '3',
    url: 'volleyball-serve',
    caption: 'Powerful serve',
    timestamp: '7:00 PM',
    matchLabel: 'Thunder Spikes vs Storm Blockers',
  },
  {
    id: '4',
    url: 'volleyball-block',
    caption: 'Amazing block',
    timestamp: '6:30 PM',
    matchLabel: 'Phoenix Defenders vs Titan Warriors',
  },
  {
    id: '5',
    url: 'volleyball-crowd',
    caption: 'Enthusiastic crowd',
    timestamp: '7:20 PM',
    matchLabel: 'Thunder Spikes vs Storm Blockers',
  },
  {
    id: '6',
    url: 'volleyball-sunset',
    caption: 'Beautiful sunset game',
    timestamp: '6:15 PM',
    matchLabel: 'Phoenix Defenders vs Titan Warriors',
  },
];

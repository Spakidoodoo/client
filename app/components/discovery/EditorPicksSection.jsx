// src/components/discovery/EditorPicksSection.jsx
import { Crown, Play } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';
import TrackCard from '../common/TrackCard.jsx';

const EditorPicksSection = ({ data }) => {
  const playTrack = usePlayerStore((state) => state.playTrack);

  const handlePlayAll = () => {
    if (data?.tracks && data.tracks.length > 0) {
      playTrack(data.tracks[0], data.tracks, 0);
    }
  };

  if (!data?.tracks || data.tracks.length === 0) return null;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Crown className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-white">Editor's Picks</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlayAll}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors font-medium"
          >
            <Play className="w-4 h-4" />
            Play All
          </button>
        </div>
      </div>

      {/* Featured Section (First Track) */}
      {data.tracks.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-600/20 to-emerald-800/20 border border-emerald-600/30 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
              {data.tracks[0].coverUrl ? (
                <img
                  src={data.tracks[0].coverUrl}
                  alt={data.tracks[0].title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">
                    {data.tracks[0].title?.charAt(0) || '♪'}
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-emerald-400 text-sm font-medium mb-1">FEATURED PICK</p>
              <h3 className="text-xl font-bold text-white mb-1">{data.tracks[0].title}</h3>
              <p className="text-gray-400 mb-3">{data.tracks[0].artist?.stageName}</p>
              <button
                onClick={() => playTrack(data.tracks[0], data.tracks, 0)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                Play Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Other Picks Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {data.tracks.slice(1, 11).map((track, index) => (
          <TrackCard
            key={track.id}
            track={track}
            index={index + 1}
            queue={data.tracks}
          />
        ))}
      </div>
    </section>
  );
};

export default EditorPicksSection;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Play, 
  Heart, 
  Calendar, 
  Download, 
  Share2, 
  Eye,
  BarChart2,
  Disc,
  Mic2,
  Album
} from 'lucide-react';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
// import { LineChart, BarChart, PieChart } from '../../components/charts';

const timeRanges = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last year' }
];

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  // Mock data generator
  const generateMockData = (range) => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : range === '90d' ? 90 : 365;
    const listenersData = Array.from({ length: days }, (_, i) => ({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count: Math.floor(Math.random() * 1000) + 500
    }));

    return {
      overview: {
        totalPlays: Math.floor(Math.random() * 100000) + 50000,
        totalListeners: Math.floor(Math.random() * 50000) + 10000,
        totalLikes: Math.floor(Math.random() * 20000) + 5000,
        totalDownloads: Math.floor(Math.random() * 10000) + 2000,
        playTrend: listenersData
      },
      tracks: Array.from({ length: 5 }, (_, i) => ({
        id: `track-${i}`,
        title: `Track ${i + 1}`,
        plays: Math.floor(Math.random() * 50000) + 10000,
        likes: Math.floor(Math.random() * 10000) + 2000,
        listeners: Math.floor(Math.random() * 20000) + 5000,
        completionRate: Math.floor(Math.random() * 30) + 60
      })),
      listeners: {
        countries: [
          { name: 'United States', value: 45 },
          { name: 'United Kingdom', value: 15 },
          { name: 'Germany', value: 8 },
          { name: 'France', value: 7 },
          { name: 'Other', value: 25 }
        ],
        devices: [
          { name: 'Mobile', value: 65 },
          { name: 'Desktop', value: 25 },
          { name: 'Tablet', value: 10 }
        ],
        ageGroups: [
          { name: '13-17', value: 15 },
          { name: '18-24', value: 35 },
          { name: '25-34', value: 30 },
          { name: '35+', value: 20 }
        ]
      }
    };
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setAnalytics(generateMockData(timeRange));
      setLoading(false);
    }, 800);
  }, [timeRange]);

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  if (loading || !analytics) {
    return (
      <div className="p-6">
        <LoadingSkeleton count={5} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-2xl font-bold text-white mb-4 md:mb-0">Analytics Dashboard</h1>
        <div className="flex items-center space-x-2">
          {timeRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-3 py-1 rounded-full text-sm ${
                timeRange === range.value
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex space-x-2 mb-6 border-b border-gray-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-2 px-4 ${
            activeTab === 'overview'
              ? 'text-purple-400 border-b-2 border-purple-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('tracks')}
          className={`pb-2 px-4 ${
            activeTab === 'tracks'
              ? 'text-purple-400 border-b-2 border-purple-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Tracks
        </button>
        <button
          onClick={() => setActiveTab('listeners')}
          className={`pb-2 px-4 ${
            activeTab === 'listeners'
              ? 'text-purple-400 border-b-2 border-purple-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Listeners
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={<Play className="w-5 h-5" />}
              title="Total Plays"
              value={formatNumber(analytics.overview.totalPlays)}
              change={12.5}
            />
            <StatCard
              icon={<Users className="w-5 h-5" />}
              title="Total Listeners"
              value={formatNumber(analytics.overview.totalListeners)}
              change={8.2}
            />
            <StatCard
              icon={<Heart className="w-5 h-5" />}
              title="Total Likes"
              value={formatNumber(analytics.overview.totalLikes)}
              change={5.7}
            />
            <StatCard
              icon={<Download className="w-5 h-5" />}
              title="Total Downloads"
              value={formatNumber(analytics.overview.totalDownloads)}
              change={3.4}
            />
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-white">Play Trend</h3>
              <div className="flex space-x-2">
                <button className="p-1 rounded hover:bg-gray-700">
                  <Share2 className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-1 rounded hover:bg-gray-700">
                  <Eye className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
            <div className="h-64">
              {/* <LineChart 
                data={analytics.overview.playTrend} 
                xKey="date" 
                yKey="count" 
                color="#8b5cf6"
              /> */}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tracks' && (
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Track</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Plays</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Likes</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Listeners</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Completion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {analytics.tracks.map((track) => (
                    <tr key={track.id}>
                      <td className="px-4 py-3 whitespace-nowrap text-white">{track.title}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-300">{formatNumber(track.plays)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-300">{formatNumber(track.likes)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-300">{formatNumber(track.listeners)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-300">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-purple-500 h-2 rounded-full" 
                              style={{ width: `${track.completionRate}%` }}
                            ></div>
                          </div>
                          <span>{track.completionRate}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-lg font-medium text-white mb-4">Top Tracks by Plays</h3>
              <div className="h-64">
                {/* <BarChart 
                  data={analytics.tracks} 
                  xKey="title" 
                  yKey="plays" 
                  color="#8b5cf6"
                /> */}
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-lg font-medium text-white mb-4">Top Tracks by Likes</h3>
              <div className="h-64">
                {/* <BarChart 
                  data={analytics.tracks} 
                  xKey="title" 
                  yKey="likes" 
                  color="#ec4899"
                /> */}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'listeners' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4">Listeners by Country</h3>
            <div className="h-64">
              {/* <PieChart 
                data={analytics.listeners.countries} 
                nameKey="name" 
                valueKey="value" 
                colors={['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']}
              /> */}
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4">Listeners by Device</h3>
            <div className="h-64">
              {/* <PieChart 
                data={analytics.listeners.devices} 
                nameKey="name" 
                valueKey="value" 
                colors={['#8b5cf6', '#ec4899', '#f59e0b']}
              /> */}
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4">Listeners by Age</h3>
            <div className="h-64">
              {/* <BarChart 
                data={analytics.listeners.ageGroups} 
                xKey="name" 
                yKey="value" 
                color="#10b981"
                horizontal
              /> */}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const StatCard = ({ icon, title, value, change }) => {
  const isPositive = change >= 0;

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div className="p-2 rounded-full bg-gray-700 text-purple-400">
          {icon}
        </div>
        <span className={`text-xs flex items-center ${
          isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          {isPositive ? '+' : ''}{change}%
          <TrendingUp className={`w-3 h-3 ml-1 ${
            isPositive ? 'text-green-400' : 'text-red-400 transform rotate-180'
          }`} />
        </span>
      </div>
      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
    </div>
  );
};

export default AnalyticsPage;
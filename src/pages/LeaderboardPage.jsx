import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import DataTable from '../components/common/DataTable';
import { mockApiService } from '../services/api';
import { Award, Crown, Flame, Trophy } from 'lucide-react';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApiService.getLeaderboard().then(res => {
      setLeaderboard(res);
      setLoading(false);
    });
  }, []);

  const columns = [
    {
      header: 'Rank',
      accessor: 'rank',
      render: (row) => (
        <div className="flex items-center space-x-2 font-black text-base">
          {row.rank === 1 ? (
            <span className="text-amber-500 flex items-center gap-1"><Crown className="w-5 h-5 fill-amber-400 text-amber-500" /> 1</span>
          ) : row.rank === 2 ? (
            <span className="text-slate-400">#2</span>
          ) : row.rank === 3 ? (
            <span className="text-amber-700">#3</span>
          ) : (
            <span className="text-slate-400 font-medium text-sm">#{row.rank}</span>
          )}
        </div>
      )
    },
    {
      header: 'Volunteer',
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center space-x-3">
          <img src={row.avatar} alt={row.name} className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{row.name}</p>
            <p className="text-[10px] text-slate-400">{row.badge}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Hours Logged',
      accessor: 'hours',
      sortable: true,
      render: (row) => (
        <span className="font-bold text-indigo-600 dark:text-indigo-400">{row.hours} hrs</span>
      )
    },
    {
      header: 'Impact Points',
      accessor: 'impactPoints',
      sortable: true,
      render: (row) => (
        <span className="font-bold text-emerald-600 dark:text-emerald-400">{row.impactPoints} pts</span>
      )
    }
  ];

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-500">
            <Trophy className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Community Impact Leaderboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Celebrating the top change-makers contributing verified hours to community causes.
          </p>
        </div>

        {/* Podium Top 3 */}
        {leaderboard.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Rank 2 */}
            <Card className="p-6 text-center space-y-3 order-2 md:order-1 border-t-4 border-t-slate-400">
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-slate-300">
                <img src={leaderboard[1].avatar} className="w-full h-full object-cover" />
              </div>
              <div>
                <Badge variant="default">#2 Silver Leader</Badge>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mt-1">{leaderboard[1].name}</h3>
                <p className="text-indigo-600 font-extrabold text-lg mt-1">{leaderboard[1].hours} Hours</p>
              </div>
            </Card>

            {/* Rank 1 */}
            <Card className="p-6 text-center space-y-3 order-1 md:order-2 border-t-4 border-t-amber-400 transform md:-translate-y-4 shadow-xl">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto border-4 border-amber-400 shadow-lg relative">
                <img src={leaderboard[0].avatar} className="w-full h-full object-cover" />
              </div>
              <div>
                <Badge variant="warning">👑 #1 Champion</Badge>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg mt-1">{leaderboard[0].name}</h3>
                <p className="text-amber-500 font-extrabold text-2xl mt-1">{leaderboard[0].hours} Hours</p>
              </div>
            </Card>

            {/* Rank 3 */}
            <Card className="p-6 text-center space-y-3 order-3 md:order-3 border-t-4 border-t-amber-700">
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-amber-700">
                <img src={leaderboard[2].avatar} className="w-full h-full object-cover" />
              </div>
              <div>
                <Badge variant="danger">#3 Bronze Hero</Badge>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mt-1">{leaderboard[2].name}</h3>
                <p className="text-indigo-600 font-extrabold text-lg mt-1">{leaderboard[2].hours} Hours</p>
              </div>
            </Card>
          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Full Community Rankings</h2>
          <DataTable columns={columns} data={leaderboard} pageSize={10} />
        </div>
      </div>
    </MainLayout>
  );
};

export default LeaderboardPage;

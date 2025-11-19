import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Award,
  Flame,
  BookOpen,
  Target,
  Calendar,
  Crown,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default function Dashboard() {
  const { user, learningPaths, workshops } = useApp();

  if (!user) return null;

  const recentLessons = learningPaths
    .flatMap(path => path.modules.flatMap(module => module.lessons))
    .slice(0, 3);

  const upcomingWorkshops = workshops.slice(0, 2);

  const weeklyGoal = 5; // lessons per week
  const completedThisWeek = 3;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}! 👋
        </h1>
        <p className="text-gray-600">Let's continue building your financial future</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Level */}
        <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8" />
            <span className="text-sm opacity-90">Level</span>
          </div>
          <div className="text-3xl font-bold mb-2">{user.progress.level}</div>
          <div className="w-full bg-white/20 rounded-full h-2 mb-2">
            <div
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{
                width: `${(user.progress.xp / user.progress.xpToNextLevel) * 100}%`,
              }}
            />
          </div>
          <div className="text-sm opacity-90">
            {user.progress.xp} / {user.progress.xpToNextLevel} XP
          </div>
        </div>

        {/* Streak */}
        <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
          <div className="flex items-center justify-between mb-4">
            <Flame className="w-8 h-8" />
            <span className="text-sm opacity-90">Day Streak</span>
          </div>
          <div className="text-3xl font-bold mb-2">{user.progress.streak}</div>
          <div className="text-sm opacity-90">Keep it going! 🔥</div>
        </div>

        {/* Lessons Completed */}
        <div className="card bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle2 className="w-8 h-8" />
            <span className="text-sm opacity-90">Completed</span>
          </div>
          <div className="text-3xl font-bold mb-2">{user.progress.completedLessons.length}</div>
          <div className="text-sm opacity-90">Lessons finished</div>
        </div>

        {/* Badges */}
        <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8" />
            <span className="text-sm opacity-90">Badges</span>
          </div>
          <div className="text-3xl font-bold mb-2">{user.progress.badges.length}</div>
          <div className="text-sm opacity-90">Achievements earned</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Weekly Progress */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Weekly Goal</h2>
              </div>
              <div className="text-sm text-gray-600">
                {completedThisWeek} / {weeklyGoal} lessons
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
              <div
                className="progress-fill"
                style={{ width: `${(completedThisWeek / weeklyGoal) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-600">
              {completedThisWeek >= weeklyGoal
                ? '🎉 Congratulations! You hit your weekly goal!'
                : `${weeklyGoal - completedThisWeek} more lessons to reach your goal`}
            </p>
          </div>

          {/* Continue Learning */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
              <Link to="/learn" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {recentLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-sm text-gray-500">{lesson.duration} min</span>
                        <span className="text-sm text-primary-600">+{lesson.xpReward} XP</span>
                        {lesson.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
                      </div>
                    </div>
                  </div>
                  <button className="btn-primary text-sm">
                    Start
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Workshops */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Upcoming Workshops</h2>
              </div>
              <Link to="/workshops" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {upcomingWorkshops.map((workshop) => (
                <div key={workshop.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{workshop.title}</h3>
                    {workshop.isPremium && <Crown className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{workshop.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-500">
                      {new Date(workshop.scheduledAt).toLocaleDateString()} at{' '}
                      {new Date(workshop.scheduledAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                    <div className="font-semibold text-primary-600">${workshop.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Premium Upgrade */}
          {!user.isPremium && (
            <div className="card bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
              <Crown className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Upgrade to Premium</h3>
              <p className="text-gray-700 mb-4 text-sm">
                Unlock advanced lessons, 1-on-1 coaching, and exclusive content
              </p>
              <ul className="space-y-2 mb-6 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>All premium lessons & workshops</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>1-on-1 expert coaching sessions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Advanced budgeting tools</span>
                </li>
              </ul>
              <Link to="/premium">
                <button className="btn-premium w-full">
                  Upgrade Now
                </button>
              </Link>
            </div>
          )}

          {/* Recent Badges */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Badges</h3>
            {user.progress.badges.length > 0 ? (
              <div className="space-y-3">
                {user.progress.badges.slice(0, 3).map((badge) => (
                  <div key={badge.id} className="flex items-center space-x-3">
                    <div className="text-3xl">{badge.icon}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{badge.name}</div>
                      <div className="text-xs text-gray-500">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <Award className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Complete lessons to earn badges!</p>
              </div>
            )}
          </div>

          {/* Financial Goals */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Your Financial Goals</h3>
            <div className="space-y-3">
              {user.profile.financialGoals.map((goal, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-5 h-5 rounded-full border-2 border-primary-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{goal}</span>
                </div>
              ))}
            </div>
            <Link to="/profile">
              <button className="btn-secondary w-full mt-4 text-sm flex items-center justify-center space-x-1">
                <span>Manage Goals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

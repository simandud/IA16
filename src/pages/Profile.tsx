import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Mail,
  Briefcase,
  DollarSign,
  Target,
  Award,
  Flame,
  TrendingUp,
  Crown,
  Edit,
  Save,
} from 'lucide-react';

export default function Profile() {
  const { user, setUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    occupation: user?.profile.occupation || '',
    monthlyIncome: user?.profile.monthlyIncome || 0,
    bio: user?.profile.bio || '',
  });

  if (!user) return null;

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      profile: {
        ...user.profile,
        occupation: formData.occupation,
        monthlyIncome: formData.monthlyIncome,
        bio: formData.bio,
      },
    };
    setUser(updatedUser);
    localStorage.setItem('finlit_user', JSON.stringify(updatedUser));
    setIsEditing(false);
  };

  const achievements = [
    {
      id: 1,
      title: 'Early Bird',
      description: 'Completed 5 lessons',
      icon: '🌅',
      unlocked: user.progress.completedLessons.length >= 5,
    },
    {
      id: 2,
      title: 'Dedicated Learner',
      description: 'Maintained a 7-day streak',
      icon: '🔥',
      unlocked: user.progress.streak >= 7,
    },
    {
      id: 3,
      title: 'Level 5 Achiever',
      description: 'Reached level 5',
      icon: '⭐',
      unlocked: user.progress.level >= 5,
    },
    {
      id: 4,
      title: 'Budget Master',
      description: 'Created your first budget',
      icon: '💰',
      unlocked: true,
    },
    {
      id: 5,
      title: 'Investment Starter',
      description: 'Completed investing basics',
      icon: '📈',
      unlocked: false,
    },
    {
      id: 6,
      title: 'Expert Consulter',
      description: 'Booked your first expert session',
      icon: '👥',
      unlocked: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Edit className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex space-x-2">
            <button onClick={() => setIsEditing(false)} className="btn-secondary">
              Cancel
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <div className="text-gray-900">{user.name}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <div className="text-gray-900">{user.email}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Briefcase className="w-4 h-4 inline mr-2" />
                  Occupation
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <div className="text-gray-900">{user.profile.occupation || 'Not specified'}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Monthly Income
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.monthlyIncome}
                    onChange={(e) =>
                      setFormData({ ...formData, monthlyIncome: Number(e.target.value) })
                    }
                    className="input-field"
                  />
                ) : (
                  <div className="text-gray-900">
                    ${user.profile.monthlyIncome?.toLocaleString() || 'Not specified'}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="input-field"
                    rows={3}
                  />
                ) : (
                  <div className="text-gray-900">{user.profile.bio || 'No bio yet'}</div>
                )}
              </div>
            </div>
          </div>

          {/* Financial Goals */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Target className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Financial Goals</h2>
            </div>
            <div className="space-y-3">
              {user.profile.financialGoals.map((goal, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 rounded-full border-2 border-primary-500 flex-shrink-0" />
                  <span className="text-gray-900">{goal}</span>
                </div>
              ))}
              <button className="btn-secondary w-full text-sm mt-4">Add New Goal</button>
            </div>
          </div>

          {/* Achievements */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Award className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Achievements</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg text-center ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200'
                      : 'bg-gray-100 opacity-50'
                  }`}
                >
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{achievement.title}</h3>
                  <p className="text-xs text-gray-600">{achievement.description}</p>
                  {achievement.unlocked && (
                    <div className="mt-2">
                      <span className="badge bg-green-100 text-green-700 text-xs">Unlocked</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="card text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{user.name}</h2>
            <p className="text-gray-600 mb-4">{user.profile.occupation}</p>
            {user.isPremium && (
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full font-semibold">
                <Crown className="w-4 h-4" />
                <span>Premium Member</span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Your Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Level</span>
                </div>
                <span className="font-bold text-gray-900">{user.progress.level}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-700">Streak</span>
                </div>
                <span className="font-bold text-gray-900">{user.progress.streak} days</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-700">Total XP</span>
                </div>
                <span className="font-bold text-gray-900">{user.progress.xp}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Badges</span>
                </div>
                <span className="font-bold text-gray-900">{user.progress.badges.length}</span>
              </div>
            </div>
          </div>

          {/* Member Since */}
          <div className="card bg-primary-50">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Member Since</h3>
            <p className="text-gray-700">
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
            <div className="mt-4 pt-4 border-t border-primary-100">
              <p className="text-sm text-gray-600">
                {Math.floor(
                  (new Date().getTime() - new Date(user.createdAt).getTime()) /
                    (1000 * 60 * 60 * 24)
                )}{' '}
                days of learning and growing!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

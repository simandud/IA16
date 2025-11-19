import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BookOpen, Crown, Clock, Award, Lock, CheckCircle2 } from 'lucide-react';

export default function Learn() {
  const { user, learningPaths } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Paths' },
    { id: 'finance', name: 'Personal Finance' },
    { id: 'investing', name: 'Investing' },
    { id: 'entrepreneurship', name: 'Entrepreneurship' },
  ];

  const filteredPaths =
    selectedCategory === 'all'
      ? learningPaths
      : learningPaths.filter((path) => path.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'finance':
        return '💰';
      case 'investing':
        return '📈';
      case 'entrepreneurship':
        return '🚀';
      default:
        return '📚';
    }
  };

  const getPathProgress = (path: any) => {
    const totalLessons = path.modules.reduce(
      (acc: number, module: any) => acc + module.lessons.length,
      0
    );
    const completedLessons = path.modules.reduce(
      (acc: number, module: any) =>
        acc +
        module.lessons.filter((lesson: any) =>
          user?.progress.completedLessons.includes(lesson.id)
        ).length,
      0
    );
    return totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Paths</h1>
        <p className="text-gray-600">
          Choose your journey and master the skills to achieve financial freedom
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Learning Paths Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPaths.map((path) => {
          const progress = getPathProgress(path);
          const isLocked = path.isPremium && !user?.isPremium;
          const totalLessons = path.modules.reduce(
            (acc, module) => acc + module.lessons.length,
            0
          );

          return (
            <div
              key={path.id}
              className={`card relative ${isLocked ? 'opacity-75' : ''}`}
            >
              {/* Premium Badge */}
              {path.isPremium && (
                <div className="absolute top-4 right-4">
                  <div className="badge bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                    <Crown className="w-4 h-4 mr-1" />
                    Premium
                  </div>
                </div>
              )}

              {/* Category Icon */}
              <div className="text-5xl mb-4">{getCategoryIcon(path.category)}</div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{path.title}</h3>
              <p className="text-gray-600 mb-4">{path.description}</p>

              {/* Metadata */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`badge ${getDifficultyColor(path.difficulty)}`}>
                  {path.difficulty}
                </span>
                <span className="badge bg-gray-100 text-gray-700">
                  <Clock className="w-4 h-4 mr-1" />
                  {path.estimatedTime} min
                </span>
                <span className="badge bg-gray-100 text-gray-700">
                  <BookOpen className="w-4 h-4 mr-1" />
                  {totalLessons} lessons
                </span>
              </div>

              {/* Progress Bar */}
              {progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="text-primary-600 font-medium">{Math.round(progress)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {/* Modules List */}
              <div className="border-t border-gray-200 pt-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-3">Modules:</h4>
                <div className="space-y-2">
                  {path.modules.map((module, index) => (
                    <div key={module.id} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{module.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              {isLocked ? (
                <Link to="/premium">
                  <button className="btn-premium w-full flex items-center justify-center space-x-2">
                    <Lock className="w-4 h-4" />
                    <span>Unlock with Premium</span>
                  </button>
                </Link>
              ) : (
                <Link
                  to={`/learn/${path.id}/${path.modules[0].id}/${path.modules[0].lessons[0].id}`}
                >
                  <button className="btn-primary w-full">
                    {progress > 0 ? 'Continue Learning' : 'Start Learning'}
                  </button>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredPaths.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No learning paths found</h3>
          <p className="text-gray-600 mb-6">Try selecting a different category</p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="btn-primary"
          >
            View All Paths
          </button>
        </div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrendingUp, Target, Users, Award, BookOpen, Calculator, Crown } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, sponsors } = useApp();

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Lessons',
      description: 'Learn through engaging content, quizzes, and real-world scenarios',
      color: 'text-blue-500 bg-blue-50',
    },
    {
      icon: Calculator,
      title: 'Budget Tools',
      description: 'Personalized calculators and trackers to manage your money',
      color: 'text-green-500 bg-green-50',
    },
    {
      icon: Users,
      title: 'Expert Advice',
      description: 'Get guidance from certified financial professionals',
      color: 'text-purple-500 bg-purple-50',
    },
    {
      icon: Award,
      title: 'Gamified Learning',
      description: 'Earn points, badges, and level up as you master new skills',
      color: 'text-yellow-500 bg-yellow-50',
    },
    {
      icon: TrendingUp,
      title: 'Investment Training',
      description: 'Learn to invest wisely and build long-term wealth',
      color: 'text-red-500 bg-red-50',
    },
    {
      icon: Target,
      title: 'Goal Tracking',
      description: 'Set and achieve your financial goals with our tracking tools',
      color: 'text-indigo-500 bg-indigo-50',
    },
  ];

  const stats = [
    { label: 'Active Learners', value: '50,000+' },
    { label: 'Lessons Completed', value: '1M+' },
    { label: 'Expert Advisors', value: '100+' },
    { label: 'Success Rate', value: '94%' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center animate-slide-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Master Your Money,<br />Build Your Future
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              The financial literacy platform designed for young adults who want to take control
              of their finances, invest wisely, and achieve financial freedom.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <button className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                    Go to Dashboard
                  </button>
                </Link>
              ) : (
                <>
                  <Link to="/login">
                    <button className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                      Get Started Free
                    </button>
                  </Link>
                  <Link to="/premium">
                    <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-3 px-8 rounded-lg text-lg transition-colors">
                      View Premium
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and knowledge you need to master
              personal finance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card hover:scale-105 transition-transform">
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Learning Paths Preview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Start Your Learning Journey
            </h2>
            <p className="text-xl text-gray-600">
              Choose from our expertly crafted learning paths
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Personal Finance',
                icon: '💰',
                description: 'Budgeting, saving, and debt management fundamentals',
                lessons: '15 lessons',
              },
              {
                title: 'Investing',
                icon: '📈',
                description: 'Stocks, bonds, and building a diversified portfolio',
                lessons: '20 lessons',
              },
              {
                title: 'Entrepreneurship',
                icon: '🚀',
                description: 'Start and grow your own successful business',
                lessons: '18 lessons',
                premium: true,
              },
            ].map((path, index) => (
              <div key={index} className="card relative">
                {path.premium && (
                  <div className="absolute top-4 right-4">
                    <Crown className="w-6 h-6 text-yellow-500" />
                  </div>
                )}
                <div className="text-5xl mb-4">{path.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{path.title}</h3>
                <p className="text-gray-600 mb-4">{path.description}</p>
                <div className="text-sm text-primary-600 font-medium">{path.lessons}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sponsors Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Trusted By Industry Leaders</h2>
            <p className="text-gray-600">Our sponsors help make financial education accessible</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {sponsors.map((sponsor) => (
              <div key={sponsor.id} className="flex flex-col items-center justify-center p-6 bg-white rounded-lg">
                <div className="text-4xl mb-2">{sponsor.logo}</div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{sponsor.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{sponsor.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Financial Future?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of young adults who are taking control of their finances
          </p>
          {!isAuthenticated && (
            <Link to="/login">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-lg text-lg transition-colors">
                Start Learning for Free
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

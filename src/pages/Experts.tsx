import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, MessageCircle, Video, Calendar, Crown, Search } from 'lucide-react';

export default function Experts() {
  const { user, experts } = useApp();
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const specializations = [
    'all',
    'Budgeting',
    'Debt Management',
    'Stock Market',
    'Investment',
    'Real Estate',
    'Entrepreneurship',
  ];

  const filteredExperts = experts.filter((expert) => {
    const matchesSpecialization =
      selectedSpecialization === 'all' ||
      expert.specialization.includes(selectedSpecialization);
    const matchesSearch =
      searchQuery === '' ||
      expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.specialization.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSpecialization && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Financial Experts</h1>
        <p className="text-gray-600">Get personalized guidance from certified professionals</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
            placeholder="Search experts by name or specialization..."
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialization(spec)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedSpecialization === spec
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {spec === 'all' ? 'All Experts' : spec}
            </button>
          ))}
        </div>
      </div>

      {/* Experts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {filteredExperts.map((expert) => (
          <div key={expert.id} className="card relative">
            {expert.isPremium && (
              <div className="absolute top-4 right-4">
                <Crown className="w-6 h-6 text-yellow-500" />
              </div>
            )}

            <div className="flex items-start space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
                {expert.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{expert.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{expert.title}</p>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold text-gray-900">{expert.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({expert.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{expert.bio}</p>

            {/* Specializations */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-gray-900 mb-2">Specializations:</div>
              <div className="flex flex-wrap gap-2">
                {expert.specialization.map((spec, index) => (
                  <span
                    key={index}
                    className="badge bg-primary-100 text-primary-700 text-xs"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing */}
            {expert.hourlyRate && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Hourly Rate</span>
                  <span className="text-lg font-bold text-primary-600">
                    ${expert.hourlyRate}/hr
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                className={`btn-primary text-sm flex items-center justify-center space-x-1 ${
                  expert.isPremium && !user?.isPremium ? 'opacity-50' : ''
                }`}
                disabled={expert.isPremium && !user?.isPremium}
              >
                <Calendar className="w-4 h-4" />
                <span>Book Session</span>
              </button>
              <button className="btn-secondary text-sm flex items-center justify-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>Ask Question</span>
              </button>
            </div>

            {expert.isPremium && !user?.isPremium && (
              <div className="mt-3 text-center text-xs text-gray-500">
                Premium membership required
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredExperts.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No experts found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
          <button
            onClick={() => {
              setSelectedSpecialization('all');
              setSearchQuery('');
            }}
            className="btn-primary"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* How It Works */}
      <div className="card bg-gradient-to-br from-primary-50 to-blue-50 mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          How Expert Coaching Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '1',
              title: 'Choose Your Expert',
              description: 'Browse our certified professionals and select based on your needs',
              icon: '👤',
            },
            {
              step: '2',
              title: 'Book a Session',
              description: 'Schedule a convenient time for your 1-on-1 video consultation',
              icon: '📅',
            },
            {
              step: '3',
              title: 'Get Personalized Advice',
              description: 'Receive tailored guidance to achieve your financial goals',
              icon: '💡',
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

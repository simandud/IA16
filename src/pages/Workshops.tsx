import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, Users, DollarSign, Crown, Video, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

export default function Workshops() {
  const { user, workshops, experts } = useApp();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'premium'>('all');

  const filteredWorkshops = workshops.filter((workshop) => {
    if (filter === 'upcoming') {
      return new Date(workshop.scheduledAt) > new Date();
    }
    if (filter === 'premium') {
      return workshop.isPremium;
    }
    return true;
  });

  const getExpert = (expertId: string) => {
    return experts.find((e) => e.id === expertId);
  };

  const getAvailabilityStatus = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 90) return { color: 'text-red-600', text: 'Almost Full!' };
    if (percentage >= 70) return { color: 'text-yellow-600', text: 'Filling Fast' };
    return { color: 'text-green-600', text: 'Available' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Workshops</h1>
        <p className="text-gray-600">
          Interactive sessions with expert instructors to accelerate your learning
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          All Workshops
        </button>
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'upcoming'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          Upcoming
        </button>
        <button
          onClick={() => setFilter('premium')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'premium'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          Premium Only
        </button>
      </div>

      {/* Workshops Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {filteredWorkshops.map((workshop) => {
          const expert = getExpert(workshop.expertId);
          const availability = getAvailabilityStatus(
            workshop.currentParticipants,
            workshop.maxParticipants
          );
          const isLocked = workshop.isPremium && !user?.isPremium;

          return (
            <div key={workshop.id} className={`card relative ${isLocked ? 'opacity-75' : ''}`}>
              {workshop.isPremium && (
                <div className="absolute top-4 right-4">
                  <div className="badge bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                    <Crown className="w-4 h-4 mr-1" />
                    Premium
                  </div>
                </div>
              )}

              {/* Workshop Header */}
              <div className="mb-4">
                <div className="badge bg-primary-100 text-primary-700 mb-3">
                  {workshop.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{workshop.title}</h3>
                <p className="text-gray-600">{workshop.description}</p>
              </div>

              {/* Expert Info */}
              {expert && (
                <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-xl">
                    {expert.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{expert.name}</div>
                    <div className="text-xs text-gray-600">{expert.title}</div>
                  </div>
                </div>
              )}

              {/* Workshop Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-primary-600" />
                  <span className="text-sm">
                    {format(new Date(workshop.scheduledAt), 'EEEE, MMMM d, yyyy')}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <Clock className="w-4 h-4 text-primary-600" />
                  <span className="text-sm">
                    {format(new Date(workshop.scheduledAt), 'h:mm a')} ({workshop.duration} minutes)
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <Users className="w-4 h-4 text-primary-600" />
                  <span className="text-sm">
                    {workshop.currentParticipants} / {workshop.maxParticipants} participants
                  </span>
                  <span className={`text-xs font-medium ${availability.color}`}>
                    • {availability.text}
                  </span>
                </div>
              </div>

              {/* Topics */}
              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-900 mb-2">Topics Covered:</div>
                <div className="flex flex-wrap gap-2">
                  {workshop.topics.map((topic, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-1 text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div>
                  <div className="text-2xl font-bold text-primary-600">${workshop.price}</div>
                  <div className="text-xs text-gray-500">One-time payment</div>
                </div>
                {isLocked ? (
                  <button
                    className="btn-premium text-sm"
                    onClick={() => (window.location.href = '/premium')}
                  >
                    Unlock with Premium
                  </button>
                ) : (
                  <button className="btn-primary text-sm flex items-center space-x-1">
                    <Video className="w-4 h-4" />
                    <span>Register Now</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredWorkshops.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No workshops found</h3>
          <p className="text-gray-600 mb-6">Check back soon for new sessions</p>
          <button onClick={() => setFilter('all')} className="btn-primary">
            View All Workshops
          </button>
        </div>
      )}

      {/* Benefits Section */}
      <div className="card bg-gradient-to-br from-primary-50 to-blue-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Why Attend Live Workshops?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: '👥',
              title: 'Interactive Learning',
              description: 'Ask questions and get real-time answers',
            },
            {
              icon: '🎯',
              title: 'Actionable Insights',
              description: 'Walk away with practical strategies',
            },
            {
              icon: '🤝',
              title: 'Networking',
              description: 'Connect with like-minded learners',
            },
            {
              icon: '📹',
              title: 'Lifetime Access',
              description: 'Premium members get workshop recordings',
            },
          ].map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Crown, Zap, Star, Users, BookOpen, Video, MessageCircle } from 'lucide-react';

export default function Premium() {
  const { user, upgradeToPremium } = useApp();
  const navigate = useNavigate();

  const handleUpgrade = () => {
    upgradeToPremium();
    // In a real app, this would process payment
    alert('🎉 Welcome to Premium! You now have access to all premium features.');
    navigate('/dashboard');
  };

  const features = [
    {
      icon: BookOpen,
      title: 'All Premium Lessons',
      description: 'Access advanced courses on entrepreneurship, real estate, and more',
      free: false,
      premium: true,
    },
    {
      icon: Users,
      title: '1-on-1 Expert Coaching',
      description: 'Book unlimited sessions with certified financial advisors',
      free: 'Limited',
      premium: 'Unlimited',
    },
    {
      icon: Video,
      title: 'Workshop Recordings',
      description: 'Lifetime access to all workshop recordings and materials',
      free: false,
      premium: true,
    },
    {
      icon: MessageCircle,
      title: 'Priority Support',
      description: 'Get your questions answered within 24 hours',
      free: '72hrs',
      premium: '24hrs',
    },
    {
      icon: Zap,
      title: 'Advanced Tools',
      description: 'Investment portfolio tracker, tax optimization calculator, and more',
      free: false,
      premium: true,
    },
    {
      icon: Star,
      title: 'Exclusive Community',
      description: 'Join our private Discord with successful entrepreneurs and investors',
      free: false,
      premium: true,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      age: 28,
      avatar: '👩',
      role: 'Software Engineer',
      quote:
        'Premium membership was the best investment I made. The 1-on-1 coaching helped me pay off $30K in debt!',
      rating: 5,
    },
    {
      name: 'James T.',
      age: 24,
      avatar: '👨',
      role: 'Marketing Manager',
      quote:
        'The entrepreneurship courses gave me the confidence to start my side hustle. Now it earns $3K/month!',
      rating: 5,
    },
    {
      name: 'Emily R.',
      age: 30,
      avatar: '👩‍💼',
      role: 'Teacher',
      quote:
        'I went from zero investing knowledge to managing my own portfolio. The ROI on premium is incredible.',
      rating: 5,
    },
  ];

  if (user?.isPremium) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="card bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
          <Crown className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">You're a Premium Member! 🎉</h1>
          <p className="text-lg text-gray-700 mb-8">
            Thank you for being part of our premium community. You have access to all our exclusive
            features and content.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Premium Lessons', value: 'Unlimited' },
              { label: 'Expert Sessions', value: 'Unlimited' },
              { label: 'Workshops', value: 'All Access' },
            ].map((stat, index) => (
              <div key={index} className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-primary-600 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/dashboard')} className="btn-primary">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Crown className="w-20 h-20 mx-auto mb-6 animate-bounce-slow" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Unlock Your Full Financial Potential
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Join thousands of members who are fast-tracking their journey to financial freedom
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
            <div className="text-5xl font-bold mb-2">$29</div>
            <div className="text-xl mb-6">/month</div>
            <button onClick={handleUpgrade} className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-lg text-lg w-full transition-colors shadow-lg">
              Start Premium Today
            </button>
            <p className="text-sm text-white/80 mt-4">Cancel anytime • 30-day money-back guarantee</p>
          </div>
        </div>
      </div>

      {/* Features Comparison */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600">See what you get with Premium membership</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="card hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm">
                    <div className="text-gray-500">Free</div>
                    <div className="font-medium">
                      {typeof feature.free === 'boolean' ? (
                        feature.free ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <span className="text-gray-400">—</span>
                        )
                      ) : (
                        feature.free
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-right">
                    <div className="text-gray-500">Premium</div>
                    <div className="font-medium text-primary-600">
                      {typeof feature.premium === 'boolean' ? (
                        <CheckCircle2 className="w-5 h-5 text-primary-600" />
                      ) : (
                        feature.premium
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button onClick={handleUpgrade} className="btn-premium text-lg py-4 px-12">
            Upgrade to Premium Now
          </button>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">See how Premium members transformed their finances</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}, {testimonial.age}
                    </div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
                <div className="flex space-x-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {[
            {
              q: 'Can I cancel anytime?',
              a: 'Yes! You can cancel your premium membership at any time. No questions asked.',
            },
            {
              q: 'Is there a money-back guarantee?',
              a: 'Absolutely. Try Premium risk-free for 30 days. If you\'re not satisfied, we\'ll refund you completely.',
            },
            {
              q: 'How many expert sessions can I book?',
              a: 'Premium members get unlimited 1-on-1 sessions with our certified financial experts.',
            },
            {
              q: 'Do I keep access to workshop recordings after canceling?',
              a: 'Workshop recordings are available while you maintain an active premium membership.',
            },
          ].map((faq, index) => (
            <div key={index} className="card">
              <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Invest in Your Financial Future?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join Premium today and get instant access to all features
          </p>
          <button onClick={handleUpgrade} className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-lg text-lg transition-colors">
            Start Your Premium Journey
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  PieChart,
  Calculator,
  Target,
  Plus,
  Edit,
  Trash2,
} from 'lucide-react';

interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  icon: string;
  color: string;
}

export default function BudgetTools() {
  const { user } = useApp();
  const [monthlyIncome, setMonthlyIncome] = useState(user?.profile.monthlyIncome || 0);
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { id: '1', name: 'Housing', allocated: 1200, spent: 1200, icon: '🏠', color: 'bg-blue-500' },
    { id: '2', name: 'Food', allocated: 400, spent: 320, icon: '🍔', color: 'bg-green-500' },
    { id: '3', name: 'Transport', allocated: 300, spent: 250, icon: '🚗', color: 'bg-yellow-500' },
    { id: '4', name: 'Entertainment', allocated: 200, spent: 180, icon: '🎮', color: 'bg-purple-500' },
    { id: '5', name: 'Savings', allocated: 500, spent: 500, icon: '💰', color: 'bg-green-600' },
  ]);

  const [showCalculator, setShowCalculator] = useState(false);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentAge, setCurrentAge] = useState(user?.age || 25);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [expectedReturn, setExpectedReturn] = useState(8);

  const totalAllocated = categories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);
  const remaining = monthlyIncome - totalSpent;

  const calculateRetirement = () => {
    const years = retirementAge - currentAge;
    const months = years * 12;
    const monthlyRate = expectedReturn / 100 / 12;

    // Future value of annuity formula
    const futureValue =
      monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

    return futureValue;
  };

  const getCategoryPercentage = (allocated: number) => {
    return totalAllocated > 0 ? (allocated / totalAllocated) * 100 : 0;
  };

  const getSpendingStatus = (category: BudgetCategory) => {
    const percentage = (category.spent / category.allocated) * 100;
    if (percentage >= 100) return { color: 'text-red-600', status: 'Over budget' };
    if (percentage >= 80) return { color: 'text-yellow-600', status: 'Near limit' };
    return { color: 'text-green-600', status: 'On track' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget Tools</h1>
        <p className="text-gray-600">Track your spending and plan your financial future</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Budget Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Budget Overview */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Monthly Budget</h2>
              <button className="btn-primary text-sm flex items-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            {/* Monthly Income */}
            <div className="mb-6 p-4 bg-primary-50 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Income
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="input-field pl-10"
                  placeholder="5000"
                />
              </div>
            </div>

            {/* Budget Categories */}
            <div className="space-y-4">
              {categories.map((category) => {
                const status = getSpendingStatus(category);
                const percentage = (category.spent / category.allocated) * 100;

                return (
                  <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{category.icon}</div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{category.name}</h3>
                          <p className={`text-xs ${status.color}`}>{status.status}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">
                          ${category.spent} / ${category.allocated}
                        </div>
                        <div className="text-xs text-gray-500">
                          {getCategoryPercentage(category.allocated).toFixed(0)}% of budget
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          percentage >= 100
                            ? 'bg-red-500'
                            : percentage >= 80
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Budget Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    ${monthlyIncome.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Income</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    ${totalSpent.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Spent</div>
                </div>
                <div className="text-center">
                  <div
                    className={`text-2xl font-bold ${
                      remaining >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    ${remaining.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Remaining</div>
                </div>
              </div>
            </div>
          </div>

          {/* Retirement Calculator */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Calculator className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-bold text-gray-900">Retirement Calculator</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Age
                </label>
                <input
                  type="number"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(Number(e.target.value))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Retirement Age
                </label>
                <input
                  type="number"
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(Number(e.target.value))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Contribution
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Return (%)
                </label>
                <input
                  type="number"
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(Number(e.target.value))}
                  className="input-field"
                  step="0.1"
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">Estimated Retirement Savings</div>
                <div className="text-4xl font-bold text-green-600 mb-2">
                  ${calculateRetirement().toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
                <div className="text-sm text-gray-600">
                  By age {retirementAge} ({retirementAge - currentAge} years)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Budget Pie Chart Summary */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <PieChart className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Budget Breakdown</h3>
            </div>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${category.color}`} />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {getCategoryPercentage(category.allocated).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="card bg-primary-50">
            <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Budget Tips</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-green-600 flex-shrink-0">✓</span>
                <span>Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 flex-shrink-0">✓</span>
                <span>Review and adjust your budget monthly</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 flex-shrink-0">✓</span>
                <span>Build an emergency fund of 3-6 months expenses</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 flex-shrink-0">✓</span>
                <span>Automate savings to reach your goals faster</span>
              </li>
            </ul>
          </div>

          {/* Savings Goals */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Savings Goals</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Emergency Fund', current: 2500, target: 10000, icon: '🏥' },
                { name: 'Vacation', current: 800, target: 2000, icon: '✈️' },
                { name: 'New Car', current: 5000, target: 15000, icon: '🚗' },
              ].map((goal, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{goal.icon}</span>
                      <span className="font-medium text-gray-900">{goal.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">
                      ${goal.current} / ${goal.target}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(goal.current / goal.target) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

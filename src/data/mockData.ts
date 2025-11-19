import { User, LearningPath, Expert, Workshop, Sponsor, Badge } from '../types';

export const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'Alex Johnson',
  age: 24,
  isPremium: false,
  createdAt: new Date('2024-01-01'),
  profile: {
    bio: 'Young professional learning to master personal finance',
    occupation: 'Software Developer',
    financialGoals: ['Build emergency fund', 'Start investing', 'Buy a home'],
    monthlyIncome: 5000,
    currency: 'USD',
  },
  progress: {
    level: 3,
    xp: 450,
    xpToNextLevel: 1000,
    completedLessons: [],
    badges: [],
    streak: 5,
    lastActivityDate: new Date(),
  },
};

export const learningPaths: LearningPath[] = [
  {
    id: 'path-1',
    title: 'Personal Finance Fundamentals',
    description: 'Master the basics of budgeting, saving, and debt management',
    category: 'finance',
    difficulty: 'beginner',
    estimatedTime: 120,
    isPremium: false,
    modules: [
      {
        id: 'module-1-1',
        title: 'Understanding Money',
        description: 'Learn the basics of personal finance and money management',
        lessons: [
          {
            id: 'lesson-1-1-1',
            title: 'What is Money?',
            content: `# What is Money?

Money is more than just paper bills and coins. It's a medium of exchange, a store of value, and a unit of account.

## The Three Functions of Money

1. **Medium of Exchange**: Money allows us to trade goods and services easily
2. **Store of Value**: Money retains value over time, allowing you to save
3. **Unit of Account**: Money provides a standard measure of value

## Your Money Mindset

Your relationship with money is shaped by:
- Your upbringing and family attitudes toward money
- Your personal experiences with earning and spending
- Social and cultural influences
- Your financial education (or lack thereof)

## Key Takeaway

Understanding money isn't just about dollars and cents—it's about developing a healthy mindset that helps you make better financial decisions.

### Action Step
Reflect on your current money beliefs. Are they helping or hindering your financial success?`,
            duration: 15,
            xpReward: 50,
            isPremium: false,
          },
          {
            id: 'lesson-1-1-2',
            title: 'The 50/30/20 Rule',
            content: `# The 50/30/20 Budgeting Rule

One of the simplest and most effective budgeting frameworks for young adults.

## How It Works

- **50% - Needs**: Essential expenses (rent, utilities, groceries, insurance)
- **30% - Wants**: Non-essential spending (entertainment, dining out, hobbies)
- **20% - Savings**: Emergency fund, retirement, debt repayment

## Example Budget ($3,000/month)

- Needs: $1,500
- Wants: $900
- Savings: $600

## Why This Works

This rule is flexible enough to adapt to your lifestyle while ensuring you're:
- Covering essentials
- Enjoying life
- Building wealth

## Adjusting for Your Situation

If you have high debt or live in an expensive city, you might need to adjust:
- 60/20/20 (more for needs)
- 50/20/30 (prioritize savings)

### Action Step
Calculate your current spending in these three categories. How close are you to 50/30/20?`,
            duration: 20,
            xpReward: 75,
            isPremium: false,
          },
          {
            id: 'lesson-1-1-3',
            title: 'Building Your Emergency Fund',
            content: `# Building Your Emergency Fund

An emergency fund is your financial safety net—essential before investing or taking financial risks.

## Why You Need One

Life happens:
- Job loss
- Medical emergencies
- Car repairs
- Home repairs
- Unexpected travel

## How Much Do You Need?

**Starter Goal**: $1,000
**Full Goal**: 3-6 months of expenses

For most young adults:
- Single income: 6 months
- Dual income: 3-4 months
- Unstable job: 9-12 months

## Where to Keep It

✅ High-yield savings account
✅ Money market account
✅ Separate from checking

❌ NOT in stocks or investments
❌ NOT in regular checking account

## Building It Fast

1. Start small ($500, then $1,000)
2. Automate transfers ($50-100/paycheck)
3. Add windfalls (tax refunds, bonuses)
4. Reduce expenses temporarily
5. Side hustle income goes here first

### Action Step
Open a high-yield savings account this week and set up an automatic transfer of $50-100 per paycheck.`,
            duration: 25,
            xpReward: 100,
            isPremium: false,
          },
        ],
        quiz: {
          id: 'quiz-1-1',
          questions: [
            {
              id: 'q1',
              question: 'According to the 50/30/20 rule, what percentage should go to savings?',
              options: ['10%', '20%', '30%', '50%'],
              correctAnswer: 1,
              explanation: 'The 50/30/20 rule allocates 20% to savings and financial goals.',
            },
            {
              id: 'q2',
              question: 'Where should you keep your emergency fund?',
              options: ['Stock market', 'High-yield savings account', 'Under your mattress', 'Cryptocurrency'],
              correctAnswer: 1,
              explanation: 'Emergency funds should be in accessible, low-risk accounts like high-yield savings.',
            },
          ],
          passingScore: 80,
          xpReward: 150,
        },
      },
      {
        id: 'module-1-2',
        title: 'Mastering Debt',
        description: 'Learn strategies to eliminate debt and use credit wisely',
        lessons: [
          {
            id: 'lesson-1-2-1',
            title: 'Good Debt vs Bad Debt',
            content: `# Good Debt vs Bad Debt

Not all debt is created equal. Understanding the difference can save you thousands.

## Good Debt

Debt that helps you build wealth or increase income:

✅ **Student Loans** (if degree increases earnings)
✅ **Mortgage** (builds equity, appreciates)
✅ **Business Loans** (generates income)
✅ **Low-interest debt** for appreciating assets

## Bad Debt

Debt that decreases in value or has high interest:

❌ **Credit Card Debt** (high interest)
❌ **Car Loans** (depreciating asset)
❌ **Payday Loans** (predatory rates)
❌ **Consumer Debt** for wants

## The Real Cost

Example: $5,000 credit card at 18% APR
- Minimum payments: Pay $11,000+ over 15 years
- Aggressive payoff: Pay $5,400 over 1 year

**Difference: $5,600!**

## Smart Debt Rules

1. Interest rate under 5%: Consider keeping it
2. Interest rate 5-10%: Pay off after emergency fund
3. Interest rate over 10%: Attack aggressively
4. Never borrow for depreciating assets

### Action Step
List all your debts with interest rates. Categorize as "good" or "bad" and prioritize accordingly.`,
            duration: 20,
            xpReward: 75,
            isPremium: false,
          },
        ],
      },
    ],
  },
  {
    id: 'path-2',
    title: 'Investing for Beginners',
    description: 'Learn how to grow your wealth through smart investing',
    category: 'investing',
    difficulty: 'beginner',
    estimatedTime: 180,
    isPremium: false,
    modules: [
      {
        id: 'module-2-1',
        title: 'Investment Basics',
        description: 'Understanding stocks, bonds, and other investment vehicles',
        lessons: [
          {
            id: 'lesson-2-1-1',
            title: 'Why Invest?',
            content: `# Why Invest? The Power of Compound Interest

Saving alone won't build wealth—you need your money to work for you.

## The Inflation Problem

If you keep $10,000 under your mattress:
- Year 1: $10,000
- Year 10: $10,000 (but worth only ~$8,200 due to inflation)

## The Investment Solution

$10,000 invested at 8% average return:
- Year 10: $21,589
- Year 20: $46,610
- Year 30: $100,627

**That's the power of compound interest!**

## Starting Early Wins

**Scenario A**: Start at 25, invest $200/month until 35 (10 years)
- Total invested: $24,000
- Value at 65: $338,000

**Scenario B**: Start at 35, invest $200/month until 65 (30 years)
- Total invested: $72,000
- Value at 65: $298,000

**Starting early wins even with less money invested!**

## Investment Vehicles

1. **Stocks**: Own pieces of companies
2. **Bonds**: Loan money to companies/government
3. **Index Funds**: Diversified basket of stocks
4. **ETFs**: Traded like stocks, diversified like funds
5. **Real Estate**: Property investment

### Action Step
Calculate how much you could have in 30 years if you start investing $100/month today at 8% return.`,
            duration: 25,
            xpReward: 100,
            isPremium: false,
          },
          {
            id: 'lesson-2-1-2',
            title: 'Index Funds: Your Best Friend',
            content: `# Index Funds: The Smart Investor's Secret Weapon

Warren Buffett recommends them. Here's why you should listen.

## What Are Index Funds?

Instead of picking individual stocks, index funds buy a little bit of EVERYTHING:
- S&P 500: Top 500 US companies
- Total Market: Entire US stock market
- International: Global stocks

## Why Index Funds Win

1. **Diversification**: One purchase = hundreds of companies
2. **Low Fees**: 0.03-0.2% vs 1-2% for active funds
3. **Better Performance**: Beat 80%+ of active managers
4. **Simple**: Set it and forget it
5. **Tax Efficient**: Less buying/selling

## The Fee Impact

$100,000 invested for 30 years at 8% return:

- **Index Fund (0.05% fee)**: $983,000
- **Active Fund (1% fee)**: $761,000

**Difference: $222,000 lost to fees!**

## Recommended Index Funds

- **VTSAX** (Vanguard Total Stock Market)
- **FSKAX** (Fidelity Total Market)
- **VOO** (Vanguard S&P 500)
- **VTI** (Vanguard Total Market ETF)

## Simple Portfolio

**Aggressive (20s-30s)**:
- 80% Total Stock Market
- 20% International Stocks

**Balanced (30s-40s)**:
- 60% Total Stock Market
- 20% International
- 20% Bonds

### Action Step
Research opening a brokerage account with Vanguard, Fidelity, or Schwab to start investing in index funds.`,
            duration: 30,
            xpReward: 125,
            isPremium: false,
          },
        ],
      },
    ],
  },
  {
    id: 'path-3',
    title: 'Entrepreneurship Essentials',
    description: 'Learn how to start and grow your own business',
    category: 'entrepreneurship',
    difficulty: 'intermediate',
    estimatedTime: 240,
    isPremium: true,
    modules: [
      {
        id: 'module-3-1',
        title: 'Starting Your Business',
        description: 'From idea to launch',
        lessons: [
          {
            id: 'lesson-3-1-1',
            title: 'Validating Your Business Idea',
            content: `# Validating Your Business Idea

Before investing time and money, make sure people actually want what you're selling.

## The Validation Process

### 1. Identify the Problem
- What problem are you solving?
- Who has this problem?
- How are they solving it now?
- Why is the current solution inadequate?

### 2. Research Your Market
- Market size and growth
- Target customer demographics
- Competition analysis
- Pricing research

### 3. Talk to Potential Customers
**The Mom Test**: Don't ask "Would you buy this?"
Instead ask:
- "How do you currently handle X?"
- "What's the hardest part about Y?"
- "How much do you spend on Z?"
- "Walk me through the last time you..."

### 4. Build an MVP (Minimum Viable Product)
Start with the simplest version that solves the core problem:
- Landing page + email signup
- Pre-orders or waiting list
- Manual service before automation
- Simple prototype

### 5. Get Real Validation
- 10+ customer interviews
- 100+ email signups
- 5+ pre-orders
- Positive unit economics

## Red Flags

❌ Only friends/family show interest
❌ People say "nice idea" but won't buy
❌ You can't clearly explain the problem
❌ The market is too small
❌ Too much competition with no differentiation

### Action Step
Write down your business idea and identify 10 people who have the problem you're solving. Interview them this week.`,
            duration: 35,
            xpReward: 150,
            isPremium: true,
          },
        ],
      },
    ],
  },
  {
    id: 'path-4',
    title: 'Advanced Investment Strategies',
    description: 'Tax optimization, real estate, and alternative investments',
    category: 'investing',
    difficulty: 'advanced',
    estimatedTime: 200,
    isPremium: true,
    modules: [
      {
        id: 'module-4-1',
        title: 'Tax-Advantaged Investing',
        description: 'Maximize returns through tax efficiency',
        lessons: [
          {
            id: 'lesson-4-1-1',
            title: 'Retirement Accounts Explained',
            content: `# Retirement Accounts: Your Tax Superpower

The government gives you massive tax breaks for saving for retirement. Use them!

## 401(k) / 403(b) / TSP

**Contribution Limit**: $23,000/year (2024)

**Advantages**:
- Pre-tax contributions (lower taxable income NOW)
- Employer match (free money!)
- Tax-deferred growth
- High contribution limits

**Best For**: Getting employer match, high earners

## Roth IRA

**Contribution Limit**: $7,000/year (2024)

**Advantages**:
- Tax-free growth FOREVER
- Tax-free withdrawals in retirement
- No required distributions
- Can withdraw contributions anytime

**Best For**: Young people in lower tax brackets

## Traditional IRA

**Contribution Limit**: $7,000/year (2024)

**Advantages**:
- Tax deduction now
- Tax-deferred growth
- Good if no 401(k)

**Best For**: No 401(k) access, high income

## HSA (Health Savings Account)

**Contribution Limit**: $4,150 individual / $8,300 family (2024)

**Triple Tax Advantage**:
1. Tax-deductible contributions
2. Tax-free growth
3. Tax-free withdrawals for medical expenses

**Best For**: Everyone with a high-deductible health plan

## The Priority Order

1. **401(k) to employer match** (free money!)
2. **Max Roth IRA** ($7,000)
3. **Max HSA** if eligible ($4,150+)
4. **Max 401(k)** ($23,000)
5. **Taxable brokerage account**

## Example: $30,000 to Invest

- $6,000 → 401(k) for full match
- $7,000 → Roth IRA
- $4,150 → HSA
- $12,850 → Max 401(k)

### Action Step
Check if your employer offers a 401(k) match and make sure you're contributing enough to get the full match.`,
            duration: 30,
            xpReward: 200,
            isPremium: true,
          },
        ],
      },
    ],
  },
];

export const experts: Expert[] = [
  {
    id: 'expert-1',
    name: 'Sarah Chen',
    title: 'Certified Financial Planner (CFP)',
    specialization: ['Budgeting', 'Debt Management', 'Retirement Planning'],
    avatar: '👩‍💼',
    bio: 'Helping young professionals build financial foundations for 10+ years',
    rating: 4.9,
    reviewCount: 127,
    isPremium: false,
    hourlyRate: 150,
  },
  {
    id: 'expert-2',
    name: 'Marcus Johnson',
    title: 'Investment Advisor (CFA)',
    specialization: ['Stock Market', 'Index Funds', 'Portfolio Management'],
    avatar: '👨‍💼',
    bio: 'Former Wall Street analyst turned educator, passionate about democratizing investing',
    rating: 4.8,
    reviewCount: 93,
    isPremium: true,
    hourlyRate: 200,
  },
  {
    id: 'expert-3',
    name: 'Jessica Martinez',
    title: 'Entrepreneurship Coach',
    specialization: ['Business Planning', 'Startup Finance', 'Fundraising'],
    avatar: '👩‍💻',
    bio: 'Serial entrepreneur who has helped 50+ startups secure funding',
    rating: 4.9,
    reviewCount: 156,
    isPremium: true,
    hourlyRate: 175,
  },
  {
    id: 'expert-4',
    name: 'David Park',
    title: 'Real Estate Investor',
    specialization: ['Real Estate', 'Property Investment', 'Rental Income'],
    avatar: '🏘️',
    bio: 'Built a portfolio of 20+ rental properties starting from zero',
    rating: 4.7,
    reviewCount: 84,
    isPremium: true,
    hourlyRate: 125,
  },
];

export const workshops: Workshop[] = [
  {
    id: 'workshop-1',
    title: 'Zero to Investor: Your First $1,000 in Stocks',
    description: 'Learn how to open a brokerage account and make your first investments with confidence',
    expertId: 'expert-2',
    scheduledAt: new Date('2024-12-15T18:00:00'),
    duration: 90,
    price: 49,
    maxParticipants: 50,
    currentParticipants: 32,
    category: 'investing',
    isPremium: false,
    topics: ['Brokerage accounts', 'Index funds', 'Dollar-cost averaging', 'Risk management'],
  },
  {
    id: 'workshop-2',
    title: 'Side Hustle to Full-Time Business',
    description: 'Master the transition from employee to entrepreneur without the financial stress',
    expertId: 'expert-3',
    scheduledAt: new Date('2024-12-18T19:00:00'),
    duration: 120,
    price: 79,
    maxParticipants: 30,
    currentParticipants: 18,
    category: 'entrepreneurship',
    isPremium: true,
    topics: ['Business validation', 'Financial runway', 'Growth strategies', 'Scaling'],
  },
  {
    id: 'workshop-3',
    title: 'Buying Your First Home in Your 20s',
    description: 'Everything you need to know about mortgages, down payments, and homeownership',
    expertId: 'expert-4',
    scheduledAt: new Date('2024-12-20T18:30:00'),
    duration: 90,
    price: 59,
    maxParticipants: 40,
    currentParticipants: 25,
    category: 'real-estate',
    isPremium: false,
    topics: ['Mortgages', 'Down payments', 'Credit scores', 'Home inspection'],
  },
  {
    id: 'workshop-4',
    title: 'Debt Payoff Bootcamp',
    description: 'Create a personalized plan to eliminate debt and build wealth',
    expertId: 'expert-1',
    scheduledAt: new Date('2024-12-22T17:00:00'),
    duration: 60,
    price: 39,
    maxParticipants: 100,
    currentParticipants: 67,
    category: 'finance',
    isPremium: false,
    topics: ['Debt snowball', 'Debt avalanche', 'Budget optimization', 'Income increase'],
  },
];

export const sponsors: Sponsor[] = [
  {
    id: 'sponsor-1',
    name: 'Vanguard',
    logo: '🏦',
    description: 'Low-cost index funds and investment management',
    website: 'https://www.vanguard.com',
    category: 'investment',
  },
  {
    id: 'sponsor-2',
    name: 'Marcus by Goldman Sachs',
    logo: '💰',
    description: 'High-yield savings accounts and personal loans',
    website: 'https://www.marcus.com',
    category: 'bank',
  },
  {
    id: 'sponsor-3',
    name: 'Robinhood',
    logo: '📱',
    description: 'Commission-free stock trading and investing',
    website: 'https://www.robinhood.com',
    category: 'fintech',
  },
  {
    id: 'sponsor-4',
    name: 'Credit Karma',
    logo: '📊',
    description: 'Free credit scores and financial monitoring',
    website: 'https://www.creditkarma.com',
    category: 'fintech',
  },
];

export const badges: Badge[] = [
  {
    id: 'badge-1',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎯',
    earnedAt: new Date(),
    rarity: 'common',
  },
  {
    id: 'badge-2',
    name: 'Budget Master',
    description: 'Create your first budget',
    icon: '💰',
    earnedAt: new Date(),
    rarity: 'common',
  },
  {
    id: 'badge-3',
    name: 'Investment Rookie',
    description: 'Complete the investing basics module',
    icon: '📈',
    earnedAt: new Date(),
    rarity: 'rare',
  },
  {
    id: 'badge-4',
    name: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    earnedAt: new Date(),
    rarity: 'rare',
  },
  {
    id: 'badge-5',
    name: 'Knowledge Seeker',
    description: 'Complete 10 lessons',
    icon: '📚',
    earnedAt: new Date(),
    rarity: 'epic',
  },
  {
    id: 'badge-6',
    name: 'Finance Guru',
    description: 'Reach level 10',
    icon: '🏆',
    earnedAt: new Date(),
    rarity: 'legendary',
  },
];

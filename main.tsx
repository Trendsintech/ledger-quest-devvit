import { Devvit } from '@devvit/public-api';

// ── CONFIGURE CAPABILITIES ──────────────────────────────────────────────────
Devvit.configure({
  redditAPI: true,
  redis: true,
});

// ── TYPES ───────────────────────────────────────────────────────────────────
type Screen = 'home' | 'levels' | 'game' | 'results' | 'leaderboard';

interface Question {
  display: string;       // Main text (account name, scenario, given data)
  subtitle: string;      // Instruction ("What is the normal balance?" etc.)
  options: string[];     // 2 or 4 answer choices
  answer: string;        // Correct answer
  tip: string;           // Explanation shown after answering
}

interface Level {
  id: number;
  title: string;
  emoji: string;
  color: string;
  tagline: string;
  xpReward: number;
  questions: Question[];
}

// ── COLORS ──────────────────────────────────────────────────────────────────
const GOLD   = '#D4A017';
const TEAL   = '#0F9B72';
const CORAL  = '#C94B2A';
const PURPLE = '#6B5DD3';
const BLUE   = '#1A7BC4';
const ORANGE = '#D4500A';

// ── GAME DATA ────────────────────────────────────────────────────────────────
const LEVELS: Level[] = [
  {
    id: 1, title: 'Debit Dojo', emoji: '⚔️', color: GOLD,
    tagline: 'Master normal account balances',
    xpReward: 100,
    questions: [
      { display: 'Cash', subtitle: 'Asset — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'All assets have a normal debit balance.' },
      { display: 'Accounts Receivable', subtitle: 'Asset — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'A/R is a current asset → normal debit.' },
      { display: 'Inventory', subtitle: 'Asset — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'Inventory is an asset → normal debit balance.' },
      { display: 'Equipment', subtitle: 'Asset — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'Fixed assets have a normal debit balance.' },
      { display: 'Accounts Payable', subtitle: 'Liability — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Liabilities have a normal credit balance.' },
      { display: 'Notes Payable', subtitle: 'Liability — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Notes Payable is a liability → normal credit.' },
      { display: 'Unearned Revenue', subtitle: 'Liability — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Unearned Revenue is a liability until earned.' },
      { display: 'Common Stock', subtitle: 'Equity — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Equity accounts increase with credits.' },
      { display: 'Retained Earnings', subtitle: 'Equity — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Retained Earnings is equity → normal credit.' },
      { display: 'Service Revenue', subtitle: 'Revenue — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Revenue increases with credits — DEALER rule.' },
      { display: 'Salary Expense', subtitle: 'Expense — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'Expenses increase with debits — DEALER rule.' },
      { display: 'Depreciation Expense', subtitle: 'Expense — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'Depreciation is an expense → normal debit.' },
    ],
  },
  {
    id: 2, title: 'Statement Sorter', emoji: '📋', color: TEAL,
    tagline: 'Balance Sheet or Income Statement?',
    xpReward: 150,
    questions: [
      { display: 'Cash', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Assets belong on the Balance Sheet.' },
      { display: 'Accounts Receivable', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Current assets → Balance Sheet.' },
      { display: 'Inventory', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Inventory is a current asset → Balance Sheet.' },
      { display: 'Service Revenue', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Income Statement', tip: 'Revenue → Income Statement.' },
      { display: 'Rent Expense', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Income Statement', tip: 'Expenses → Income Statement.' },
      { display: 'Accounts Payable', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Liabilities → Balance Sheet.' },
      { display: 'Long-term Debt', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Non-current liabilities → Balance Sheet.' },
      { display: 'Cost of Goods Sold', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Income Statement', tip: 'COGS is an expense → Income Statement.' },
      { display: 'Retained Earnings', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Equity → Balance Sheet.' },
      { display: 'Interest Expense', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Income Statement', tip: 'Interest Expense is an expense → Income Statement.' },
    ],
  },
  {
    id: 3, title: 'Number Ninja', emoji: '🧮', color: CORAL,
    tagline: 'Calculate key financial metrics',
    xpReward: 200,
    questions: [
      { display: 'Revenue: $80,000\nExpenses: $55,000', subtitle: 'Calculate: Net Income', options: ['$20,000', '$25,000', '$30,000', '$135,000'], answer: '$25,000', tip: 'Net Income = Revenue − Expenses = $25,000' },
      { display: 'Assets: $120,000\nLiabilities: $45,000', subtitle: "Calculate: Owner's Equity", options: ['$65,000', '$70,000', '$75,000', '$165,000'], answer: '$75,000', tip: 'Equity = Assets − Liabilities = $75,000' },
      { display: 'Beg. Inventory: $30,000\nPurchases: $80,000\nEnd. Inventory: $25,000', subtitle: 'Calculate: COGS', options: ['$75,000', '$80,000', '$85,000', '$110,000'], answer: '$85,000', tip: 'COGS = $30k + $80k − $25k = $85,000' },
      { display: 'Net Income: $40,000\nRevenue: $200,000', subtitle: 'Calculate: Profit Margin', options: ['10%', '15%', '20%', '25%'], answer: '20%', tip: 'Profit Margin = (Net Income / Revenue) × 100 = 20%' },
      { display: 'Current Assets: $50,000\nCurrent Liabilities: $20,000', subtitle: 'Calculate: Current Ratio', options: ['1.5x', '2.0x', '2.5x', '3.0x'], answer: '2.5x', tip: 'Current Ratio = $50k / $20k = 2.5x' },
      { display: 'Gross Profit: $90,000\nRevenue: $180,000', subtitle: 'Calculate: Gross Margin', options: ['40%', '45%', '50%', '55%'], answer: '50%', tip: 'Gross Margin = (Gross Profit / Revenue) × 100 = 50%' },
    ],
  },
  {
    id: 4, title: 'Journal Entry', emoji: '📝', color: PURPLE,
    tagline: 'Match debits & credits to transactions',
    xpReward: 250,
    questions: [
      { display: 'Company pays $3,000 cash for rent', subtitle: 'Which account is DEBITED?', options: ['Rent Expense', 'Cash', 'Prepaid Rent', 'Accounts Payable'], answer: 'Rent Expense', tip: 'Expenses are debited when incurred.' },
      { display: 'Company provides $8,000 of services on credit', subtitle: 'Which account is DEBITED?', options: ['Cash', 'Accounts Receivable', 'Service Revenue', 'Unearned Revenue'], answer: 'Accounts Receivable', tip: 'A/R is debited for services provided on credit.' },
      { display: 'Owner invests $25,000 cash into the business', subtitle: 'Which account is CREDITED?', options: ['Cash', 'Common Stock', 'Retained Earnings', 'Notes Payable'], answer: 'Common Stock', tip: 'Owner investment → Credit Common Stock.' },
      { display: 'Company pays $5,000 in employee wages', subtitle: 'Which account is DEBITED?', options: ['Wages Expense', 'Cash', 'Wages Payable', 'Accounts Payable'], answer: 'Wages Expense', tip: 'Wages Expense debited when incurred.' },
      { display: 'Company collects $4,000 from a previously billed customer', subtitle: 'Which account is CREDITED?', options: ['Cash', 'Accounts Receivable', 'Service Revenue', 'Unearned Revenue'], answer: 'Accounts Receivable', tip: 'Collecting payment → Credit Accounts Receivable.' },
      { display: 'Company borrows $20,000 from the bank', subtitle: 'Which account is CREDITED?', options: ['Cash', 'Notes Payable', 'Accounts Payable', 'Interest Payable'], answer: 'Notes Payable', tip: 'Borrowing creates a liability → Credit Notes Payable.' },
      { display: 'Company pays off $6,000 of Accounts Payable', subtitle: 'Which account is DEBITED?', options: ['Accounts Payable', 'Cash', 'Notes Payable', 'Accounts Receivable'], answer: 'Accounts Payable', tip: 'Paying a liability → Debit Accounts Payable.' },
      { display: 'Company buys $12,000 of equipment on account', subtitle: 'Which account is DEBITED?', options: ['Equipment', 'Cash', 'Accounts Payable', 'Depreciation Expense'], answer: 'Equipment', tip: 'Acquiring an asset → Debit Equipment.' },
    ],
  },
  {
    id: 5, title: 'Ratio Rumble', emoji: '📊', color: BLUE,
    tagline: 'Master key financial ratios',
    xpReward: 300,
    questions: [
      { display: 'Current Assets: $85,000\nCurrent Liabilities: $34,000', subtitle: 'Calculate: Current Ratio', options: ['2.0x', '2.5x', '3.0x', '1.5x'], answer: '2.5x', tip: 'Current Ratio = $85k / $34k = 2.5x' },
      { display: 'Total Liabilities: $60,000\nTotal Equity: $40,000', subtitle: 'Calculate: D/E Ratio', options: ['0.5', '1.0', '1.5', '2.0'], answer: '1.5', tip: 'D/E = Total Liabilities / Total Equity = 1.5' },
      { display: 'Revenue: $200,000\nCOGS: $120,000', subtitle: 'Calculate: Gross Margin', options: ['30%', '35%', '40%', '45%'], answer: '40%', tip: 'Gross Margin = (Rev − COGS) / Rev × 100 = 40%' },
      { display: 'Net Income: $18,000\nTotal Assets: $150,000', subtitle: 'Calculate: ROA', options: ['8%', '10%', '12%', '15%'], answer: '12%', tip: 'ROA = Net Income / Total Assets × 100 = 12%' },
      { display: 'EBIT: $45,000\nInterest Expense: $9,000', subtitle: 'Calculate: TIE Ratio', options: ['3x', '4x', '5x', '6x'], answer: '5x', tip: 'TIE = EBIT / Interest Expense = 5x' },
      { display: 'Current Assets: $95,000\nCurrent Liabilities: $38,000', subtitle: 'Calculate: Working Capital', options: ['$47,000', '$52,000', '$57,000', '$63,000'], answer: '$57,000', tip: 'Working Capital = Current Assets − Current Liabilities = $57,000' },
    ],
  },
  {
    id: 6, title: 'Speed Blitz', emoji: '⚡', color: ORANGE,
    tagline: 'Mixed rapid-fire questions — all topics',
    xpReward: 400,
    questions: [
      { display: 'Prepaid Insurance', subtitle: 'Asset — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'DEBIT', tip: 'Prepaid expenses are assets → normal debit.' },
      { display: 'Long-term Debt', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Liabilities → Balance Sheet.' },
      { display: 'Revenue: $100,000\nExpenses: $65,000', subtitle: 'Calculate: Net Income', options: ['$30,000', '$35,000', '$40,000', '$45,000'], answer: '$35,000', tip: 'Net Income = $100k − $65k = $35,000' },
      { display: 'Sales Revenue', subtitle: 'Revenue — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Revenue increases with credits.' },
      { display: 'Goodwill', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Balance Sheet', tip: 'Intangible assets → Balance Sheet.' },
      { display: 'Company receives $10,000 cash loan', subtitle: 'Which account is CREDITED?', options: ['Cash', 'Notes Payable', 'Accounts Payable', 'Interest Expense'], answer: 'Notes Payable', tip: 'Bank loan → Credit Notes Payable.' },
      { display: 'Interest Payable', subtitle: 'Liability — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Liabilities → normal credit balance.' },
      { display: 'Depreciation Expense', subtitle: 'Which financial statement?', options: ['Balance Sheet', 'Income Statement'], answer: 'Income Statement', tip: 'Depreciation is an expense → Income Statement.' },
      { display: 'Current Assets: $60,000\nCurrent Liabilities: $24,000', subtitle: 'Calculate: Current Ratio', options: ['2.0x', '2.5x', '3.0x', '3.5x'], answer: '2.5x', tip: 'Current Ratio = $60k / $24k = 2.5x' },
      { display: 'Dividends Payable', subtitle: 'Liability — Normal balance?', options: ['DEBIT', 'CREDIT'], answer: 'CREDIT', tip: 'Dividends Payable is a liability → credit.' },
    ],
  },
];

// ── HELPERS ─────────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function xpToLevel(xp: number): number {
  return Math.floor(xp / 200) + 1;
}

function xpProgress(xp: number): number {
  return xp % 200;
}

// Redis key helpers
const KEYS = {
  user: (id: string) => `lq:user:${id}`,
  leaderboard: 'lq:global_leaderboard',
  weeklyBoard: 'lq:weekly_leaderboard',
};

// ── LOADING PREVIEW (shown while app initialises) ────────────────────────────
const LoadingState = (
  <vstack height="100%" width="100%" alignment="center middle" backgroundColor="#1a1208">
    <text size="xxlarge" color="#F5F0E0">📒</text>
    <spacer size="small" />
    <text size="xlarge" weight="bold" color="#F5F0E0">Ledger Quest</text>
    <text size="small" color="#A89060">Loading your progress...</text>
  </vstack>
);

// ── MAIN COMPONENT ──────────────────────────────────────────────────────────
const App: Devvit.CustomPostComponent = (context) => {

  // ── PERSISTENT STATE (loaded from Redis on first render) ─────────────────
  const [xp, setXP] = context.useState<number>(async () => {
    try {
      const user = await context.reddit.getCurrentUser();
      if (!user) return 0;
      const data = await context.redis.hGetAll(KEYS.user(user.id));
      return parseInt(data?.xp ?? '0');
    } catch { return 0; }
  });

  const [coins, setCoins] = context.useState<number>(async () => {
    try {
      const user = await context.reddit.getCurrentUser();
      if (!user) return 0;
      const data = await context.redis.hGetAll(KEYS.user(user.id));
      return parseInt(data?.coins ?? '0');
    } catch { return 0; }
  });

  const [completedStr, setCompletedStr] = context.useState<string>(async () => {
    try {
      const user = await context.reddit.getCurrentUser();
      if (!user) return '[]';
      const data = await context.redis.hGetAll(KEYS.user(user.id));
      return data?.completed ?? '[]';
    } catch { return '[]'; }
  });

  const [username, setUsername] = context.useState<string>(async () => {
    try {
      const user = await context.reddit.getCurrentUser();
      return user?.username ?? 'anonymous';
    } catch { return 'anonymous'; }
  });

  // ── SESSION STATE ────────────────────────────────────────────────────────
  const [screen, setScreen] = context.useState<Screen>('home');
  const [activeLevelId, setActiveLevelId] = context.useState(1);
  const [questionsJson, setQuestionsJson] = context.useState('[]');
  const [questionIndex, setQuestionIndex] = context.useState(0);
  const [sessionScore, setSessionScore] = context.useState(0);
  const [combo, setCombo] = context.useState(0);
  const [selectedAnswer, setSelectedAnswer] = context.useState<string | null>(null);
  const [leaderboardJson, setLeaderboardJson] = context.useState('[]');
  const [lastXpEarned, setLastXpEarned] = context.useState(0);

  // ── DERIVED VALUES ───────────────────────────────────────────────────────
  const completed: number[] = JSON.parse(completedStr);
  const activeLevel = LEVELS.find(l => l.id === activeLevelId) ?? LEVELS[0];
  const questions: Question[] = JSON.parse(questionsJson);
  const totalQuestions = questions.length;
  const currentQ = questions[questionIndex] as Question | undefined;
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === currentQ?.answer;
  const playerLevel = xpToLevel(xp);
  const xpProg = xpProgress(xp);

  // ── GAME ACTIONS ─────────────────────────────────────────────────────────
  function handleStartLevel(levelId: number): void {
    const level = LEVELS.find(l => l.id === levelId) ?? LEVELS[0];
    setActiveLevelId(levelId);
    setQuestionsJson(JSON.stringify(shuffle(level.questions)));
    setQuestionIndex(0);
    setSessionScore(0);
    setCombo(0);
    setSelectedAnswer(null);
    setScreen('game');
  }

  async function handleAnswer(answer: string): Promise<void> {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    const correct = answer === currentQ?.answer;
    const newScore = correct ? sessionScore + 1 : sessionScore;
    const newCombo = correct ? combo + 1 : 0;
    setSessionScore(newScore);
    setCombo(newCombo);
  }

  async function handleNext(): Promise<void> {
    if (questionIndex + 1 >= totalQuestions) {
      // Level complete — save progress
      const pct = sessionScore / totalQuestions;
      const earned = Math.round(pct * activeLevel.xpReward);
      const coinsEarned = Math.round(pct * 50);
      const newXP = xp + earned;
      const newCoins = coins + coinsEarned;
      const newCompleted = [...new Set([...completed, activeLevelId])];

      setXP(newXP);
      setCoins(newCoins);
      setCompletedStr(JSON.stringify(newCompleted));
      setLastXpEarned(earned);
      setScreen('results');

      // Persist to Redis
      try {
        const user = await context.reddit.getCurrentUser();
        if (user) {
          await context.redis.hSet(KEYS.user(user.id), {
            xp: String(newXP),
            coins: String(newCoins),
            completed: JSON.stringify(newCompleted),
          });
          await context.redis.zAdd(KEYS.leaderboard, { member: user.username, score: newXP });
        }
      } catch { /* silent — offline play still works */ }

      context.ui.showToast(`+${earned} XP earned!`);
    } else {
      setQuestionIndex(questionIndex + 1);
      setSelectedAnswer(null);
    }
  }

  async function handleLoadLeaderboard(): Promise<void> {
    try {
      const entries = await context.redis.zRange(KEYS.leaderboard, 0, 9, {
        by: 'rank',
        reverse: true,
      });
      setLeaderboardJson(JSON.stringify(entries));
    } catch { setLeaderboardJson('[]'); }
    setScreen('leaderboard');
  }

  // ── RENDER: HOME ─────────────────────────────────────────────────────────
  if (screen === 'home') {
    return (
      <vstack height="100%" width="100%" backgroundColor="#1a1208">
        {/* Brand header */}
        <vstack alignment="center middle" backgroundColor="#2c1f00" padding="large" gap="xsmall">
          <text size="xxlarge" color="#F5F0E0">📒 Ledger Quest</text>
          <text size="small" color="#A89060">Master accounting · Level up your career</text>
        </vstack>

        {/* Stats row */}
        <hstack gap="small" padding="medium">
          {[
            { icon: '⚡', value: String(playerLevel), label: 'Level' },
            { icon: '✨', value: String(xp), label: 'XP' },
            { icon: '🏅', value: `${completed.length}/6`, label: 'Done' },
          ].map(s => (
            <vstack
              key={s.label}
              alignment="center middle"
              backgroundColor="#2d2010"
              cornerRadius="medium"
              padding="small"
              grow
            >
              <text size="large" weight="bold" color={GOLD}>{s.icon} {s.value}</text>
              <text size="xsmall" color="#8b8260">{s.label}</text>
            </vstack>
          ))}
        </hstack>

        {/* XP progress bar */}
        <vstack padding="medium" gap="xsmall">
          <hstack>
            <text size="xsmall" color="#A89060" grow>Level {playerLevel}</text>
            <text size="xsmall" color="#A89060">{xpProg}/200 XP</text>
          </hstack>
          <hstack height="6px" width="100%" backgroundColor="#2d2010" cornerRadius="full">
            <hstack
              height="6px"
              width={`${Math.round((xpProg / 200) * 100)}%`}
              backgroundColor={GOLD}
              cornerRadius="full"
            />
          </hstack>
        </vstack>

        {/* Username */}
        <hstack padding="medium" alignment="middle" gap="xsmall">
          <text size="small" color="#A89060">Playing as</text>
          <text size="small" weight="bold" color="#F5F0E0">u/{username}</text>
        </hstack>

        <spacer grow />

        {/* CTA buttons */}
        <vstack padding="medium" gap="small">
          <button appearance="primary" size="large" onPress={() => setScreen('levels')}>
            {completed.length === 0 ? '▶  Start Learning' : '▶  Continue'}
          </button>
          <button appearance="bordered" size="medium" onPress={handleLoadLeaderboard}>
            🏆  Community Leaderboard
          </button>
        </vstack>
      </vstack>
    );
  }

  // ── RENDER: LEVEL SELECT ─────────────────────────────────────────────────
  if (screen === 'levels') {
    return (
      <vstack height="100%" width="100%">
        <hstack padding="medium" alignment="middle" gap="medium">
          <button appearance="plain" size="small" onPress={() => setScreen('home')}>← Back</button>
          <text size="large" weight="bold" grow>Choose Level</text>
          <text size="xsmall" color="secondary-plain">✨ {xp} XP total</text>
        </hstack>

        <vstack gap="small" padding="medium" grow>
          {LEVELS.map((level) => {
            const done = completed.includes(level.id);
            return (
              <hstack
                key={String(level.id)}
                backgroundColor={done ? level.color + '18' : undefined}
                borderColor={done ? level.color : 'secondary-background'}
                border="thin"
                cornerRadius="medium"
                padding="small"
                gap="medium"
                alignment="middle"
                onPress={() => handleStartLevel(level.id)}
              >
                <text size="xxlarge">{level.emoji}</text>
                <vstack grow gap="none">
                  <hstack gap="small" alignment="middle">
                    <text weight="bold" size="medium">{level.title}</text>
                    {done && (
                      <text size="xsmall" color={level.color}>✓</text>
                    )}
                  </hstack>
                  <text size="xsmall" color="secondary-plain">{level.tagline}</text>
                  <text size="xsmall" color={GOLD}>✨ {level.xpReward} XP</text>
                </vstack>
                <text size="small" color="secondary-plain">→</text>
              </hstack>
            );
          })}
        </vstack>

        <vstack padding="small">
          <text size="xsmall" color="secondary-plain" alignment="center">
            DEALER: Dividends, Expenses, Assets → Debit · Liabilities, Equity, Revenue → Credit
          </text>
        </vstack>
      </vstack>
    );
  }

  // ── RENDER: GAME ─────────────────────────────────────────────────────────
  if (screen === 'game' && currentQ) {
    const progressPct = Math.round((questionIndex / totalQuestions) * 100);
    const is2Choice = currentQ.options.length === 2;

    return (
      <vstack height="100%" width="100%" gap="none">
        {/* Header bar */}
        <hstack padding="medium" alignment="middle" gap="medium">
          <button appearance="plain" size="small" onPress={() => setScreen('levels')}>✕</button>
          <text size="small" weight="bold" grow>{activeLevel.emoji} {activeLevel.title}</text>
          <hstack gap="small" alignment="middle">
            {combo >= 3 && <text size="small" color={GOLD}>🔥 {combo}x</text>}
            <text size="small" weight="bold">⚡ {sessionScore}</text>
          </hstack>
        </hstack>

        {/* Progress bar */}
        <hstack height="4px" width="100%" backgroundColor="secondary-background">
          <hstack
            height="4px"
            width={`${progressPct}%`}
            backgroundColor={activeLevel.color}
          />
        </hstack>
        <hstack padding="xsmall">
          <spacer grow />
          <text size="xsmall" color="secondary-plain">{questionIndex + 1}/{totalQuestions}</text>
        </hstack>

        {/* Question card */}
        <vstack
          grow
          alignment="center middle"
          padding="medium"
          gap="medium"
        >
          {/* Instruction */}
          <text size="small" color="secondary-plain" alignment="center">
            {currentQ.subtitle}
          </text>

          {/* Main display */}
          <vstack
            backgroundColor={
              !isAnswered ? 'secondary-background' :
              isCorrect ? '#0F9B7222' : '#C94B2A22'
            }
            borderColor={
              !isAnswered ? undefined :
              isCorrect ? TEAL : CORAL
            }
            border={isAnswered ? 'thin' : 'none'}
            cornerRadius="large"
            padding="large"
            alignment="center middle"
            width="100%"
            gap="small"
          >
            <text
              size="xlarge"
              weight="bold"
              alignment="center"
              wrap
              color={
                !isAnswered ? 'neutral-content' :
                isCorrect ? TEAL : CORAL
              }
            >
              {currentQ.display}
            </text>

            {/* Feedback */}
            {isAnswered && (
              <vstack gap="xsmall" alignment="center middle">
                <text
                  size="medium"
                  weight="bold"
                  color={isCorrect ? TEAL : CORAL}
                  alignment="center"
                >
                  {isCorrect ? '✓ Correct!' : `✗ Answer: ${currentQ.answer}`}
                </text>
                <text size="xsmall" color="secondary-plain" alignment="center" wrap>
                  {currentQ.tip}
                </text>
              </vstack>
            )}
          </vstack>
        </vstack>

        {/* Answer buttons */}
        <vstack padding="medium" gap="small">
          {!isAnswered ? (
            is2Choice ? (
              <hstack gap="medium">
                {currentQ.options.map(opt => (
                  <button
                    key={opt}
                    appearance="primary"
                    size="large"
                    grow
                    onPress={() => handleAnswer(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </hstack>
            ) : (
              <vstack gap="small">
                <hstack gap="small">
                  {currentQ.options.slice(0, 2).map(opt => (
                    <button
                      key={opt}
                      appearance="bordered"
                      size="medium"
                      grow
                      onPress={() => handleAnswer(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </hstack>
                <hstack gap="small">
                  {currentQ.options.slice(2, 4).map(opt => (
                    <button
                      key={opt}
                      appearance="bordered"
                      size="medium"
                      grow
                      onPress={() => handleAnswer(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </hstack>
              </vstack>
            )
          ) : (
            <button
              appearance="primary"
              size="large"
              onPress={handleNext}
            >
              {questionIndex + 1 >= totalQuestions ? 'Finish Level ✓' : 'Next →'}
            </button>
          )}
        </vstack>
      </vstack>
    );
  }

  // ── RENDER: RESULTS ──────────────────────────────────────────────────────
  if (screen === 'results') {
    const pct = Math.round((sessionScore / totalQuestions) * 100);
    const stars = pct >= 90 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
    const msg = pct >= 90 ? 'Outstanding!' : pct >= 60 ? 'Well done!' : 'Keep going!';

    return (
      <vstack height="100%" width="100%" alignment="center middle" padding="large" gap="medium">
        <text size="xxlarge">{pct >= 90 ? '🏆' : pct >= 60 ? '🥈' : '🥉'}</text>
        <text size="xlarge">{stars}</text>
        <text size="large" weight="bold">{msg}</text>
        <text size="medium" color="secondary-plain">
          {sessionScore}/{totalQuestions} correct · {pct}%
        </text>

        <hstack gap="medium">
          <vstack
            alignment="center middle"
            backgroundColor="secondary-background"
            cornerRadius="medium"
            padding="medium"
          >
            <text size="xlarge" weight="bold" color={GOLD}>+{lastXpEarned}</text>
            <text size="xsmall" color="secondary-plain">✨ XP</text>
          </vstack>
          <vstack
            alignment="center middle"
            backgroundColor="secondary-background"
            cornerRadius="medium"
            padding="medium"
          >
            <text size="xlarge" weight="bold" color={GOLD}>Lv.{playerLevel}</text>
            <text size="xsmall" color="secondary-plain">Level</text>
          </vstack>
          <vstack
            alignment="center middle"
            backgroundColor="secondary-background"
            cornerRadius="medium"
            padding="medium"
          >
            <text size="xlarge" weight="bold" color={GOLD}>{completed.length}/6</text>
            <text size="xsmall" color="secondary-plain">Levels</text>
          </vstack>
        </hstack>

        <vstack width="100%" gap="small">
          <button appearance="primary" size="large" onPress={() => handleStartLevel(activeLevelId)}>
            Retry ↺
          </button>
          <button appearance="bordered" size="large" onPress={() => setScreen('levels')}>
            Choose Level
          </button>
          <button appearance="plain" size="medium" onPress={handleLoadLeaderboard}>
            🏆 See Leaderboard
          </button>
        </vstack>
      </vstack>
    );
  }

  // ── RENDER: LEADERBOARD ──────────────────────────────────────────────────
  if (screen === 'leaderboard') {
    const entries: Array<{ member: string; score: number }> = JSON.parse(leaderboardJson);
    const medals = ['🥇', '🥈', '🥉'];

    return (
      <vstack height="100%" width="100%">
        <hstack padding="medium" alignment="middle" gap="medium">
          <button appearance="plain" size="small" onPress={() => setScreen('home')}>← Back</button>
          <text size="large" weight="bold" grow>🏆 Top Players</text>
          <text size="xsmall" color="secondary-plain">u/{username}</text>
        </hstack>

        <vstack padding="medium" gap="small" grow>
          {entries.length === 0 ? (
            <vstack alignment="center middle" grow gap="medium">
              <text size="xxlarge">🏆</text>
              <text size="medium" color="secondary-plain">No scores yet — be the first!</text>
              <button appearance="primary" onPress={() => setScreen('levels')}>
                Start Playing →
              </button>
            </vstack>
          ) : (
            entries.map((entry, i) => (
              <hstack
                key={entry.member}
                backgroundColor={i === 0 ? GOLD + '18' : 'secondary-background'}
                borderColor={i === 0 ? GOLD : undefined}
                border={i === 0 ? 'thin' : 'none'}
                cornerRadius="medium"
                padding="small"
                alignment="middle"
                gap="medium"
              >
                <text size="large" weight="bold">
                  {medals[i] ?? `${i + 1}.`}
                </text>
                <text grow weight={i < 3 ? 'bold' : 'regular'}>
                  u/{entry.member}
                </text>
                <vstack alignment="end">
                  <text size="small" weight="bold" color={GOLD}>
                    ✨ {entry.score} XP
                  </text>
                  <text size="xsmall" color="secondary-plain">
                    Lv.{xpToLevel(entry.score)}
                  </text>
                </vstack>
              </hstack>
            ))
          )}
        </vstack>

        <vstack padding="small">
          <text size="xsmall" color="secondary-plain" alignment="center">
            Global leaderboard · All r/accounting players
          </text>
        </vstack>
      </vstack>
    );
  }

  // Fallback
  return (
    <vstack height="100%" width="100%" alignment="center middle">
      <button onPress={() => setScreen('home')}>← Home</button>
    </vstack>
  );
};

// ── MODERATOR MENU — Creates a game post in the subreddit ──────────────────
Devvit.addMenuItem({
  label: '📒 Create Ledger Quest Post',
  location: 'subreddit',
  forUserType: 'moderator',
  onPress: async (_event, context) => {
    try {
      const subreddit = await context.reddit.getCurrentSubreddit();
      const post = await context.reddit.submitPost({
        title: '📒 Ledger Quest — Learn Accounting by Playing! [Interactive Game]',
        subredditName: subreddit.name,
        preview: LoadingState,
      });
      context.ui.showToast('✓ Ledger Quest post created!');
      context.ui.navigateTo(post);
    } catch (e) {
      context.ui.showToast('Error creating post — check mod permissions.');
    }
  },
});

// ── REGISTER CUSTOM POST TYPE ──────────────────────────────────────────────
Devvit.addCustomPostType({
  name: 'Ledger Quest',
  height: 'tall',
  render: App,
});

export default Devvit;

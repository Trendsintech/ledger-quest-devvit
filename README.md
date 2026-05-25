# 📒 Ledger Quest — Devvit App

An interactive accounting learning game built for Reddit's Developer Platform (Devvit).
Players learn debits, credits, financial statements, ratios, and journal entries — directly inside Reddit posts.

---

## 🚀 Setup & Deploy

### Prerequisites
- Node.js 18+
- Reddit account
- Devvit CLI

### Install & Run

```bash
# 1. Install Devvit CLI
npm install -g devvit

# 2. Log in to your Reddit account
devvit login

# 3. Install dependencies
cd LedgerQuestDevvit
npm install

# 4. Playtest locally (creates a test subreddit)
devvit playtest

# 5. Upload to Reddit App Directory
devvit upload
```

### Creating a Game Post

Once the app is installed on a subreddit:
1. Go to your subreddit as a moderator
2. Click the **three-dot menu** (⋯) or the **Mod Tools**
3. Select **📒 Create Ledger Quest Post**
4. The interactive game appears as a pinned post

---

## 💰 Monetization Paths

### 1. Reddit Developer Fund (primary)
Reddit pays developers from a shared fund based on **Daily Active Users (DAU)**.
- Threshold: ~500 unique users/day to qualify
- Target subreddits: r/accounting (500k), r/CPA (180k), r/personalfinance (20M), r/college
- Post in study communities during exam season (April, November CPA exam windows)
- **Estimated: $500–$2,500/month** once established

### 2. Reddit Contributor Program
Top-performing posts in large subreddits earn a share of Reddit's ad revenue.
- Post the game to r/accounting and r/learnprogramming
- If it trends/goes viral, significant payout potential
- No action required — automatic if content performs

### 3. Educator/Subreddit Licensing
Reach out directly to:
- Subreddit mods of r/Accounting — offer exclusive "powered by" credit
- CPA study communities (r/CPA, r/cpaexamcandidates)
- Community college accounting subreddits
- Charge $100–500/semester for branded install with custom question sets

### 4. Sponsored Question Packs
Accounting software companies (QuickBooks, Xero, Sage) pay for:
- "Sponsored by QuickBooks" level packs
- Custom questions that feature their product terminology
- Rate: $500–2,000 per sponsored level pack

### 5. Reddit Gold Integration (future)
Reddit is rolling out in-app purchases for Devvit apps.
When available, gate Speed Blitz or a daily challenge behind Reddit Gold spend.

---

## 📊 Growth Strategy

**Week 1:** Post to r/accounting with "I built an accounting game you can play without leaving Reddit"
**Week 2:** Cross-post to r/learnprogramming, r/sideprojects, r/webdev  
**Week 3:** DM moderators of CPA prep subreddits to install
**Month 2:** Reach out to accounting professors — free classroom tool

---

## 🏗 Architecture

| Component | Technology |
|-----------|-----------|
| Game UI | Devvit JSX (React-like) |
| State | Devvit `useState` (async initializer) |
| Persistence | Redis (via Devvit KV store) |
| Leaderboard | Redis sorted set (`zAdd` / `zRange`) |
| Auth | Reddit OAuth (built into Devvit) |
| Hosting | Reddit's infrastructure (free) |

### Redis Key Schema
```
lq:user:{userId}           → hash { xp, coins, completed }
lq:global_leaderboard      → sorted set { member: username, score: xp }
```

---

## 🧩 Adding New Content

Add questions to the `LEVELS` array in `src/main.tsx`:

```typescript
{
  display: 'Your account name or scenario here',
  subtitle: 'The question prompt',
  options: ['Option A', 'Option B', 'Option C', 'Option D'],
  answer: 'Option A',
  tip: 'Explanation shown after answering',
}
```

All levels support 2-choice (flip) and 4-choice (multiple choice) formats automatically.

---

## 📝 License
BSD 3-Clause — free to use, modify, and distribute with attribution.

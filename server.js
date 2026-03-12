const express = require('express');
const fetch = require('node-fetch');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── CONFIG ──────────────────────────────────────────────────────────────────
const PASSWORD = process.env.PORTFOLIO_PASSWORD || 'jordan2024';
const SESSION_SECRET = process.env.SESSION_SECRET || 'portfolio-secret-key-change-me';

// ── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 } // stay logged in 7 days
}));

// ── AUTH MIDDLEWARE ──────────────────────────────────────────────────────────
function requireAuth(req, res, next) {
  if (req.session.authenticated) return next();
  res.redirect('/login');
}

// ── LOGIN ROUTES ─────────────────────────────────────────────────────────────
app.get('/login', (req, res) => {
  if (req.session.authenticated) return res.redirect('/');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Portfolio — Login</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body {
  background:#0a0a0f;
  font-family:'Outfit',sans-serif;
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
}
body::before {
  content:'';
  position:fixed;
  inset:0;
  background:radial-gradient(ellipse at 30% 40%,rgba(99,102,241,0.08) 0%,transparent 60%),
             radial-gradient(ellipse at 70% 60%,rgba(16,185,129,0.06) 0%,transparent 60%);
  pointer-events:none;
}
.box {
  position:relative;
  background:#0f172a;
  border:1px solid #1e293b;
  border-radius:20px;
  padding:48px 40px;
  width:100%;
  max-width:400px;
  text-align:center;
}
.logo { font-size:28px; font-weight:800; color:#e2e8f0; margin-bottom:6px; }
.logo span { color:#10b981; }
.sub { font-size:13px; color:#475569; margin-bottom:36px; }
.error {
  background:rgba(239,68,68,0.1);
  border:1px solid rgba(239,68,68,0.2);
  color:#ef4444;
  border-radius:8px;
  padding:10px;
  font-size:13px;
  margin-bottom:20px;
}
label { display:block; text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:2px; color:#475569; margin-bottom:8px; }
input[type=password] {
  width:100%;
  background:#0a0a0f;
  border:1px solid #1e293b;
  border-radius:10px;
  padding:14px 16px;
  font-family:'Outfit',sans-serif;
  font-size:15px;
  color:#e2e8f0;
  outline:none;
  transition:border-color 0.2s;
  margin-bottom:20px;
}
input[type=password]:focus { border-color:#10b981; }
button {
  width:100%;
  background:#10b981;
  color:#000;
  border:none;
  border-radius:10px;
  padding:14px;
  font-family:'Outfit',sans-serif;
  font-size:15px;
  font-weight:700;
  cursor:pointer;
  transition:opacity 0.15s;
}
button:hover { opacity:0.9; }
.lock { font-size:40px; margin-bottom:20px; }
</style>
</head>
<body>
<div class="box">
  <div class="lock">🔒</div>
  <div class="logo">My <span>Portfolio</span></div>
  <div class="sub">Private access only</div>
  ${req.query.error ? '<div class="error">Wrong password. Try again.</div>' : ''}
  <form method="POST" action="/login">
    <label>Password</label>
    <input type="password" name="password" placeholder="Enter your password" autofocus>
    <button type="submit">Enter →</button>
  </form>
</div>
</body>
</html>`);
});

app.post('/login', (req, res) => {
  if (req.body.password === PASSWORD) {
    req.session.authenticated = true;
    res.redirect('/');
  } else {
    res.redirect('/login?error=1');
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

// ── PRICE PROXY API ──────────────────────────────────────────────────────────
app.get('/api/prices', requireAuth, async (req, res) => {
  const symbols = 'ABBV,GOOGL,AMZN,AAPL,CAT,LLY,GAME,MSFT,NVDA,PANW,TSLA,SPCE';
  try {
    const response = await fetch(
      `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbols}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json',
        }
      }
    );
    if (!response.ok) throw new Error(`Yahoo returned ${response.status}`);
    const data = await response.json();
    const quotes = data.quoteResponse?.result || [];

    const prices = {};
    quotes.forEach(q => {
      prices[q.symbol] = {
        price: q.regularMarketPrice,
        previousClose: q.regularMarketPreviousClose,
        change: q.regularMarketChange,
        changePercent: q.regularMarketChangePercent,
        marketState: q.marketState,
      };
    });

    res.json({ success: true, prices, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('Price fetch error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── SERVE FRONTEND ───────────────────────────────────────────────────────────
app.get('/', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Portfolio tracker running on http://localhost:${PORT}`);
  console.log(`🔒 Password: ${PASSWORD}`);
});

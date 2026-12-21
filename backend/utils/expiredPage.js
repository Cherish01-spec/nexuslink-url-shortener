/**
 * Minimal scrapbook-themed HTML 404 page returned for expired or nonexistent short links.
 * Never reveals internal database details or original destination URLs.
 */
function renderExpiredPage(homeUrl = '/') {
    const safeHome = String(homeUrl).replace(/["'<>]/g, '');
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>Snip! This link is gone. — NexusLink</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background: radial-gradient(circle at 20% 20%, #3d6fc4 0%, #315ead 45%, #172d4d 100%);
      color: #242424;
    }
    .card {
      position: relative;
      max-width: 480px;
      width: 100%;
      background: #f5f0e6;
      border: 2.5px solid #242424;
      border-radius: 12px 15px 11px 14px / 14px 11px 15px 12px;
      padding: 40px 32px 34px;
      text-align: center;
      box-shadow: -6px 8px 0 #c8ad8a, 8px 10px 0 #83abc5, 0 18px 34px rgba(10, 22, 42, 0.35);
    }
    .tape {
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%) rotate(-3deg);
      width: 78px;
      height: 22px;
      background: rgba(245, 236, 215, 0.85);
      border-left: 1px dashed rgba(166, 140, 96, 0.5);
      border-right: 1px dashed rgba(166, 140, 96, 0.5);
    }
    h1 {
      font-family: 'Fraunces', Georgia, serif;
      font-size: clamp(28px, 5vw, 36px);
      font-weight: 800;
      color: #172d4d;
      margin-bottom: 12px;
      line-height: 1.15;
    }
    p {
      font-size: 15px;
      line-height: 1.6;
      color: #4a453e;
      margin-bottom: 26px;
    }
    a.btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #f4c542;
      color: #242424;
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
      padding: 12px 24px;
      border: 2px solid #242424;
      border-radius: 6px 8px 7px 9px / 8px 6px 9px 7px;
      box-shadow: 0 3px 0 #be8c0c, 2px 6px 12px rgba(16, 32, 56, 0.25);
      transition: transform 140ms ease, box-shadow 140ms ease;
    }
    a.btn:hover { transform: translateY(-2px); box-shadow: 0 5px 0 #be8c0c, 3px 10px 18px rgba(16, 32, 56, 0.28); }
    a.btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #be8c0c; }
  </style>
</head>
<body>
  <main class="card">
    <span class="tape" aria-hidden="true"></span>
    <h1>Snip! This link is gone.</h1>
    <p>NexusLink links are valid for 24 hours. Check the address or ask for a fresh link.</p>
    <a class="btn" href="${safeHome}">Create a new link</a>
  </main>
</body>
</html>`;
}

module.exports = { renderExpiredPage };

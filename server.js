const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

const loginPage = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>Practice Test Login (Local)</title>
  <style>
    body { font-family:sans-serif; max-width:600px; margin:40px auto; }
    .container { border:1px solid #ddd; padding:20px; border-radius:8px; }
    #error { color:#b00020; margin-top:12px; }
    .hidden { display:none; }
    button { padding:8px 14px; }
    label { display:block; margin-top:12px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Test login page</h1>
    <form method="POST" action="/practice-test-login">
      <label>Username
        <input id="username" name="username" type="text" autocomplete="off"/>
      </label>
      <label>Password
        <input id="password" name="password" type="password" autocomplete="off"/>
      </label>
      <button id="submit" type="submit">Submit</button>
      <div id="error" class="hidden"></div>
    </form>
  </div>
  <script>
    const params = new URLSearchParams(window.location.search);
    const err = params.get("error");
    if (err) {
      const el = document.getElementById("error");
      el.textContent = err;
      el.classList.remove("hidden");
    }
  </script>
</body>
</html>
`;

const successPage = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>Logged In</title>
</head>
<body>
  <h1 class="post-title">Logged In Successfully</h1>
  <p>Welcome, student!</p>
</body>
</html>
`;

app.get('/practice-test-login', (req, res) => {
  res.type('html').send(loginPage);
});

app.post('/practice-test-login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'student' && password === 'Password123') {
    return res.type('html').send(successPage);
  }
  const msg = (!username && !password)
    ? 'Your username and password are invalid!'
    : (username !== 'student')
      ? 'Your username is invalid!'
      : 'Your password is invalid!';
  return res.redirect('/practice-test-login?error=' + encodeURIComponent(msg));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Local practice site running at http://localhost:${PORT}/practice-test-login`);
});

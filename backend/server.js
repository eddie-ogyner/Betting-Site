const express = require("express");
const cors = require("cors");

console.log("RUNNING FILE:", __filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Log every incoming request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

const users = [];

const loans = [
  {
    id: 1,
    userId: 1,
    loanBal: 500,
    accountBal: 32,
    status: "approved"
  }
];

app.get("/", (req, res) => {
  res.send("backend is running!");
});

app.get("/api/loans", (req, res) => {
  console.log("Returning loans:", loans);
  res.status(200).json(loans);
});

app.post("/api/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required."
    });
  }

  const newUser = {
    id: users.length + 1,
    username,
    password
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created!",
    user: newUser
  });
});

// Must remain after all valid routes
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`Loans endpoint: http://localhost:${PORT}/api/loans`);
});

import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { users } from './data.js';

const app = express();
const PORT = 3000;
const SECRET = 'geheimetokenzin';

app.use(cors());
app.use(express.json());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET,
    { expiresIn: '1h' }
  );
  res.json({ token });
});

app.get('/protected', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    res.json({ message: `Welcome ${decoded.username}! You have role: ${decoded.role}.` });
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
});

/* 2 */
app.get('/admin', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    /* 3 */
    if (decoded.role !== 'admin') return res.status(403).json({ message: 'Admins only!' });
    /* 4 */
    res.json({ message: `Hello Admin ${decoded.username}, secret stuff here.` });
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
});

app.get('/profile',(req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
  const token = authHeader.split(' ')[1];
  try {
   const decoded = jwt.verify(token, SECRET);
    res.json({ message: `Welcome ${decoded.username}! You have role: ${decoded.role}.` });
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

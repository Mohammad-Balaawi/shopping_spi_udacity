import dotenv from 'dotenv';
import express from 'express';
import router from './routes/index.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api', router);

app.get('/', (_req, res) => res.send('Shopping API running'));

const PORT = parseInt(process.env.PORT || '3000', 10);
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

export default app;
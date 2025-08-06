import express from 'express';
// import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 5000;

// app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'good good',
    timestamp: new Date().toLocaleString(),
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message,
  });
  next;
});

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}.`);
  console.log(
    `Health check is available at http://localhost:${PORT}/api/health`
  );
});

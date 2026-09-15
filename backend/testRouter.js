const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoutes);

app.listen(5050, () => console.log('Test router listening on 5050'));

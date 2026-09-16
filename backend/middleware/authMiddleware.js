const path = require('path');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('JWT_SECRET not set in environment');
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    const decoded = jwt.verify(token, secret);

    // Support tokens that store the id either as userId or id
    const userId = decoded.userId || decoded.id || (decoded.user && decoded.user.id);
    if (!userId) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = userId;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

module.exports = authMiddleware;

const express = require('express');
const router = express.Router();
const { handleIncoming } = require('../bot/handler');

router.post('/incoming', async (req, res) => {
  const { text, sessionId } = req.body;
  if (!text) return res.status(400).json({ error: 'Missing text' });
  const payload = { sender: { phoneNumber: sessionId || 'WEB_USER' }, message: { text } };
  try { const response = await handleIncoming(payload); res.json(response); } 
  catch (err) { console.error('[WEB-DEMO]', err.message); res.status(500).json({ error: 'Bot processing failed' }); }
});

module.exports = router;

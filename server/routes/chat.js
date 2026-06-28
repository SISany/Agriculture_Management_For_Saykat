const express = require('express');
const router = express.Router();
const { sendMessage, getConversations, getMessages, getUnreadCount } = require('../controllers/chatController');
const { auth } = require('../middleware/auth');

router.post('/send', auth, sendMessage);
router.get('/conversations', auth, getConversations);
router.get('/unread', auth, getUnreadCount);
router.get('/:userId', auth, getMessages);

module.exports = router;

const { fetchChatroomMessages, fetchChatrooms, sendMessage, findChatroom, createChatroom, fetchUnreadCount } = require('../model/messageModel');

// fetch chatrooms for a user, used in the frontend to display chatrooms
const fetchChatroomsByUser = async (req, res) => {
    const username = req.body.username;
    const messages = await fetchChatrooms(username);
    if (!messages) {
        res.status(400).send('no messages found');
    } else {
        res.status(200).send(messages);
    }
}

// fetch messages for a chatroom, used in the frontend to display chatroom messages
const fetchChatroomMsgs = async (req, res) => {
    const { chatroomId } = req.body;

    try {
        const result = await fetchChatroomMessages(chatroomId);
        if (result.success) {
            res.status(200).send(result.messages);
        } else {
            res.status(400).send(result.message);
        }
    } catch (error) {
        res.status(500).send('error' + error);
    }
}

// send message to a user, saves message to database
const sendMessageToUser = async (req, res) => {
    const { username: sender } = req.user;
    const { receiver, related_item, message } = req.body;
    try {
        const result = await sendMessage(sender, receiver, related_item, message);
        if (result.success) {
            res.status(201).send(result.message);
        } else {
            res.status(400).send(result.message);
        }
    } catch (error) {
        res.status(500).send('error: ' + error);
        console.log(error, " in userController")
    }
}

// start chat with a user, creates a chatroom if chatroom between participants doesn't already exist
const startChat = async (req, res) => {
    try {
        const { sender, title, related_item, receiver, message } = req.body.chatMessage;

        let chatroom = await createChatroom(title, [sender, receiver], related_item);

        if (!chatroom) {
            return res.status(400).send('Error creating chatroom');
        }

        res.status(201).send({ roomId: chatroom._id });
    } catch (error) {
        console.error('Error in startChat:', error);
        res.status(500).send('Internal server error');
    }
};

// fetch unread messages count for a user
const fetchUnreadMessages = async (req, res) => {
    const { username } = req.user;
    try {
        const result = await fetchUnreadCount(username);
        if (result.success) {
            res.status(200).send({ unreadCount: result.unreadCount });
        } else {
            res.status(400).send({ message: result.message || 'Error fetching unread messages' });
        }
    } catch (error) {
        console.error('Error in fetchUnreadMessages:', error);
        res.sendStatus(500);
    }
};


module.exports = { fetchChatroomMsgs, fetchChatroomsByUser, sendMessageToUser, startChat, fetchUnreadMessages };

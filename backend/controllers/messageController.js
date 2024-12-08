const { fetchChatroomMessages, fetchChatrooms, sendMessage, findChatroom, createChatroom, fetchUnreadCount } = require('../model/messageModel');

const fetchChatroomsByUser = async (req, res) => {
    const username = req.body.username;
    const messages = await fetchChatrooms(username);
    if (!messages) {
        res.status(400).send('no messages found');
    } else {
        res.status(200).send(messages);
    }
}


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

const startChat = async (req, res) => {
    try {
        const { username: sender } = req.user;
        const { title, related_item, receiver, message } = req.body.chatMessage;

        let chatroom = await createChatroom(title, [sender, receiver], related_item);
        
        if (!chatroom) {
            return res.status(400).send('Error creating chatroom');
        }

        const result = await sendMessage(sender, receiver, related_item, message);
        if (!result.success) {
            return res.status(500).send('Error sending message');
        }

        res.status(201).send({ chatroomId: chatroom._id });
    } catch (error) {
        console.error('Error in startChat:', error);
        res.status(500).send('Internal server error');
    }
};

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

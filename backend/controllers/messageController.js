const { fetchChatroomMessages, fetchChatrooms, sendMessage } = require('../model/messageModel');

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

module.exports = { fetchChatroomMsgs, fetchChatroomsByUser, sendMessageToUser };

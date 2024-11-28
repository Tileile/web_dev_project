const { fetchChatroomMessages } = require('../model/messageModel');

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

module.exports = { fetchChatroomMsgs };

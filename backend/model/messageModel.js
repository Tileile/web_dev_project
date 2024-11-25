const mongoose = require('mongoose');
const { User } = require('./user');

const messageSchema = new mongoose.Schema({
    sender: { type: String, ref: 'User' },
    receiver: { type: String, ref: 'User' },
    message: { type: String, required: true },
    time_created: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

const conversationSchema = new mongoose.Schema({
    title: { type: String, required: true },
    participants: [{ type: String, ref: 'User' }],
    related_item : {type: mongoose.Schema.Types.ObjectId, ref: 'Item'},
    messages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }]
});

const Conversation = mongoose.model('Conversation', conversationSchema);

async function findOrCreateConversation(title, participants, related_item) {
    let conversation = await Conversation.findOne({participants: { $all: participants }, related_item: related_item}).exec();

    if (!conversation) {
        conversation = new Conversation({ title: title, participants: participants, related_item: related_item });
        await conversation.save();
    }

    return conversation;
}

async function sendMessage(sender, receiver, related_item, message) {
    const senderUser = await User.findOne({ username: sender });
    const receiverUser = await User.findOne({ username: receiver });

    if (!senderUser || !receiverUser) {
        return { success: false, message: 'Sender or receiver not found' };
    }

    const participants = [senderUser.username, receiverUser.username];
    const title = "Conversation between " + sender + " and " + receiver;
    const conversation = await findOrCreateConversation(title, participants, related_item);

    const messageContent = new Message({
        message, 
        sender: senderUser.username,
        sender_id: senderUser._id,
    });

    conversation.messages.push(messageContent);
    await conversation.save();
    await messageContent.save();

    return { success: true, message: 'Message sent' };
}

async function fetchConversations(username) {
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success : false, message: 'User not found' };
    }

    const conversations = await Conversation.find({ participants: user.username }).populate('messages').exec();
    return conversations;
}

module.exports = { sendMessage, findOrCreateConversation, fetchConversations, Message, Conversation };
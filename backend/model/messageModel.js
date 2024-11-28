const mongoose = require('mongoose');
const { User } = require('./user');

const messageSchema = new mongoose.Schema({
    sender: { type: String, ref: 'User' },
    receiver: { type: String, ref: 'User' },
    message: { type: String, required: true },
    time_created: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

const chatroomSchema = new mongoose.Schema({
    title: { type: String, required: true },
    participants: [{ type: String, ref: 'User' }],
    related_item : {type: mongoose.Schema.Types.ObjectId, ref: 'Item'},
    messages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }]
});

const Chatroom = mongoose.model('Chatroom', chatroomSchema);

async function findOrCreateChatroom(title, participants, related_item) {
    let chatroom = await Chatroom.findOne({participants: { $all: participants }, related_item: related_item}).exec();

    if (!chatroom) {
        chatroom = new Chatroom({ title: title, participants: participants, related_item: related_item });
        await chatroom.save();
    }

    return chatroom;
}

async function sendMessage(sender, receiver, related_item, message) {
    const senderUser = await User.findOne({ username: sender });
    const receiverUser = await User.findOne({ username: receiver });

    if (!senderUser || !receiverUser) {
        return { success: false, message: 'Sender or receiver not found' };
    }

    const participants = [senderUser.username, receiverUser.username];
    const title = "Chat between " + sender + " and " + receiver;
    const chatroom = await findOrCreateChatroom(title, participants, related_item);

    const messageContent = new Message({
        message, 
        sender: senderUser.username,
        sender_id: senderUser._id,
    });

    chatroom.messages.push(messageContent);
    await chatroom.save();
    await messageContent.save();

    return { success: true, message: 'Message sent' };
}

async function fetchChatrooms(username) {
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success : false, message: 'User not found' };
    }

    const chatrooms = await Chatroom.find({ participants: user.username }, { messages: 0 }).exec();

    console.log(chatrooms);

    return {
        success: true,
        chatrooms: chatrooms.map(chatroom => ({
            id: chatroom._id,
            title: chatroom.title,
            participants: chatroom.participants,
            related_item: chatroom.related_item
        }))
    };
}

async function fetchChatroomMessages(chatroomId) {
    const chatroom = await Chatroom.findOne({ _id: chatroomId });

    if (!chatroom) {
        return { success: false, message: 'Chatroom not found' };
    }
    try {
        const messages = await Message.find({ _id: { $in: chatroom.messages } }).exec();
        return { success: true, messages: messages };
    } catch (error) {
        return { success: false, message: error };
    }

}

module.exports = { sendMessage, findOrCreateChatroom, fetchChatrooms, fetchChatroomMessages, Message, Chatroom };
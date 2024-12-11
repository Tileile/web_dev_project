const mongoose = require('mongoose');
const { User } = require('./user');

const messageSchema = new mongoose.Schema({
    sender: { type: String, ref: 'User' },
    receiver: { type: String, ref: 'User' },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    time_created: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

const chatroomSchema = new mongoose.Schema({
    title: { type: String, required: true },
    participants: [{ type: String, ref: 'User' }],
    related_item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    messages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }]
});

const Chatroom = mongoose.model('Chatroom', chatroomSchema);

// find chatroom

async function findChatroom(participants) {
    let chatroom = await Chatroom.findOne({ participants: { $all: participants } }).exec();

    if (!chatroom) {
        console.log('Chatroom not found');
        return null;
    }

    return chatroom;
}

// create chatroom, used in the frontend to create chatrooms between users if a room between the users does not already exist

async function createChatroom(title, participants, related_item) {
    let chatroomCheck = await findChatroom(participants);

    if (chatroomCheck && chatroomCheck.success !== false) {
        let updatedChatroom = await editChatroom(chatroomCheck, title, related_item);
        return updatedChatroom;
    } else {
        console.log('creatring chatroom');
        let chatroom = new Chatroom({ title: title, participants: participants, related_item: related_item });
        try {
            await chatroom.save();
            return chatroom;
        } catch (error) {
            return { success: false, message: 'Error creating chatroom' };
        }
    }
}

// edit the chatroom title and related item, used in the frontend to change chatroom subjects

async function editChatroom(chatroom, title, related_item) {
    let newTitle = title;
    try {
        chatroom.title = newTitle;
        chatroom.related_item = related_item;
        chatroom.save();
        return chatroom;
    } catch (error) {
        return { success: false, message: error };
    }
}

// flag all chatroom messages read, used in front-end to mark all messages as read when entering a chatroom

async function flagChatroomRead(chatroomId, username) {
    let chatroom = await Chatroom.findOne({ _id: chatroomId });
    if (!chatroom) {
        console.log('Chatroom not found');
        return { success: false, message: 'Chatroom not found' };
    } else {
        await Message.updateMany(
            {
                _id: { $in: chatroom.messages },
                read: false,
                sender: { $ne: username }
            },
            {
                $set: { read: true }
            }
        );
        return { success: true, message: 'Chatroom read' };
    }
}

// flag message as read, updates the message in the database to be read

async function flagMessageRead(messageId, username) {
    let message = await Message.findById(messageId);
    if (!message) {
        return { success: false, message: 'Message not found' };
    } else {
        try {
            if(message.sender !== username) {
            message.read = true;
            message.save();
            return { success: true, message: 'Message read' };
            }
        } catch (error) {
            return { success: false, message: error };
        }
    }
}

// send system message to a chatroom, used to let users know of changed conversation subjects

async function sendSystemMessage(participants, related_item, message) {
    try {
        const receiver = await User.findOne({ username: participants[1] });
        const sender = await User.findOne({ username: participants[0] });
        if (!sender) {
            console.error('Sender not found');
            return { success: false, message: 'Sender not found' };
        }
        if (!receiver) {
            console.error('Receiver not found');
            return { success: false, message: 'Receiver not found' };
        }
        const chatroom = await findChatroom(participants);
        if (!chatroom) {
            console.error('Chatroom not found');
            return { success: false, message: 'Chatroom not found' };
        }

        const messageContent = new Message({
            message,
            sender: 'system',
        });

        if (!chatroom.messages) {
            chatroom.messages = [];
        }

        chatroom.messages.push(messageContent._id);
        await chatroom.save();
        await messageContent.save();

        console.log('System message sent: ' + message);

        return { success: true, message: 'System message sent' };
    } catch (error) {
        console.error('Error sending system message:', error);
        return { success: false, message: error };
    }
}

// send message to a chatroom used to save messages to the database

async function sendMessage(sender, receiver, related_item, message) {
    const senderUser = await User.findOne({ username: sender });
    const receiverUser = await User.findOne({ username: receiver });

    if (!senderUser || !receiverUser) {
        return { success: false, message: 'Sender or receiver not found' };
    }

    const participants = [senderUser.username, receiverUser.username];
    const chatroom = await findChatroom(participants, related_item);

    if (!chatroom) {
        return { success: false, message: 'Chatroom not found' };
    }

    const messageContent = new Message({
        message,
        sender: senderUser.username,
        sender_id: senderUser._id,
    });

    if (!chatroom.messages) {
        chatroom.messages = [];
    }

    chatroom.messages.push(messageContent._id);
    await chatroom.save();
    await messageContent.save();

    console.log('Message sent: ' + message);

    return { success: true, message: 'Message sent' };
}

// fetch chatrooms for a user, used in the frontend to display chatrooms

async function fetchChatrooms(username) {
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success: false, message: 'User not found' };
    }

    const chatrooms = await Chatroom.find({ participants: user.username }, { messages: 0 }).exec();

    return {
        success: true,
        chatrooms: chatrooms
    };
}

// fetch messages for a chatroom, used in the frontend to display chatroom messages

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

// fetch unread messages count for a user, used in the frontend to display unread message count

async function fetchUnreadCount(username) {
    let unreadCount = 0;
    const user = await User.findOne({ username: username });

    if (!user) {
        return { success: false, message: 'User not found' };
    }

    const chatrooms = await Chatroom.find({ participants: user.username }).exec();
    for (const chatroom of chatrooms) {
        const unreadMessages = await Message.find({
            _id: { $in: chatroom.messages },
            read: false,
            sender: { $ne: user.username }
        }).exec();
        unreadCount += unreadMessages.length;
    }

    return { success: true, unreadCount: unreadCount };
}


module.exports = { sendSystemMessage, sendMessage, findChatroom, createChatroom, fetchChatrooms, fetchChatroomMessages, flagMessageRead, flagChatroomRead, fetchUnreadCount, Message, Chatroom };
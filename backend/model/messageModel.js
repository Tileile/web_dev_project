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
    related_item : {type: mongoose.Schema.Types.ObjectId, ref: 'Item'},
    messages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Message' }]
});

const Chatroom = mongoose.model('Chatroom', chatroomSchema);

async function findChatroom(participants) {
    let chatroom = await Chatroom.findOne({ participants: { $all: participants } }).exec();

    if (!chatroom) {
        return { success: false, message: 'Chatroom not found' };
    }

    return chatroom;
}

async function createChatroom(title, participants, related_item) {
    let chatroomCheck = await findChatroom(participants);

    if (chatroomCheck && chatroomCheck.success !== false) {
        let updatedChatroom = await editChatroom(chatroomCheck, title, related_item);
        return updatedChatroom; 
    } else {
        let chatroom = new Chatroom({title: title, participants: participants, related_item: related_item});
        try {
            await chatroom.save();
            return chatroom;
        } catch (error) {
            return { success: false, message: 'Error creating chatroom' };
        }
    }
}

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

async function flagChatroomRead(chatroomId, username) {
    console.log('flagChatroomRead called');
    let chatroom = await Chatroom.findOne({ _id: chatroomId });
    if (!chatroom) {
        console.log('Chatroom not found');
        return { success: false, message: 'Chatroom not found' };
    } else {
        for (const messageId of chatroom.messages) {
            flagMessageRead(messageId, username);
            console.log('flagging message read');
        }
        return { success: true, message: 'Chatroom read' };
    }
}

async function flagMessageRead(messageId, username) {
    let message = await Message.findById(messageId);
    console.log('message:', message);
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
    

async function sendMessage(sender, receiver, related_item, message) {
    const senderUser = await User.findOne({ username: sender });
    const receiverUser = await User.findOne({ username: receiver });

    if (!senderUser || !receiverUser) {
        return { success: false, message: 'Sender or receiver not found' };
    }

    const participants = [senderUser.username, receiverUser.username];
    const chatroom = await findChatroom(participants, related_item);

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
        chatrooms: chatrooms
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
        console.log('unreadMessages:', unreadMessages);
        unreadCount += unreadMessages.length;
        console.log('unreadCount:', unreadCount);
    }

    return { success: true, unreadCount: unreadCount };
}


module.exports = { sendMessage, findChatroom, createChatroom, fetchChatrooms, fetchChatroomMessages, flagMessageRead, flagChatroomRead, fetchUnreadCount, Message, Chatroom };
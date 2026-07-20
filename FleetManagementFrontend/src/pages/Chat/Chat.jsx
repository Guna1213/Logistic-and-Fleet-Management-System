import { useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import ChatWindow from "../../components/Chat/ChatWindow";
import ChatInput from "../../components/Chat/ChatInput";
import SuggestedQuestions from "../../components/Chat/SuggestedQuestions";

import { askChatbot } from "../../services/chatService";

function Chat() {

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hello 👋 I am your Fleet AI Assistant."
        }
    ]);

    const sendMessage = async (text) => {

        setMessages((prev) => [
            ...prev,
            {
                sender: "user",
                text
            }
        ]);

        const result = await askChatbot(text);

        setMessages((prev) => [
            ...prev,
            {
                sender: "bot",
                text: result.reply
            }
        ]);

    };

    return (

        <DashboardLayout>

            <h1 className="text-4xl font-bold mb-6">
                🤖 Fleet AI Assistant
            </h1>

            <SuggestedQuestions
                onSelect={sendMessage}
            />

            <ChatWindow
                messages={messages}
            />

            <ChatInput
                onSend={sendMessage}
            />

        </DashboardLayout>

    );

}

export default Chat;
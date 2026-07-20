import { useState } from "react";

function ChatInput({ onSend }) {

    const [text, setText] = useState("");

    const send = () => {

        if (!text.trim())
            return;

        onSend(text);

        setText("");

    };

    return (

        <div className="flex gap-3 mt-4">

            <input
                className="border rounded-lg flex-1 px-4 py-3"
                value={text}
                placeholder="Ask Fleet AI..."
                onChange={(e) =>
                    setText(e.target.value)
                }
                onKeyDown={(e) =>
                    e.key === "Enter" && send()
                }
            />

            <button
                onClick={send}
                className="bg-blue-600 text-white px-6 rounded-lg"
            >
                Send
            </button>

        </div>

    );

}

export default ChatInput;
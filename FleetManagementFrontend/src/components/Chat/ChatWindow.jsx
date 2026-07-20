import MessageBubble from "./MessageBubble";

function ChatWindow({ messages }) {

    return (

        <div className="h-[500px] overflow-y-auto border rounded-lg p-4 bg-gray-50">

            {

                messages.map((message, index) => (

                    <MessageBubble
                        key={index}
                        message={message}
                    />

                ))

            }

        </div>

    );

}

export default ChatWindow;
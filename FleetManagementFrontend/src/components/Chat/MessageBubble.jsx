function MessageBubble({ message }) {

    return (

        <div
            className={`mb-4 flex ${
                message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
            }`}
        >

            <div
                className={`px-4 py-3 rounded-xl max-w-md shadow ${
                    message.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-black"
                }`}
            >
                {message.text}
            </div>

        </div>

    );

}

export default MessageBubble;
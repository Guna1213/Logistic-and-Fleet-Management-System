function SuggestedQuestions({ onSelect }) {

    const questions = [

        "How many vehicles?",

        "How many drivers?",

        "Pending deliveries",

        "Dashboard summary"

    ];

    return (

        <div className="flex gap-3 flex-wrap mb-6">

            {

                questions.map((question, index) => (

                    <button
                        key={index}
                        onClick={() => onSelect(question)}
                        className="bg-gray-200 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-full"
                    >
                        {question}
                    </button>

                ))

            }

        </div>

    );

}

export default SuggestedQuestions;
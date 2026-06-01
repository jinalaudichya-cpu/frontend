import { useState } from "react";

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = async () => {

    try {

      const res = await fetch(
        `http://127.0.0.1:8000/ask?q=${question}`
      );

      const data = await res.json();

      console.log(data);

      setAnswer(data.answer);

    } catch (error) {

      console.log(error);

      setAnswer("Error connecting backend");

    }
  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>AI Research Assistant</h1>

      <input
        type="text"
        placeholder="Ask anything..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "300px",
          padding: "10px"
        }}
      />

      <button
        onClick={askAI}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Ask AI
      </button>

      <h3>Answer:</h3>

      <p>{answer}</p>

    </div>
  );
}

export default App;

import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/ask";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async (event) => {
    event.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await axios.post(API_URL, {
        question: question,
      });

      setAnswer(response.data.answer || "No answer received.");
    } catch (err) {
      setError("Error while fetching response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Spring AI Chatbot</h1>

        <form onSubmit={handleAsk} style={styles.form}>
          <label style={styles.label}>Ask a question:</label>
          <textarea
            style={styles.textarea}
            rows="3"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder='e.g. "What is the capital of India?"'
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Thinking..." : "Ask"}
          </button>
        </form>

        {error && <div style={styles.errorBox}>{error}</div>}

        {answer && (
          <div style={styles.answerBox}>
            <strong>Answer:</strong>
            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#f0f8ff",
    height: "100vh",                 // full height
    display: "flex",                 // flexbox
    justifyContent: "center",        // horizontal center
    alignItems: "center",            // vertical center
    padding: "20px",
  },
  container: {
    width: "100%",
    maxWidth: "650px",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#1e88e5",
    fontSize: "28px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  label: {
    fontWeight: "bold",
    color: "#1e88e5",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #90caf9",
    outlineColor: "#1e88e5",
  },
  button: {
    padding: "12px",
    backgroundColor: "#1e88e5",
    color: "white",
    fontSize: "18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  answerBox: {
    marginTop: "20px",
    padding: "20px",
    backgroundColor: "#e3f2fd",
    borderRadius: "6px",
    border: "1px solid #bbdefb",
  },
  errorBox: {
    marginTop: "20px",
    padding: "20px",
    backgroundColor: "#ffebee",
    borderRadius: "6px",
    border: "1px solid #ffcdd2",
    color: "#c62828",
  },
};

export default App;

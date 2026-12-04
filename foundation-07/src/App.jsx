import { useState, useEffect } from "react";
import "./App.css";

const API_URL =
  "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/quotes/quote/random";

function App() {
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState("idle");
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    if (clicks === 0) return;

    const controller = new AbortController();

    async function loadQuote() {
      try {
        setStatus("loading");
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error("Response not ok");
        const json = await response.json();
        setQuote(json.data);
        setHistory((prev) => [json.data, ...prev]);
        setStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      }
    }

    loadQuote();

    return () => controller.abort();
  }, [clicks]);

  return (
    <div>
      <h1>Random Quote</h1>
      <button
        onClick={() => setClicks((prev) => prev + 1)}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Loading..." : "Get Quote"}
      </button>
      <p>Status: {status}</p>

      {quote && (
        <div>
          <h2>"{quote.content}"</h2>
          <p>Author: {quote.author}</p>
          <ul>
            {quote.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      )}

      <h3>History</h3>
      <ul>
        {history.map((item, index) => (
          <li key={`${item.id}-${index}`}>
            {item.content} - {item.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

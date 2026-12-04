import { useState, useEffect } from "react";
import "./App.css";

const API_URL =
  "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomjokes/joke/random";

function App() {
  const [joke, setJoke] = useState(null);
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState("starting");
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    if (clicks === 0) return;

    const controller = new AbortController();

    async function loadJoke() {
      try {
        setResult("working");
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error("response not ok");
        const json = await response.json();
        setJoke(json.data);
        setHistory((prev) => [json.data, ...prev]);
        setResult("Done");
      } catch (error) {
        if (error.name !== "AbortError") setResult("error");
      }
    }

    loadJoke();
    return () => controller.abort();
  }, [clicks]);

  return (
    <>
      <div>
        <h1>Random Joke</h1>
        <button
          onClick={() => setClicks((prev) => prev + 1)}
          disabled={result === "working"}
        >
          {result === "working" ? "Loading..." : "Get Joke"}
        </button>
        <p>Status: {result}</p>

        {joke && (
          <div>
            <h2>"{joke.content}"</h2>
            <ul>
              {joke.categories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </div>
        )}

        <h3>History</h3>
        <ul>
          {history.map((item, index) => (
            <li key={`${item.id}-${index}`}>{item.content}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;

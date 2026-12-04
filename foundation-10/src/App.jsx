import { useState } from "react";
import "./App.css";
import ManualForm from "./ManualForm";
import HookForm from "./HookForm";

function App() {
  const [tab, setTab] = useState(false);

  return (
    <>
      <div className="shell">
        <h2>Job Application </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, ad?
        </p>
        <div className="tab">
          <button onClick={() => setTab(true)}>Controlled- Manual</button>
          <button onClick={() => setTab(false)}>React -Hook Form</button>
        </div>
      </div>
      <h1>Getting started with React</h1>
      {tab ? <ManualForm /> : <HookForm />}
      <h2>jbhvghb</h2>
    </>
  );
}

export default App;

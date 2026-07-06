import { useEffect, useState } from "react";
import axios from "axios";
import BugForm from "./components/BugForm";
import BugList from "./components/BugList";
import "./App.css";

function App() {
  const [bugs, setBugs] = useState([]);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");

  // Fetch Bugs
  const getBugs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bugs");
      setBugs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getBugs();
  }, []);

  // Search + Filter
  const filteredBugs = bugs.filter((bug) => {
    const searchMatch = bug.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const priorityMatch =
      priority === "All" || bug.priority === priority;

    return searchMatch && priorityMatch;
  });

  return (
    <div className="container">
      <h1>🐞 MERN Bug Tracker</h1>

      <BugForm getBugs={getBugs} />

      <div className="filters">
        <input
          type="text"
          placeholder="Search Bug..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <BugList
        bugs={filteredBugs}
        getBugs={getBugs}
      />
    </div>
  );
}

export default App;
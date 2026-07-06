import { useState } from "react";
import axios from "axios";

function BugForm({ getBugs }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Open");

  const addBug = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/bugs", {
        title,
        description,
        priority,
        status,
      });

      setTitle("");
      setDescription("");
      setPriority("Low");
      setStatus("Open");

      getBugs();

      alert("Bug Reported Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to report bug");
    }
  };

  return (
    <form className="form" onSubmit={addBug}>
      <h2>Report a Bug</h2>

      <input
        type="text"
        placeholder="Bug Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Bug Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="4"
      ></textarea>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <button type="submit">
        Report Bug
      </button>
    </form>
  );
}

export default BugForm;
import axios from "axios";

function BugList({ bugs, getBugs }) {

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/bugs/${id}`, {
        status,
      });

      getBugs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBug = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/bugs/${id}`);
      getBugs();
      alert("Bug Deleted Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Bug Reports</h2>

      {bugs.length === 0 ? (
        <p>No Bugs Found</p>
      ) : (
        bugs.map((bug) => (
          <div className="card" key={bug._id}>
            <h3>{bug.title}</h3>

            <p>
              <strong>Description:</strong> {bug.description}
            </p>

            <p>
              <strong>Priority:</strong>
              <span className={`priority ${bug.priority.toLowerCase()}`}>
                {" "}
                {bug.priority}
              </span>
            </p>

            <p>
              <strong>Status:</strong>
            </p>

            <select
              value={bug.status}
              onChange={(e) =>
                updateStatus(bug._id, e.target.value)
              }
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <br />
            <br />

            <button
              className="delete-btn"
              onClick={() => deleteBug(bug._id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BugList;
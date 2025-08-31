import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../css/Home.css";

export default function Edit() {
  const navigate = useNavigate();
  const [names, setName] = useState("");
  const { id } = useParams();
  console.log(id);
  useEffect(() => {
    axios
      .get(`http://localhost:5001/api/test/${id}`)
      .then((res) => {
        setName(res.data.name);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const upDate = async () => {
    try {
      console.log(id);
      await axios.put(`http://localhost:5001/api/test/${id}`, {
        name: names,
      });
      navigate("/");
      console.log("user updated");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="main">
      <div className="task">
        <h2 className="task_manager">Edit the task</h2>
        <input
          type="text"
          value={names}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn" onClick={upDate}>
          update
        </button>
      </div>
    </div>
  );
}

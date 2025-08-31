import axios from "axios";

import React from "react";

import { IoTrashBinOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";

import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/home.css";
import Edit from "./Edit";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:5001/api/test")
      .then((res) => {
        setTasks(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const del = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/test/${id}`);
      setTasks(tasks.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const Create = async () => {
    try {
      const res = await axios.post(`http://localhost:5001/api/test/`, {
        name: name,
      });
      setTasks([...tasks, res.data]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="main">
      <div className="task">
        <h2 className="task_manager">Task Manager</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          placeholder="eg: drink water"
        />
        <button className="btn" onClick={Create}>
          create
        </button>
      </div>
      <div className="list">
        <ul>
          {tasks.map((list) => (
            <li key={list._id}>
              <div className="main_container">
                <div className="list_container">{list.name}</div>
                <div className="right_buttons">
                  <div>
                    <Link to={`/edit/${list._id}`}>
                      <button className="btn1">
                        <FaRegEdit />
                      </button>
                    </Link>
                  </div>
                  <div>
                    <button onClick={() => del(list._id)} className="btn2">
                      <IoTrashBinOutline />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

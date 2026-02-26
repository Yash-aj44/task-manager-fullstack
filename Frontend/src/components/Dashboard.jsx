import React, { useState, useEffect } from "react";

import API from "../api";

import Sidebar from "./Sidebar";

export default function Dashboard({ token }) {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const fetchTasks = async () => {

    const res = await API.get("/tasks", {

      headers: {

        authorization: token

      }

    });

    setTasks(res.data);

  };

  const addTask = async () => {

    await API.post(

      "/tasks",

      { title },

      {

        headers: {

          authorization: token

        }

      }

    );

    fetchTasks();

  };

  useEffect(() => {

    fetchTasks();

  }, []);

  return (

    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1>Dashboard</h1>

        <div className="card">

          <input
            placeholder="New Task"
            onChange={e => setTitle(e.target.value)}
          />

          <button onClick={addTask}>

            Add Task

          </button>

        </div>

        {tasks.map(task => (

          <div className="task" key={task._id}>

            {task.title}

          </div>

        ))}

      </div>

    </div>

  );

}
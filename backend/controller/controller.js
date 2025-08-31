const express = require("express");
const tasks = require("../model/model");
const allTask = async (req, res) => {
  try {
    const task = await tasks.find({});
    if (!task) {
      res.status(404).json({ message: "tasks not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
};

const singleTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await tasks
      .findOne({
        _id: id,
      })
      .select("-__v");
    if (!task) {
      res.status(404).json({ message: " tasks not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
};

const addTask = async (req, res) => {
  try {
    const task = await tasks.create(req.body);
    if (!task) {
      res.status(404).json({ message: " tasks not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await tasks.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!task) {
      res.json({ message: "no user found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json(task);
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await tasks.findOneAndDelete({ _id: id }).select("-__v");
    if (!task) {
      res.status(404).json({ message: " tasks not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { allTask, singleTask, addTask, updateTask, deleteTask };

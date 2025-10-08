import User from "../models/users.js";

// get one users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.send(users);
  } catch (error) {
    res.json({ Error: error });
  }
};

export const getUserById = async (req, res) => {
  try {
    const users = await User.findById(req.params.id);
    res.json(users);
  } catch (error) {
    res.status(404).json({ Error: "User not found", error });
  }
};

export const createUser = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.json(savedUser);
  } catch (error) {
    res.status(400).json({ Error: "", error });
  }
};

export const updateUser = async (req, res) => {
  const users = await User.findByIdAndUpdate(req.params.id);
  res.json(users);
};

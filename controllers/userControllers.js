import User from "../models/User.js";

export const createUser = async (req, res) => {
  try {
    const { name, age, email } = req.body;

    const user = await User.create({name,age,email})
    res.status(201).json(user)

  } catch (error) {
    if(error.code === 11000){
      return res.status(400).json({error: "Email already exists"})
    }

    res.status(400).json({error: error.message})
  }
}

export const getAllUsers = async (req, res) =>{
  const users = await User.find().sort({createAt: -1})
  res.json(users)
}

export const getUser = async (req, res) =>{
  try {
    const user = await User.findById(req.params.id);
    
    if(!user) return res.status(404).json({error: "User not found"});

    res.json(user);
    
  } catch (error) {
    res.status(400).json({error: "Invalid user ID"})
  }
}

export const updateUser = async (req, res) =>{
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,

      {now: true, runValidators: true}
    );

    if(!updated) return res.status(404).json({error: "User not found"});
    res.json(updated)
    
  } catch (error) {
    res.status(400).json({error: "Invalid user ID"})
  }
}

export const deleteUser = async (req, res) =>{
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);

    if(!deleted) return res.status(404).json({error: "User not found"});
    res.json({message: "User Delete"});
    
  } catch (error) {
    res.status(400).json({error: "Invalid user ID"})
  }
}
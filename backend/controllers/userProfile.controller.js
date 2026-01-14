import User from "../models/user.model.js";

export const getProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "user Found successfully", data: user });
  } catch (error) {
    console.log("Error in getprofile controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

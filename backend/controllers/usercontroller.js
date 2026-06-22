import User from "../models/user.js";

export const getusers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const total = await User.countDocuments();

        const users = await User.find()
            .skip(skip)
            .limit(limit)
            .select("-password");

        res.status(200).json({
            users,
            total,
            totalpages: Math.ceil(total / limit),
            currentpage: page,
        });
    } catch (error) {
        console.error("Error fetching users:", error);

        res.status(500).json({
            message: "Server Error",
        });
    }
};

export const deleteuser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting user:", error);

        res.status(500).json({
            message: "Server Error",
        });
    }
};

export const getprofile = async (req, res) => {
    try {
        console.log("Decoded User:", req.user);

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching profile:", error);

        res.status(500).json({
            message: error.message,
        });
    }
};

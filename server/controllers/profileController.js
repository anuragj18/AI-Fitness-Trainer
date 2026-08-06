const User = require("../models/User");

// Get Profile
const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        res.json({

            success: true,

            user

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to fetch profile."

        });

    }

};


// Update Profile
const updateProfile = async (req, res) => {

    try {

        const {

            name,

            age,

            gender,

            height,

            weight,

            goal,

            experience

        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        user.name = name ?? user.name;
        user.age = age ?? user.age;
        user.gender = gender ?? user.gender;
        user.height = height ?? user.height;
        user.weight = weight ?? user.weight;
        user.goal = goal ?? user.goal;
        user.experience = experience ?? user.experience;

        await user.save();

        res.json({

            success: true,

            message: "Profile updated successfully.",

            user

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Failed to update profile."

        });

    }

};

module.exports = {

    getProfile,

    updateProfile

};
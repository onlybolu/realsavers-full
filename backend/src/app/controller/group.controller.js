import Group from "../models/group.model.js";

const createGroup = async (req, res) => {
    try {
        const { name, description, createdBy, contributions, numberofmembers, startdate} = req.body;

        if (!name || !description || !createdBy || !contributions || !numberofmembers || !startdate) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const group = Group;

        const newGroup = await group.create({
            name,
            description,
            createdBy,
            members: [createdBy],
            totalSavings: 0,
            totalExpenses: 0,
        });

        return res.status(201).json({ message: "Group created successfully", data: newGroup });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};


export { createGroup };
import todoCollection from "../Model/todoModel.js";

export const addTodo = async (req, res) => {
    try {
        const data = new todoCollection(req.body);
        await data.save();
        res.status(201).json({ message: "data has been created" })
    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const getTodo = async (req, res) => {
    try {
        const data = await todoCollection.find()
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const updateTodo = async (req,res) => {
    try {
        const data = await todoCollection.findByIdAndUpdate(req.params.id,  { todo: req.body.todo }, { new: true });
        res.json(data);

    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const deleteTodo = async (req,res) => {
    try {
        await todoCollection.findByIdAndDelete(req.params.id);
        res.json({ message: "Todo has been deleted successfully" });

    } catch (err) {
        res.status(500).json({ message: err })
    }
}

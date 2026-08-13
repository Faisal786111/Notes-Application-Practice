// CRUD TASKS 

let tasks = []; // in memory 

const createTask = (req, res) => { 
    const data = {id: Date.now(), ...req.body};
    tasks.push(data); 
    console.log(tasks);
    res.status(201).json(tasks);
};

const getTasks = (req, res) => {
    res.json(tasks); 
};

const getTaskById = (req, res) => { 
    const {id} = req.params; 
    const task = tasks.find(t => t.id == id); // it will find the first match 
    console.log("get task by id controller")
    console.log(task);
    if(!task) return res.status(404).json({message: "Task not found"});

    res.json(task);
};

const updateTaskByID = (req, res) => { 
    const {id} = req.params; 

    tasks = tasks.map(t => t.id == id ? {...t, ...req.body}: t);

    res.json({message: "Updates", tasks}); 
};

const deleteTaskByID = (req, res) => { 
    const {id} = req.params;

    tasks = tasks.filter(t => t.id != id); 

    res.json({message: "Deleted", tasks});
};

module.exports = { 
    createTask, 
    getTasks,
    getTaskById,
    updateTaskByID, 
    deleteTaskByID
};
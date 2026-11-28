const tasks_model = require("../models/tasks_model");

const priorityList = ["haute", "moyenne", "basse"];

const getAllTasks = (req, res) => {
  const query = req.query;
  const key = Object.keys(query)[0];
  let value = Object.values(query)[0];
  if (!key && !value) {
    tasks_model
      .find()
      .then((task) => {
        if (task.length === 0) {
          res.status(200).json({ message: "Pas de tache disponible" });
        } else {
          res.status(200).json(task);
        }
      })
      .catch((err) => res.status(400).json({ message: err }));
  } else {
    if (!key || !value) {
      res.status(400).json({ message: "Verifier votre requete" });
    } else {
      if (value === "true" || value === "false") {
        value = value === "true";
      }
      if (key === "search") {
        tasks_model
          .find({ title: { $regex: value, $options: "i" } })
          .then((task) =>
            res.status(200).json({
              message:
                "Voici les Taches dont le titre correspond a votre requete",
              data: task,
            }),
          )
          .catch((err) =>
            res
              .status(400)
              .json({ message: "Cette Tache n'existe pas", erreur: err }),
          );
      } else {
        tasks_model
          .find({ [key]: { $regex: value, $options: "i" } })
          .then((task) =>
            res.status(200).json({
              message: "Voici les taches adequates",
              data: task,
            }),
          )
          .catch((err) =>
            res.status(400).json({
              message: "Pas de tache disponible ou verifier votre requete",
              erreur: err,
            }),
          );
      }
    }
  }
};

const createOneTask = (req, res) => {
  const newTask = req.body;
  // console.log(newTask)
  // Vérification du titre
  if (!newTask.title || newTask.title.length < 3) {
    return res.status(400).json({
      message: "Le titre doit contenir au moins 3 caractères",
    });
  }

  // Vérification de la description
  if (!newTask.description) {
    return res.status(400).json({
      message: "La description est obligatoire",
    });
  }

  tasks_model
    .findOne({ title: newTask.title })
    .then((tache) => {
      if (tache) {
        return res.status(409).json({
          message: "Cette tâche existe déjà",
        });
      }

      const addTask = new tasks_model({
        ...newTask,
      });
      
      addTask
        .save()
        .then((task) => {
          return res.status(201).json({
            message: "Tâche ajoutée avec succès",
            data: task,
          });
        })
        .catch((err) => {
          return res.status(400).json({
            message: err.message,
          });
        });
    })
    .catch((err) => {
      return res.status(500).json({
        message: err.message,
      });
    });
};
const getTasksStats = (req, res) => {
  tasks_model
    .find()
    .then((totalTasks) => {
      const total = totalTasks.length;
      const completedTasks = totalTasks.filter(
        (task) => task.completed === true,
      ).length;
      const highPriorityTasks = totalTasks.filter(
        (task) => task.priority === "haute",
      ).length;
      res.status(200).json({
        message: "Voici Les statistique de vos taches",
        TotalTasks: total,
        CompletedTasks: completedTasks,
        HighPriorityTasks: highPriorityTasks,
      });
    })
    .catch((err) => res.status(400).json({ message: err }));
};

const getTaskByID = (req, res) => {
  tasks_model
    .findOne({ _id: req.params.id })
    .then((task) => {
      if (task) {
        res.status(200).json(task);
      } else {
        res.status(404).json({ message: "Tache inexistante" });
      }
    })
    .catch((err) => res.status(400).json({ message: err }));
  const id = Number(req.params.id);
};

const updateTask = (req, res) => {
  const updateTask = req.body;
  updateTask.completed = updateTask.completed === "true";
  if (
    !updateTask.title ||
    updateTask.title.length < 3 ||
    !updateTask.description ||
    !priorityList.includes(updateTask.priority) ||
    typeof updateTask.completed !== "boolean"
  ) {
    res.status(400).json({ message: "Veiller remplir tous les champs" });
  } else {
    tasks_model
      .updateOne(
        { _id: req.params.id },
        { ...updateTask, completed: updateTask.completed },
      )
      .then((task) =>
        res.status(200).json({ message: "Tache mis a jour", data: task }),
      )
      .catch((err) => res.status(400).json({ message: err }));
  }
};

const deleteTask = (req, res) => {
  tasks_model
    .deleteOne({ _id: req.params.id })
    .then((task) => {
      if (task) {
        res
          .status(200)
          .json({ message: "Tache supprimer avec succee", deleteTask: task });
      } else {
        res.status(404).json({ message: "Tache inexistante" });
      }
    })
    .catch((err) => res.status(400).json({ message: err }));
};

const toggleTask = (req, res) => {
  tasks_model
    .updateOne(
      { _id: req.params.id },
      [{ $set: { completed: { $not: "$completed" } } }],
      { updatePipeline: true },
    )
    .then((task) => {
      if (task) {
        res
          .status(200)
          .json({ message: "Les etats sont bien inverses", newData: task });
      } else {
        res.status(404).json({ message: "Tache inexistante" });
      }
    })
    .catch((err) => res.status(500).json({ message: err }));
};

module.exports = {
  getAllTasks,
  createOneTask,
  getTaskByID,
  updateTask,
  deleteTask,
  toggleTask,
  getTasksStats,
};

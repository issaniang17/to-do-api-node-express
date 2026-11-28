const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

exports.signup = async (req, res, next) => {
  try {
    const hash = await bcrypt.hash(req.body.password, 10);
    User.create({
      email: req.body.email,
      password: hash,
      prenom: req.body.prenom,
      nom: req.body.nom,
    })
      .then(() => {
        res.status(201).json({ message: "Utilisateur creer !" });
      })
      .catch((err) => res.status(500).json({ err }));
  } catch (error) {
    res.status(500).json({ error });
  }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ where: { email: req.body.email } });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect" });
    } else {
      bcrypt.compare(req.body.password, user.password).then((valid) => {
        if (!valid) {
          return res
            .status(401)
            .json({ message: "Email ou mot de passe incorrect" });
        }
        res.status(200).json({
          userId: user.id,
          token: jwt.sign({ userId: user.id }, process.env.KEY_AUTH, {
            expiresIn: "24h",
          }),
        });
      });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

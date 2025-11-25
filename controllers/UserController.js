import User from "../models/User.js";

const verUsuarios = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500)
      .json({ Message: "No se pudieron obtener resultados", error });
  }
};

const crearUsuario = async (req, res) => {
  try {
    const { name, email } = req.body;
    const users = await User.create({
      name,
      email,
    });
    res.status(200).json({ Message: `Usuario ${users.name} creado!` });
  } catch (error) {
    res.status(500).json({ Message: "No se pudo guardar el usuario", error });
  }
};

export default { crearUsuario, verUsuarios };

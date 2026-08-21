const Empleado = require("../models/Empleado");
const empleadosCtrl = {};

// 1. Obtener todos los empleados
empleadosCtrl.getEmpleados = async (req, res) => {
  try {
    const empleados = await Empleado.find();
    res.status(200).json({
      codigo: 200,
      mensaje: "Empleados obtenidos",
      data: empleados,
    });
  } catch (error) {
    res.status(500).json({
      codigo: 500,
      mensaje: "Error al obtener los empleados",
      data: null,
    });
  }
};

// 2. Crear un nuevo empleado (Se usa 201 para creaciones exitosas)
empleadosCtrl.createEmpleado = async (req, res) => {
  try {
    const nuevoEmpleado = new Empleado(req.body);
    await nuevoEmpleado.save();
    res.status(201).json({
      codigo: 201,
      mensaje: "Empleado guardado con éxito",
      data: nuevoEmpleado,
    });
  } catch (error) {
    res.status(500).json({
      codigo: 500,
      mensaje: "Error al crear el empleado",
      data: null,
    });
  }
};

// 3. Obtener un solo empleado por ID
empleadosCtrl.getEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findById(req.params.id);

    if (!empleado) {
      return res.status(404).json({
        codigo: 404,
        mensaje: "Empleado no encontrado",
        data: null,
      });
    }

    res.status(200).json({
      codigo: 200,
      mensaje: "Empleado obtenido con éxito",
      data: empleado,
    });
  } catch (error) {
    res.status(500).json({
      codigo: 500,
      mensaje: "Error al obtener el empleado",
      data: null,
    });
  }
};

// 4. Actualizar un empleado
empleadosCtrl.updateEmpleado = async (req, res) => {
  try {
    // new: true devuelve el documento ya modificado
    const empleadoActualizado = await Empleado.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    if (!empleadoActualizado) {
      return res.status(404).json({
        codigo: 404,
        mensaje: "No se pudo actualizar, empleado no encontrado",
        data: null,
      });
    }

    res.status(200).json({
      codigo: 200,
      mensaje: "Empleado actualizado con éxito",
      data: empleadoActualizado,
    });
  } catch (error) {
    res.status(500).json({
      codigo: 500,
      mensaje: "Error al actualizar el empleado",
      data: null,
    });
  }
};

// 5. Eliminar un empleado
empleadosCtrl.deleteEmpleado = async (req, res) => {
  try {
    const empleadoEliminado = await Empleado.findByIdAndDelete(req.params.id);

    if (!empleadoEliminado) {
      return res.status(404).json({
        codigo: 404,
        mensaje: "No se pudo eliminar, empleado no encontrado",
        data: null,
      });
    }

    res.status(200).json({
      codigo: 200,
      mensaje: "Empleado eliminado con éxito",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      codigo: 500,
      mensaje: "Error al eliminar el empleado",
      data: null,
    });
  }
};

module.exports = empleadosCtrl;

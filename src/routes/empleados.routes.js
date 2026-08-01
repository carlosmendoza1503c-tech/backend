const {Router} = require('express');
const empleadosController = require('../controllers/empleados.controllers');

const router = Router();

router.get('/', empleadosController.getEmpleados);
router.post('/', empleadosController.createEmpleado); // <- ¡Esta línea ya hace el trabajo!
router.get('/:id', empleadosController.getEmpleado);
router.put('/:id', empleadosController.updateEmpleado);
router.delete('/:id', empleadosController.deleteEmpleado);

module.exports = router;
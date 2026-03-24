const express = require('express');
const router = express.Router();
const controller = require('../controllers/personController');

router.post('/', controller.createPerson);
router.get('/', controller.getAllPersons);
router.get('/:id', controller.getPersonById);
router.put('/:id', controller.updatePerson);
router.delete('/:id', controller.deletePerson);

module.exports = router;
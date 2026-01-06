const express = require('express');

const router = express.Router();

router.use(express.json())



const items = [
    {
            todoItemId: 0,
            name: 'an item',
            priority: 3,
            completed: false
        },
        {
            todoItemId: 1,
            name: 'another item',
            priority: 2,
            completed: false
        },
        {
            todoItemId: 2,
            name: 'a done item',
            priority: 1,
            completed: true
        }
];

//GET
router.get('/', (req, res) => {
  const { completed } = req.query;

  // If no filter, return everything
  if (completed === undefined) {
    return res.status(200).json(items);
  }

  // Convert query string -> boolean
  if (completed === 'true' || completed === 'false') {
    const bool = completed === 'true';
    const filtered = items.filter(i => i.completed === bool);
    return res.status(200).json(filtered);
  }

  // reject invalid values
  return res.status(400).json({ error: "completed must be 'true' or 'false'" });
});


//POST
router.post('/', (req, res) => {
    // pull fields from body
    const { todoItemId, name, priority, completed } = req.body;

    // (optional) type checks
    if (typeof todoItemId !== 'number' || typeof name !== 'string' || typeof priority !== 'number' || typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Invalid todo shape' });
        }

    const newItem = { todoItemId, name, priority, completed };

    // add item to list
    items.push(newItem);

    // respond with created item
    res.status(201).json(newItem);
});

//DELETE
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.todoItemId === id);

    if (index === -1) {
        return res.status(404).json({ error: "Item not found" });
    }

    const deletedItem = items.splice(index, 1)[0];
    
    res.status(200).json(deletedItem);
});

//GET by ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.todoItemId === id);

    if (item) {
        res.status(200).json(
            item,
        );
    } else {
        res.status(404).json({
            error: "Item not found",
        });
    }
});



module.exports = router;
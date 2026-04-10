var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next){
  try {
    req.db.query('SELECT * FROM todos;', (err, results) => {
      if (err) {
        console.error('Error fetching todos:', err);
        return res.status(500).send('Error fetching todos');
      }
      res.render('index', { title: 'Universal TODO List', todos: results });
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

router.post('/create', function (req, res, next) {
    const { task } = req.body;
    try {
      req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
        if (err) {
          console.error('Error adding todo:', err);
          return res.status(500).send('Error adding todo');
        }
        console.log('Todo added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error adding todo:', error);
      res.status(500).send('Error adding todo');
    }
});

router.post('/delete', function (req, res, next) {
    const { id } = req.body;
    try {
      req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error deleting todo:', err);
          return res.status(500).send('Error deleting todo');
        }
        console.log('Todo deleted successfully:', results);
        // Redirect to the home page after deletion
        res.redirect('/');
    });
    }catch (error) {
        console.error('Error deleting todo:', error);
        res.status(500).send('Error deleting todo:');
    }
});

// GET route to show edit form for changing description
router.get('/change/:id', function (req, res, next) {
    const { id } = req.params;
    try {
      req.db.query('SELECT * FROM todos WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error fetching todo:', err);
          return res.status(500).send('Error fetching todo');
        }
        if (results.length === 0) {
          return res.status(404).send('Todo not found');
        }
        res.render('edit', { todo: results[0] });
      });
    } catch (error) {
      console.error('Error fetching todo:', error);
      res.status(500).send('Error fetching todo');
    }
});

// POST route to update the task description
router.post('/update', function (req, res, next) {
    const { id, task } = req.body;
    try {
      req.db.query('UPDATE todos SET task = ? WHERE id = ?;', [task, id], (err, results) => {
        if (err) {
          console.error('Error updating todo:', err);
          return res.status(500).send('Error updating todo');
        }
        console.log('Todo updated successfully:', results);
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error updating todo:', error);
      res.status(500).send('Error updating todo');
    }
});

// POST route to mark task as complete
router.post('/complete', function (req, res, next) {
    const { id } = req.body;
    try {
      req.db.query('UPDATE todos SET completed = 1 WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error marking todo complete:', err);
          return res.status(500).send('Error marking todo complete');
        }
        console.log('Todo marked as complete:', results);
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error marking todo complete:', error);
      res.status(500).send('Error marking todo complete');
    }
});


module.exports = router;
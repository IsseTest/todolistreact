
import { useState } from 'react';
import './App.css';

import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';
import SaveIcon from '@mui/icons-material/Save';
import Stack from '@mui/material/Stack';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

import { DataGrid } from '@mui/x-data-grid';

function App() {
  const [todo, setTodo] = useState({
    description: '',
    date: ''
  });

  const [todos, setTodos] = useState([]);

  const inputChanged = (event) => {
    setTodo({
      ...todo,
      [event.target.name]: event.target.value
    });
  };

  const addTodo = () => {
    if (todo.description.trim() === '') {
      return;
    }

    const newTodo = {
      ...todo,
      id: new Date().getTime()
    };

    setTodos([...todos, newTodo]);

    setTodo({
      description: '',
      date: ''
    });
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Clear all todos
  const clearTodos = () => {
    setTodos([]);
  };

  const columns = [
    {
      field: 'description',
      headerName: 'Description',
      width: 250
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 200
    },
    {
      field: 'delete',
      headerName: '',
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title="Delete todo">
          <IconButton
            size="small"
            color="error"
            onClick={() => deleteTodo(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Todolist
          </Typography>
        </Toolbar>
      </AppBar>

      <Stack
        direction="row"
        spacing={2}
        mt={2}
        justifyContent="center"
        alignItems="center"
      >
        <TextField
          variant="standard"
          label="Description"
          name="description"
          value={todo.description}
          onChange={inputChanged}
        />

        <TextField
          variant="standard"
          label="Date"
          name="date"
          value={todo.date}
          onChange={inputChanged}
        />

        <Button
          variant="outlined"
          onClick={addTodo}
          startIcon={<SaveIcon />}
        >
          Add
        </Button>

        <Button
          variant="outlined"
          color="error"
          onClick={clearTodos}
          startIcon={<DeleteIcon />}
        >
          Clear
        </Button>
      </Stack>

      <div style={{ height: 400, width: '100%', marginTop: 20 }}>
        <DataGrid
          rows={todos}
          columns={columns}
          getRowId={(row) => row.id}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5
              }
            }
          }}
          pageSizeOptions={[5, 10, 20]}
        />
      </div>
    </>
  );
}

export default App;

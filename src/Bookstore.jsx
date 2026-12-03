
import { useState, useEffect } from 'react';
import './App.css';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import TextField from '@mui/material/TextField';

import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

import { DataGrid } from '@mui/x-data-grid';

const FIREBASE_DATABASE_URL =
  import.meta.env.VITE_FIREBASE_DATABASE_URL;

function App() {

  
  const [books, setBooks] = useState([]);

  const [book, setBook] = useState({
    title: '',
    author: '',
    year: '',
    isbn: '',
    price: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);


  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        `${FIREBASE_DATABASE_URL}/books.json`
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch books: ${response.status}`
        );
      }

      const data = await response.json();

      if (data) {
        const bookArray = Object.keys(data).map((key) => ({
          ...data[key],
          id: key
        }));

        setBooks(bookArray);
      } else {
        setBooks([]);
      }

    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchBooks();
  }, []);


  const inputChanged = (event) => {
    setBook({
      ...book,
      [event.target.name]: event.target.value
    });
  };


  const resetForm = () => {
    setBook({
      title: '',
      author: '',
      year: '',
      isbn: '',
      price: ''
    });
  };


  const openDialog = () => {
    resetForm();
    setError('');
    setOpen(true);
  };


  const closeDialog = () => {
    setOpen(false);
    resetForm();
  };


  const addBook = async () => {

    if (
      !book.title.trim() ||
      !book.author.trim() ||
      !book.year.trim() ||
      !book.isbn.trim() ||
      !book.price.trim()
    ) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setSaving(true);
      setError('');

      const response = await fetch(
        `${FIREBASE_DATABASE_URL}/books.json`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(book)
        }
      );

      if (!response.ok) {
        throw new Error('Failed to add book');
      }

      const data = await response.json();

      const newBook = {
        ...book,
        id: data.name
      };

      setBooks((previousBooks) => [
        ...previousBooks,
        newBook
      ]);

      resetForm();
      setOpen(false);

    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteBook = async (id) => {

    try {
      setError('');

      const response = await fetch(
        `${FIREBASE_DATABASE_URL}/books/${id}.json`,
        {
          method: 'DELETE'
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete book');
      }

      setBooks((previousBooks) =>
        previousBooks.filter((book) => book.id !== id)
      );

    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };


  const columns = [
    {
      field: 'title',
      headerName: 'Title',
      width: 250
    },
    {
      field: 'author',
      headerName: 'Author',
      width: 200
    },
    {
      field: 'year',
      headerName: 'Year',
      width: 100
    },
    {
      field: 'isbn',
      headerName: 'ISBN',
      width: 180
    },
    {
      field: 'price',
      headerName: 'Price',
      width: 120
    },
    {
      field: 'delete',
      headerName: '',
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title="Delete book">
          <IconButton
            size="small"
            color="error"
            onClick={() => deleteBook(params.row.id)}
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
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar>

      
      <Stack
        direction="row"
        spacing={2}
        mt={3}
        mb={2}
        justifyContent="center"
        alignItems="center"
      >
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openDialog}
        >
          Add book
        </Button>
      </Stack>


      
      {loading && (
        <Stack alignItems="center" mt={4}>
          <CircularProgress />
        </Stack>
      )}

      
      {!loading && (
        <div
          style={{
            height: 400,
            width: '100%',
            marginTop: 20
          }}
        >
          <DataGrid
            rows={books}
            columns={columns}
            getRowId={(row) => row.id}
            disableColumnResize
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
      )}

      
      <Dialog
        open={open}
        onClose={closeDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Add new book
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>

            
            {error && (
              <Alert
                severity="error"
                sx={{ m: 2 }}
                onClose={() => setError('')}
              >
                {error}
              </Alert>
            )}

            <TextField
              label="Title"
              name="title"
              value={book.title}
              onChange={inputChanged}
              fullWidth
              required
            />

            <TextField
              label="Author"
              name="author"
              value={book.author}
              onChange={inputChanged}
              fullWidth
              required
            />

            <TextField
              label="Year"
              name="year"
              value={book.year}
              onChange={inputChanged}
              fullWidth
              required
            />

            <TextField
              label="ISBN"
              name="isbn"
              value={book.isbn}
              onChange={inputChanged}
              fullWidth
              required
            />

            <TextField
              label="Price"
              name="price"
              value={book.price}
              onChange={inputChanged}
              fullWidth
              required
            />

          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>

          <Button
            onClick={closeDialog}
            color="inherit"
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={addBook}
            disabled={saving}
            startIcon={<SaveIcon />}
          >
            {saving ? 'Saving...' : 'Save'}
          </Button>

        </DialogActions>
      </Dialog>
    </>
  );
}

export default App;

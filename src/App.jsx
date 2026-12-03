//App.jsx

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Todolist from './TodoList';
import Bookstore from './Bookstore';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/">Home</Link>
          {' | '}
          <Link to="/todolist">Todolist</Link>
          {' | '}
          <Link to="/bookstore">Bookstore</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todolist" element={<Todolist />} />
          <Route path="/bookstore" element={<Bookstore />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

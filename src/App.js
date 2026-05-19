import React,{useEffect,useState} from 'react';

import Navbar from './components/Navbar';
import Loader from './components/Loader';
import BookList from './components/BookList';
import Favorites from './components/Favorites';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const[search, setSearch] = useState("");
  const[favorites, setFavorites] = useState([]);
  const[view, setView] = useState("books");
  useEffect(() => {
    fetch('https://openlibrary.org/subjects/love.json?limit=10')
      .then(response => response.json())
      .then(data => {
        setBooks(data.works);
        setLoading(false);
      })
      .catch((error) => {
      console.error("Error fetching books:", error);
      setLoading(false);
    });
  }, []);
const filteredBooks = books.filter(book => book.title.toLowerCase().includes(search.toLowerCase()));
const filteredFavorites = favorites.filter(book => book.title.toLowerCase().includes(search.toLowerCase()));
const toggleFavorite = (book) => {
  const isFavorite = (book) => favorites.some(fav => fav.key === book.key);
 if (favorites.some(fav => fav.key === book.key)) {
    setFavorites(favorites.filter(fav => fav.key !== book.key));
  } else {
    setFavorites([...favorites, book]);
  }
};
const isFavorite = (book) => favorites.some(fav => fav.key === book.key);

  return (
    <div style={{padding:"20px"}}>
      <Navbar 
        view={view} 
        setView={setView} 
        search={search} 
        setSearch={setSearch} 
        favorites={favorites} 
      />

      {view === "books" && (
        <>
          {loading && <Loader />}
           {!loading && filteredBooks.length === 0 && (
            <p>No books found</p>
          )}
          {!loading && (
            <BookList
              books={filteredBooks}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          )}
        </>
      )}
        {view === "favorites" && (
        <Favorites favorites={filteredFavorites} 
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        />
      )}
    </div>
  );
}

export default App;

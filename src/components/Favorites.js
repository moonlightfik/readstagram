import BookCard from "./BookCard";
function Favorites({favorites, toggleFavorite,isFavorite}) {
    return (
        <div>
            <h2>Favorites</h2>

      {favorites.length === 0 && <p>No favorites found</p>}

      {favorites.map((book) => (
        <BookCard
                key={book.key}
                books={book}
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
      
      ))}
        </div>
    );
}
export default Favorites;
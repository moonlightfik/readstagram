import BookCard from './BookCard';
function BookList({books, toggleFavorite, isFavorite}) {
 return (
   <div>
     {books.map((book) => (
       <BookCard
         key={book.id}
         books={book}
         toggleFavorite={toggleFavorite}
         isFavorite={isFavorite}
       />
     ))}
   </div>
 );
}
export default BookList;
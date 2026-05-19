function BookCard({books, toggleFavorite, isFavorite}) {
 const favorite = isFavorite(books);
return (
    <div style={{
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        padding: "16px",
        margin: "10px 0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        backgroundColor: favorite ? "#fff8e1" : "#ffffff",}}
    >
<h3>{books.title}</h3>
<p>{books.author}</p>
<p>{books.description}</p>
<button onClick={() => toggleFavorite(books)}
    style={{
          marginTop: "10px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          backgroundColor: favorite ? "#ffcc00" : "#333",
          color: favorite ? "#000" : "#fff",
        }}
    >
  {favorite ?"Remove from Favorites" : "Add to Favorites"}
</button>
    </div>
);


}
export default BookCard;

function Navbar({view, setView,search, setSearch,favorites}) {
  return (
    <div style={styles.nav}>
      <div style={styles.logo}>ReadStaGraM</div>
      <h2 onClick={() => setView("books")}
       style={view === "books" ? styles.active : styles.link} >books</h2>
        <h2 onClick={() => setView("favorites")} 
           style={view === "favorites" ? styles.active : styles.link}>favorites({favorites.length})</h2>   
      <div style={styles.left}>
<input
  type="text"
  placeholder={view === "books"
            ? "Search books..."
            : "Search favorites..."}
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={styles.searchInput}
/>
      </div>
    </div>
  );
}
const styles     = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    borderBottom: "1px solid #ddd",
    marginBottom: "20px",
  },
  left: {
    display: "flex",
    gap: "20px",
  },
  link: {
    cursor: "pointer",
    color: "#555",
  },
  active: {
    cursor: "pointer",
    fontWeight: "bold",
    color: "#000",
  },
  searchInput: {
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },};
export default Navbar;
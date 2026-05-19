function Loader (){
    return(
         <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p>Loading books...</p>
    </div>
    );
}
const styles={
    container:{
 display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "40px",
    },
    spinner:{ 
 width: "40px",
    height: "40px",
    border: "5px solid #ccc",
    borderTop: "5px solid #333",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    }
}
export default Loader;
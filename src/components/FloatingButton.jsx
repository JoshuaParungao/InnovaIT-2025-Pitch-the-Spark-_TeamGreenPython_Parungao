export default function FloatingButton({ onClick }) {
  return (
    <button 
      onClick={onClick} 
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        border: "none",
        background: "#2c3e50",
        color: "white",
        fontSize: "30px",
        cursor: "pointer",
        boxShadow: "0 3px 10px rgba(0,0,0,0.3)"
      }}
    >
      +
    </button>
  );
}

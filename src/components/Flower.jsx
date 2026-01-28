export default function Flower(props) {

  // אובייקט סטייל פנימי
  const flowerStyle = {
    backgroundColor: props.petalColor,   // צבע הרקע = עלי הכותרת
    color: props.centerColor,            // צבע הטקסט = מרכז הפרח
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    width: "200px",
    margin: "10px auto",
    fontWeight: "bold",
    fontSize: "18px",
    border: `2px solid ${props.centerColor}`
  };
    const handleClick = () => {
    alert(`אני פרח מסוג ${props.flowerName}!`);
  };
     return (
    <div style={flowerStyle} onClick={handleClick}>
        <p>שם הפרח: {props.flowerName}</p>
      <p>שם העלים{props.petalColor}</p>
      <p>שם העלה המרכזי{props.centerColor}</p>

    </div>
  );
}


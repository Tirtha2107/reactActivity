import "./usercard.css"

function Usercard(props) {
  return (
    <div className="div-container">
      <h1>{props.name}</h1>
      <img id="user-img" src = {props.imagePath} alt = "messi" ></img>
      <p>{props.desp}</p>
    </div>
  );
};

export default Usercard;

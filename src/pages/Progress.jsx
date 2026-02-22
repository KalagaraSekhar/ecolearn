import { useContext } from "react";
import { UserContext } from "../UserContext";

export default function Progress(){
  const {points,badges}=useContext(UserContext);

  return(
    <div>
      <h2>Your Environmental Impact</h2>
      <p>CO₂ Saved: {points*0.5} kg</p>
      <p>Badges Earned: {badges.length}</p>
      <progress value={points} max="200"></progress>
    </div>
  )
}
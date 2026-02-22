import { useContext } from "react";
import { UserContext } from "../UserContext";

export default function Dashboard(){
  const {points,badges}=useContext(UserContext);

  return(
    <>
      <h1>Eco Dashboard</h1>

      <div className="card">
        <h2>Eco Points</h2>
        <h1>{points}</h1>
      </div>

      <div className="card">
        <h2>Badges</h2>
        <p>{badges.length ? badges.join(", ") : "No badges yet"}</p>
      </div>

      <div className="card">
        <h2>Daily Challenge</h2>
        <p>Carry reusable bottle today 💧</p>
      </div>
    </>
  )
}
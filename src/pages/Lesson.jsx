import { useState,useContext } from "react";
import { UserContext } from "../UserContext";

export default function Lesson(){
  const {completeLesson,unlockBadge}=useContext(UserContext);
  const [done,setDone]=useState(false);

  const correct=()=>{
    setDone(true);
    completeLesson();
    unlockBadge("Energy Saver");
  }

  return(
    <div>
      <h2>Renewable Energy</h2>
      <p>Solar energy comes from?</p>

      <button onClick={correct}>Sun</button>
      <button>Coal</button>
      <button>Plastic</button>

      {done && <h3>Correct! +10 points 🌞</h3>}
    </div>
  )
}
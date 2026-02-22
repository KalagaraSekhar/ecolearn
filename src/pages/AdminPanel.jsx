import { useState } from "react";

export default function AdminPanel(){
  const [lesson,setLesson]=useState("");

  const addLesson=()=>{
    alert("Lesson Added: "+lesson);
    setLesson("");
  }

  return(
    <div>
      <h2>Admin Panel</h2>
      <input value={lesson} onChange={e=>setLesson(e.target.value)} placeholder="New Lesson"/>
      <button onClick={addLesson}>Add Lesson</button>
    </div>
  )
}
import React from "react";

function Task(props) {
  return (
    <div className="flex items-center justify-between w-2/3 mx-auto mt-4 p-3">
        
      <p>{props.task}</p>
      <p className="text-center mx-1.5">{props.date}</p>
      <button className="bg-red-500 w-25 border rounded">DELETE</button>
    </div>
  );
}

export default Task;

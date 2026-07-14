import { useEffect, useState } from "react";
import axios from "axios";

function Todo(){

const [tasks,setTasks]=useState([]);
const [title,setTitle]=useState("");
const [status,setStatus]=useState("Pending");
const [editId,setEditId]=useState(null);


useEffect(()=>{
    getTasks();
},[]);


const getTasks=()=>{

axios.get("http://localhost:5000/tasks")
.then(res=>setTasks(res.data));

};


const addTask=()=>{

if(editId){

axios.put(`http://localhost:5000/tasks/${editId}`,{
title,
status
}).then(()=>{
setTitle("");
setStatus("Pending");
setEditId(null);
getTasks();
});

}else{

axios.post("http://localhost:5000/tasks",{
title,
status
}).then(()=>{
setTitle("");
setStatus("Pending");
getTasks();
});

}

};


const editTask=(task)=>{

setTitle(task.title);
setStatus(task.status);
setEditId(task.id);

};


const deleteTask=(id)=>{

axios.delete(`http://localhost:5000/tasks/${id}`)
.then(()=>{
getTasks();
});

};


return(

<div className="container mt-5">

<h2 className="text-center mb-4">
Todo Task App
</h2>

<div className="row">

<div className="col-md-5">

<input
className="form-control mb-3"
placeholder="Enter Task"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<select
className="form-control mb-3"
value={status}
onChange={(e)=>setStatus(e.target.value)}
>

<option>Pending</option>
<option>Completed</option>

</select>

<button
className="btn btn-primary w-100"
onClick={addTask}
>

{editId?"Update Task":"Add Task"}

</button>

</div>

<div className="col-md-7">

<table className="table table-bordered">

<thead>

<tr>

<th>ID</th>
<th>Task</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{

tasks.map(task=>(

<tr key={task.id}>

<td>{task.id}</td>

<td>{task.title}</td>

<td>{task.status}</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={()=>editTask(task)}
>

Edit

</button>

<button
className="btn btn-danger btn-sm"
onClick={()=>deleteTask(task.id)}
>

Delete

</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default Todo;
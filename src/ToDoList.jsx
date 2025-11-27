import React,{useState} from "react"

function ToDoList(){
	const[tasks,settasks]=useState([]);
	const[newTask,setNewTask]=useState("")
	function InputChange(e){
		setNewTask(e.target.value)
	} 
	function AddTask(){
		if(newTask.trim() !==""){
		settasks(t=>[...t,newTask])
		setNewTask("")
		}
	}
	function DeleteTask(index){
	const updatedTask=tasks.filter((_,i)=>i!==index)
		settasks(updatedTask);
	}
	function moveTaskUp(index) {
	if (index > 0) {  
    const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index - 1]] = [
    updatedTasks[index - 1], updatedTasks[index]
    ];
    settasks(updatedTasks);
}
}

	function moveTaskDown(index){
			if (index <tasks.length -1) {  
    const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index + 1]] = [
    updatedTasks[index + 1], updatedTasks[index]
    ];
    settasks(updatedTasks);
}
	}
return(
	<div className="to-do-list">
		<h1>TO DO LIST :</h1>
		<div>
			<input type="text" 
			placeholder="Enter A Task"
			value={newTask} 
			onChange={InputChange}
			/>
			<button className="add-button"
			onClick={()=>AddTask()}>
				Add 
			</button>
		</div>
		<ol>
			{tasks.map((tasks,index)=>
			<li key={index}>
				<span className="text">
					{tasks}
				</span>
				<button className="delete" 
				onClick={()=>DeleteTask(index)}> Delete</button>
				<button className="move-up" 
				onClick={()=>moveTaskUp(index)}>⬆️</button>
				<button className="move-down" 
				onClick={()=>moveTaskDown(index)}>⬇️</button>
			</li>)}
		</ol>
	</div>
)
}
export default ToDoList
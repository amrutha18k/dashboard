import './App.css';
import React from 'react';
import './tasks.css';

function Goals(){

  const [goals, setGoals] = React.useState([]);
  const [goalInp,setInp]=React.useState("");

  function setGoalsInp(event){
    setInp(event.target.value);
  }

  function handleAddGoal(){
    let newGoal = goalInp;
    if(newGoal.trim() !== ''){
      setGoals([...goals, newGoal]);
    }
    setInp("");
  }

  function clearGoals(){
    setGoals([]);
  }

  return (
    <div className="goals">
      <div className="goals-header">
        <p><strong>Today's Goals for you:</strong></p>
          {
            goals.length ==0?"No goals today!":
              goals.map((goal,index)=>(
                <p key={index}>{goal}</p>
            ))
          }
      </div>
      <div className="goals-input">
        <div className="goals-input-container">
          <input type="text" placeholder="Enter today's goal" 
            value={goalInp} 
            onChange={
              setGoalsInp
            }
            onKeyDown={
              (event) => {
                if(event.key==='Enter'){
                  handleAddGoal();
                }
              }
            }
          />
          <button onClick={handleAddGoal}>Add</button>
          <button onClick={clearGoals}>Clear</button>
        </div>
      </div>
    </div>
  );
}

function Task(props){

  return (
    <>
      <span>{props.mes}</span>   
    </>
  );
}

function Tasks(){
  const [tasks,setTasks]=React.useState([]);
  const [tasksInp,setTaskInp] = React.useState("");

  function setTaskInput(event){
    setTaskInp(event.target.value);
  }

  function handleAddTask(){
      let task=tasksInp;
      if(task.trim()!==""){
        setTasks([...tasks,task]);
      }
      setTaskInp("");
  }

  function clearTasks(){
    setTasks([]);
  }

  return (
    <div className="tasks">
      <div className="tasks-header">
        <p><strong>Today's Tasks for you:</strong></p>
        <Task mes={
          tasks.length==0?"You have no tasks left!": tasks.map((task,index)=>{
            return  <div className="tasks-header-input" key={index}>
              <input type="checkbox" />
              <p key={index}>{task}</p>
            </div>     
          })
        }/>
      </div>
      <div className="tasks-input">
        <input type="text" placeholder="Enter your task" value={tasksInp} onChange={setTaskInput} onKeyDown={
          (event) => {
            if(event.key==='Enter'){
              handleAddTask();
            }
          }
        } />
        <button onClick={handleAddTask} >Add</button>
        <button onClick={clearTasks}>Clear</button>
      </div>
      
    </div>
  );
}

function Done(){
  return (
    <>
      <p>Completed Tasks: / </p>
      <p>Need to be done yet: / </p>
    </>
  );
}

function DashBar(){
  return (
    <div className="dash-bar">
      <p>Welcome Sara!</p>
      <button>Goals</button>
      <button>Tasks</button>
      <button>Day Progress</button>
      <button>Daily summary</button>
    </div>
  );
}

function App(){
  return (
    <>
      <DashBar />
      <Goals />
      <Tasks/>
      <Done />
    </>
  );
}

export default App;
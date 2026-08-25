import { useEffect, useState } from 'react';
import '../css/Dashboard.css';
import api from '../services/api.js';

function Dashboard()
{
    const [tasks,setTasks] = useState([]);
    const [refresh,setRefresh] = useState(0);

    useEffect(()=>{
        async function gettingTasks()
        {
            try{
                const response = await api.get("/task/gettask",{
                    withCredentials:true
                });
                console.log(response.data);
                setTasks(response.data.tasks);
            }
            catch(err)
            {
                console.log(err);
            }
        }
        gettingTasks();
    },[refresh]);

    async function handleDelete(params) {
        try{

            const response = await api.delete(`/task/delete/${params}`,{
                withCredentials: true
            })
            console.log(response.data.status);
            setRefresh(refresh=>refresh+1);
        }catch(err)
        {
            console.log(err);
        }
    }


    return(
        <div className="parent-dashboard">
            <div className="dashboard-header">
                <h1 style={{color:'white'}}>
                    Dashboard
                </h1>
                <button className='create-task'>Create</button>
                <button className='logout-user'>Logout</button>
            </div>
            <div className="dashboard-body">
                <div className='dashboard-tasks'>  
                    {
                        tasks.map((task,idx)=>(
                            <div key={task._id || idx} className='task-card'>
                                <button className='done' >Done</button>
                                <p className='task-message'>{task.title}</p>
                                <div className='upde'>
                                    <button className='task-upde' onClick={()=>handleDelete(task._id)}>Delete</button>
                                    <button className='task-upde'>Update</button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}
export default Dashboard;
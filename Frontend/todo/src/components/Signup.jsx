import '../css/Signup.css';
import { useState } from 'react';
import api from '../services/api.js';
import { useNavigate } from 'react-router-dom';

function Signup()
{
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e)
    {
        e.preventDefault();
        if(password !== confirmPassword)
        {
            window.alert("Password and Confirm password do not match");
        }
        else{
            try{
                
                const response = await api.post("/auth/register", {username,email,password});
                console.log(response.data.message);
                window.alert(response.data.message);
                if(response.status === 201)
                {
                    window.location.reload();
                }
            }catch(err)
            {
                console.log(err.response?.data?.message);
                window.alert(err.response?.data?.message);
            }
        }
    }

    return(
        <div className = 'register-parent'>
            <div className='register-details'>
                <input type='text' name='username' placeholder='username' className='user-input' onChange={(e)=>setUsername(e.target.value)}/>
                <input type='email' name='email' placeholder='Enter email or username' className='user-input' onChange={(e)=>setEmail(e.target.value)} />
                <input type='password' name='password' placeholder='Enter password' className='user-input' onChange={(e)=>setPassword(e.target.value)} />
                <input type='password' name='confirmPassword' placeholder='Confirm password' className='user-input' onChange={(e)=>setConfirmPassword(e.target.value)} />
                <button className='sp' onClick={ handleSubmit } >Sign Up</button>
           </div>
        </div>
    );
}
export default Signup;
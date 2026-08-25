import '../css/Login.css';
import { useState } from 'react';
import api from '../services/api.js';
import { useNavigate } from 'react-router-dom';

function Login(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('Waiting...');
    const navigate = useNavigate();

    async function handleLogin(e)
    {
        e.preventDefault();
        try{
            
            const response = await api.post('/auth/login', {email,password});
            setMessage(response.data.message);
            if(response.status === 200)
            {
                window.alert("Login successful");
                navigate('/dashboard');
            }

        }catch(err)
        {
            console.log(err.response?.data?.message);
            setMessage(err.response?.data?.message || 'Some thing went wrong');
        }
    }

    return(
        <div className = 'login-parent'>
           <div className='login-details'>
                <h1 className='start' >Start Here!</h1>
                <input type='email' name='email' placeholder='Enter email' className='user-input' onChange={(e) => setEmail(e.target.value)} />
                <input type='password' name='password' placeholder='Enter password' className='user-input'  onChange={(e)=>setPassword(e.target.value)} />
                <button className='into' onClick={ handleLogin }>Login</button>
                <p style={{color:'blueviolet',fontSize:'22px',width:'100%',textAlign:'center'}}>Message: {message} </p>
           </div>
        </div>
    );
}
export default Login;   
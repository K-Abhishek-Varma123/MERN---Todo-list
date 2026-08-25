import '../css/Home.css';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import { useState } from 'react';

function Home()
{
    const [login,isLogin] = useState(true);

    return(
        <div className = 'parent'>
            <div className = 'left'>
                <div className = 'left-inner'>
                    <div className = 'higher'>
                        <button onClick = {() => isLogin(true)} className='logsin'>Login</button>
                        <button onClick = {() => isLogin(false)} className='logsin'>Sign Up</button>
                    </div>
                    <div>
                        {login?<Login/>:<Signup/>}
                    </div>
                </div>
            </div>
            <div className='right' style={{color:'white'}}>
                <h1>Quotes section</h1>
            </div>
        </div>
    );
}
export default Home;
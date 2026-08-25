import './App.css';
import {Routes, Route,useNavigate,Link} from 'react-router-dom';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import Home from './components/Home.jsx';
import Signup from './components/Signup.jsx';

function App(){
  return(
    <div>
      <Routes>
        <Route path = '/' element = {<Home />} />
        <Route path = '/dashboard' element = {<Dashboard />} />
      </Routes>

    </div>
  );
}

export default App;
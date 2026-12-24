import   Loginregister   from './components/Loginregister';
import Login from './components/Login';
import Register from './components/Register';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './content/ProtectedRoute';
import '../src/css/utilities.css'


function App(){


return(
  <>
    <Routes>
      <Route path='/' element={<Loginregister />}></Route>
      <Route path='login' element={ <Login/> }></Route>
      <Route path='register' element={ <Register/> }></Route>
      <Route element={<ProtectedRoute/>}>
        <Route path='dashboard' element={ <Dashboard/> }></Route>
      </Route>
    </Routes>
  </>
)
   
   

}

export default App
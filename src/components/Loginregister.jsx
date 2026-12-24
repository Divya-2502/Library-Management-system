import { Link } from 'react-router-dom'
import loginbooks from '../assets/login_img.png'
import '../css/login-register.css'

function LoginRegister(){
    return(
        <div className="login-register">
            <div className='login-register-inner row w-25'>
                <div className='col-sm-12'><img src={loginbooks} alt='login image' className='img-fluid'/></div>
                <div className='col-sm-12 d-flex justify-content-center'>
                    <Link to='login' className='me-3 logreg-link'>LOGIN</Link>
                    <Link to='register' className='logreg-link'>REGISTER</Link>
                </div>
            </div>
        </div>
    )
}

export default LoginRegister
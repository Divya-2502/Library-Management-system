import registerbookimage from '../assets/register_page_book.png'
import '../css/register.css'
import {useForm} from 'react-hook-form'
import {useContext } from 'react';
import {Authcontext} from '../content/AuthContent';
import { useNavigate } from "react-router-dom";

function Login(){
  const {login} = useContext(Authcontext)
  const {register, handleSubmit, formState : {errors}} = useForm();
  const navigate = useNavigate();
  function submit(data){
    if(
      data.username === "admin" &&
      data.password === "Divya@1225"
    ){
      login({
        id:1,
        username:data.username
      });
      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  }
    return(
            <div className="register-page">
            <div>
              <h2>yaan..</h2>
              <p>Welcome Back!</p>
            </div>
              <div className="register-page-inner row w-50 py-5">
                  <div className='col-sm-7'><img src={registerbookimage} alt="Register Book Image" className='img-fluid' /></div>
                  <form className='col-sm-5' onClick={handleSubmit(submit)}>
                      <div className='mb-3'>
                          <label htmlFor='username-register' className='form-label'>Username</label>
                          <input type="text" id='username-register' className='form-control w-75'
                          {...register("username" , 
                          { required: "Enter username",
                            minLength: {
                              value: 2,
                              message: "Minimum 3 characters required"
                           },
                           maxLength: {
                              value: 20,
                              message: "Maximum 20 characters allowed"
                           },
                           pattern: {
                              value: /^[a-zA-Z0-9_]+$/ ,
                              message: "Only letters, numbers and underscores allowed"
                           }
                          }
                          )}
                          />
                          <p className='error-msg'>{errors.username?.message}</p>
                      </div>
                      <div className='mb-3'>
                          <label htmlFor='password-register' className='form-label'>Password</label>
                          <input type="password" id='password-register' className='form-control w-75'
                          {...register("password", 
                            {required: "Enter password",
                            minLength:{
                                value: 8,
                                message: "Minimum 8 characters required"
                            },
                            maxLength: {
                                value: 20,
                                message: "Maximum 20 characters required"
                            },
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
                                message: "Include uppercase, lowercase, number and special character"
                            }
                            }
                            )}
                          />
                          <p className='error-msg'>{errors.password?.message}</p>
                      </div>
                      <div><button type='submit' className='btn text-white fw-bold'>Login</button></div>
                  </form>
              </div>
            </div>
    )
}

export default Login
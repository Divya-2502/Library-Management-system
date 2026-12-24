import registerbookimage from '../assets/register_page_book.png'
import '../css/register.css'
import {useForm} from 'react-hook-form'

function Register(){
    
    const {register, handleSubmit, formState, watch} = useForm({mode:"onSubmit"});
    console.log(useForm());
    const {errors} = formState;
    console.log(errors);

    function submit(data){
        console.log("Form submitted successfully")
        console.log(data)
        
    }
    return(
       <div className="register-page">
           <div className="register-page-inner row w-50 py-5">
                <div className='col-sm-7'><img src={registerbookimage} alt="Register Book Image" className='img-fluid' /></div>
                <form className='col-sm-5' onSubmit={handleSubmit(submit)} noValidate>
                    <div className='mb-3'>
                        <label htmlFor='username-register' className='form-label'>Username</label>
                        <input type="text" id='username-register' className='form-control w-75' 
                        {...register("username", 
                        {required: "Enter username",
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
                        <label htmlFor='gmail-register' className='form-label'>Gmail</label>
                        <input type="email" id='gmail-register' className='form-control w-75' 
                        {...register("gmail", 
                        {required: "Enter gmail",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Enter a valid email address"
                            }
                        }

                        )}/>
                        <p className='error-msg'>{errors.gmail?.message}</p>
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
                        )}/>
                        <p className='error-msg'>{errors.password?.message}</p>
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='con-password-register' className='form-label'>Confirm Password</label>
                        <input type="password" id='con-password-register' className='form-control w-75' 
                        {...register("confirmpassword" , 
                        {required: "Enter confirm password",
                        validate: (value) =>{
                            value === watch("password") || "Passwords do not match"
                        }
                        }
                        )}/>
                        <p className='error-msg'>{errors.confirmpassword?.message}</p>
                    </div>
                    <p><span className='fw-bold'>Note: </span>Minimum wallet amount 300 registration fee 200</p>
                    <div><button type='submit' className='btn text-white fw-bold w-75'>Register</button></div>
                </form>
            </div>
       </div>
    )
}

export default Register
import { Button } from '@mui/material';
import { TextField } from '@mui/material';
import { Container } from '@mui/system';
import React,{useState} from 'react';
import { fetchPostData } from '../../client/client';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


const AuthLogin = () => {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [errors,setErrors] = useState({email:'',password:''});
    const [loginError,setLoginError] = useState('');
    const navigate = useNavigate();


    useEffect(() => {
        const isLogged = localStorage.getItem('token');
        if(isLogged){
            navigate('/');
            window.location.reload();
        }
    },[]); // this empty dependence array ensure that the effect runs only once, on mount

    // Basic email validation
    const validateEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);   // this will give true if email is correct.
    };

    // Basic password length validation
    const validatePassword = () => {
        return password.length >= 5 && password.length <= 15;
    }

    const handleLogin = async () => {
        // first we are resetting all the errors
        setErrors({email:'',password:''});

        // checking email validation
        if(!validateEmail()){
            setErrors((prevErrors) => ({...prevErrors,email:'Invalid email format.'}));
            return;
        }

        // checking password validation
        if(!validatePassword()){
            setErrors((prevErrors) => ({...prevErrors,password:'Password must be atleast 5 characters.'}));
            return;
        }

        // Add login logic from here:
        fetchPostData("/auth/token",{email,password})
        .then((response) => {
            const {token} = response.data;
            setLoginError('');
            localStorage.setItem('token',token);
            navigate('/');
            window.location.reload();
        }).catch((error)=>{
            console.error("Login error: "+error);
            setLoginError("An error occured during login.")
        })
    }

    return(
        <Container component="main" maxWidth="xs">
            <TextField
                variant="outlined"
                margin="normal"
                fullWidth
                label="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
            />
            <TextField
                variant="outlined"
                margin="normal"
                fullWidth
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
            />
            <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>
                Login
            </Button>
            {loginError && <p style={{color:'red'}}>{loginError}</p>}
        </Container>
    );
};

export default AuthLogin;

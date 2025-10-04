import { Button } from '@mui/material';
import { TextField } from '@mui/material';
import React,{useState} from 'react';
import { fetchPostDataWithAuth } from '../../client/client';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const AddAlbumForm = () => {
    const [formData,setFormData] = useState({
        name:'',
        description:''
    });
    const [errors,setErrors] = useState({
        name:'',
        description:''
    });
    const navigate = useNavigate();

    // this empty dependence array ensure that the effect runs only once, on mount
    // this also check if user is not loginned it redirects it to /login
    useEffect(() => {
            const isLogged = localStorage.getItem('token');
            if(!isLogged){
                navigate('/login');
                window.location.reload();
            }
        },[]); 

    // This function invokes on every input change of name and description
    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]:value,
        }));
    };

  const handleSubmit = async (e) => {
        // This will remove the pre entered value in the columns    
        e.preventDefault();

        // Validation
        let isValid = true;
        const newErrors = {name:'', description:''};

        // checking name validation
        if(!formData.name.trim()){
            newErrors.name = 'Name is required.';
            isValid=false;
        }

        // checking description validation
        if(!formData.description.trim()){
            newErrors.name = 'Description is required.';
            isValid=false;
        }

        setErrors(newErrors);



        // Add login logic from here:
        if(isValid){
            const payload = {
                name: formData.name,
                description: formData.description
            };
            fetchPostDataWithAuth("/albums/add",payload)
            .then((response) => {
                alert(response.data);
                navigate('/login');
            }).catch((error)=>{
                console.error("Login Error: ",error);
            });
            console.log("Form submitted: ");
            navigate("/");
        }
  };

  return(
        <form onSubmit={handleSubmit}>
            <TextField
                fullWidth
                label="Name"
                variant="outlined"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={!!errors.name}
                helperText={errors.name}
                margin="normal"
            />
            <TextField
                fullWidth
                label="Description"
                variant="outlined"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                error={!!errors.description}
                helperText={errors.description}
                multiline
                rows={4}
                margin="normal"
            />
            <Button type="submit" variant="contained" color="primary">
                Add Album
            </Button>
        </form>
    );
};

export default AddAlbumForm;

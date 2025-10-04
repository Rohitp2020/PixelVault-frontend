import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Button, Typography, Grid, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import {useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { fetchPostFileUploadWithAuth } from 'client/client';

 
const PhotoUpload = () => {
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get('id');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
        console.log("Files updated:", files);
  }, [files]);

  const onDrop = useCallback((acceptedFiles) => {
        setFiles(prevFiles => {
        const newFiles = acceptedFiles.map(file =>
            Object.assign(file, { preview: URL.createObjectURL(file) })
        );
        return [...prevFiles, ...newFiles]   // ...prevFiles: expand the old files array
            .filter(             
            (file, index, self) =>
            index === self.findIndex(f => f.name === file.name && f.size === file.size)
        );
        });
    }, []);

 
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/*',
    multiple: true
  });
 
  const handleUpload = async () => {
    setProcessing(true);
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
 
    try {
      console.log("This is my file: "+formData);
      fetchPostFileUploadWithAuth('/albums/'+id+'/photos',formData)
      .then(
        res => {
          console.log(res.data);
          alert('Upload Successful: '+ res.data[0].SUCCESS);
          navigate("/album/show?id="+id);
        }
      );
      setFiles([]);
      
    } catch (error) {
      alert('Upload Failed: ',res.data[0].ERROR);
      console.error('Upload Failed', error);
    }
  };
 
  return (
    <Box>
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed #1976d2',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: '#f0f0f0'
        }}
      >
        <input {...getInputProps()} />
        <Typography variant="h6">Drag & Drop Photos Here or Click to Select</Typography>
      </Box>
      
      {files.length > 0 && (
        <Grid container spacing={2} mt={2}>
          {files.map((file, index) => (
            <Grid item key={index}>
              <img
                src={file.preview}
                alt="Preview"
                width={100}
                height={100}
                style={{ objectFit: 'cover', borderRadius: '8px' }}
              />
            </Grid>
          ))}
        </Grid>
      )}
 
      {/* <Button
        variant="contained"
        color="primary"
        onClick={handleUpload}
        disabled={files.length === 0}
        sx={{ mt: 2 }}
      >
        Upload Photos
      </Button> */}

      <Grid container spacing={2}>
  <Grid item xs={12}>
    <Button
      variant="contained"
      color="primary"
      onClick={handleUpload}
      disabled={files.length === 0 || processing} // also disable while uploading
      fullWidth
      sx={{ mt: 2 }}
    >
      {processing ? (
        <CircularProgress size={24} color="inherit" />
      ) : (
        "Upload Photos"
      )}
    </Button>
  </Grid>
</Grid>
    </Box>
  );
};
 
export default PhotoUpload;
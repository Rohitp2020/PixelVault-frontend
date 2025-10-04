import React from 'react';
import Header from './albums/header';
import { useEffect, useState } from "react";
import {useNavigate } from 'react-router-dom';
import { fetchPostDataWithoutReqWithAuth } from 'client/client';
import { CardContent, Grid, Checkbox } from '@mui/material';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

const StyledCard = styled(Card)(({ theme }) => ({
      textAlign: 'center',
      padding: theme.spacing(3),
      borderRadius: theme.spacing(2),
      height: '250px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }));

const ShowAlbum = ({selected = [], toggleSelect, showCheckboxes = false, showHeaderButtons=false }) => {
    const [photos, setPhotos] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    //const [selected, setSelected] = useState([]);
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get('id');

    console.log("=== ShowAlbum Props Debug ===");
    console.log("selected:", selected);
    console.log("toggleSelect:", toggleSelect);
    console.log("toggleSelect type:", typeof toggleSelect);

    // On page load, fetch photos from backend or localStorage
  useEffect(() => {
        const isLogged = localStorage.getItem('token');
        if(!isLogged){
            navigate('/login');
            window.location.reload();
        }
        fetchPostDataWithoutReqWithAuth('/albums/'+id)
        .then(res => {
          console.log("photoArray response:::",res.data);
          setPhotos(res.data);
          console.log("photoArray",photos);
        })
  },[]);

  
  // const toggleSelect = (photoId) => {
  //   setSelected((prev) =>
  //     prev.includes(photoId)
  //       ? prev.filter((id) => id !== photoId) // unselect
  //       : [...prev, photoId] // select
  //   );
    
  //};

return (
  <div>
    {/*Here i am showing header for showAlbum*/}
    {!showHeaderButtons && (
    <Header />
    )}
    <div>
      <br/>
      <Grid container spacing={2}>
        {photos && photos.photos.map((photo) =>
            <Grid item key={photo.id} xs={12} sm={6} md={4} lg={3}>
              <StyledCard
                sx={{
                  position: "relative",
                  height: 250,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Checkbox at top-right */}
                {showCheckboxes && (
                  <Checkbox
                    checked={selected.includes(photo.id)}
                    onChange={(e) => {
                      e.stopPropagation();
                      toggleSelect(photo.id);
                    }}
                    sx={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      backgroundColor: "rgba(255,255,255,0.7)",
                      borderRadius: "50%",
                      zIndex: 10,
                      pointerEvents: "auto",
                    }}
                  />
                )}

                {/* Link wraps only the image and text */}
                <Link 
                  to={`http://localhost:8083/uploads/${photos.id}/photos/${photo.fileName}`}
                  style={{ pointerEvents: "auto", textDecoration: "none" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <CardContent sx={{ p: 1, pointerEvents: "none" }}>
                    <img
                      src={`http://localhost:8083/uploads/${photos.id}/thumbnails/${photo.fileName}`}
                      alt={photo.fileName}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        pointerEvents: "auto",
                      }}
                    />
                    <p
                      style={{
                        marginTop: "8px",
                        fontSize: "0.9rem",
                        color: "black",
                        textAlign: "center",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        pointerEvents: "auto",
                      }}
                    >
                      {photo.photo_name}
                    </p>
                  </CardContent>
                </Link>
              </StyledCard>
            </Grid>
          )
        }
      </Grid>
    </div>
  </div>
);


 
};
export default ShowAlbum;
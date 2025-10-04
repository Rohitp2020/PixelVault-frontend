import React from 'react';
import Header from './albums/header';
import  ShowAlbum  from './albumShow';
import { useState } from "react";
import { deleteAlbumWithAuth, deleteAlbumPhotosWithAuth } from 'client/client';
import {useLocation} from 'react-router-dom';
import {useNavigate } from 'react-router-dom';

function DeletePhoto() {
  const [selected, setSelected] = useState([]); // parent owns state
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get('id');
  const navigate = useNavigate();

  const toggleSelect = (photoId) => {
    setSelected((prev) =>
      prev.includes(photoId) ? prev.filter((id) => id !== photoId) : [...prev, photoId]
    );
  };

  const handleDeleteAlbum = () => {
    console.log("Deleting album handleDeleteAlbum:", selected); // Header button uses this
    const isLogged = localStorage.getItem('token');
            if(!isLogged){
                navigate('/login');
                window.location.reload();
            }
            deleteAlbumWithAuth('/albums/'+id+'/delete')
            .then(res => {
              alert(res);
              navigate("/");
            })
            
  };

  const handleDeleteAlbumPhotos = () => {
    console.log("Deleting album handleDeleteAlbum:", selected); // Header button uses this
    const isLogged = localStorage.getItem('token');
            if(!isLogged){
                navigate('/login');
                window.location.reload();
            }
            // as if user selects multiple photos to delete then looped.
            selected.map((select)=>{
              deleteAlbumPhotosWithAuth('/albums/'+id+'/photos/'+select+'/delete')
              .then(() => {
                window.location.reload();
              })
            });
            
  };

  console.log("=== DeletePhoto Render ===");
  console.log("Passing toggleSelect:", toggleSelect);

  return (
    <div>
      <Header showHeaderButtons={true} deleteAlbum={handleDeleteAlbum} deletePhoto={handleDeleteAlbumPhotos}/>
      <ShowAlbum selected={selected} toggleSelect={toggleSelect} showCheckboxes={true} showHeaderButtons={true}/>
    </div>
  );
}

export default DeletePhoto;
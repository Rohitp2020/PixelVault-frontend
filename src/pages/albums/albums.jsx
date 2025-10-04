// project imports
import React,{useState} from 'react';
import {useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { CardContent, Grid } from '@mui/material';
import { fetchGetDataWithAuth } from '../../client/client';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import { Link } from 'react-router-dom';

    const brightPopColors = [
      "#FFBE4D", "#FF5035", "#FF5EAD", "#00B8DD", "#0627B0",
      "#36873F", "#9A1DFF", "#009588", "#CA4F60", "#91E63",
      "#F44336", "#673AB7", "#3F51B5", "#2196F3", "#03A9F4",
      "#00BCD4", "#009688", "#4CAF50", "#8BC34A", "#CDDC39",
      "#FFEB3B", "#FFC107", "#FF9800", "#FF5722", "#795548",
      "#9E9E9E", "#607D8B", "#E91E63", "#AB47BC", "#7E57C2",
      "#5C6BC0", "#42A5F5", "#29B6F6", "#26C6DA", "#26A69A",
      "#66BB6A", "#9CCC65", "#D4E157", "#FFEE58", "#FFCA28",
      "#FFA726", "#FF7043", "#8D6E63", "#BDBDBD", "#78909C",
      "#FF4081", "#7C4DFF", "#536DFE", "#448AFF", "#40C4FF",
      "#18FFFF", "#64FFDA", "#69F0AE", "#B2FF59", "#EEFF41",
      "#FFFF00", "#FFD740", "#FFAB40", "#FF6E40", "#FF1744",
      "#F50057", "#D500F9", "#651FFF", "#3D5AFE", "#2979FF",
      "#00B0FF", "#00E5FF", "#1DE9B6", "#00E676", "#76FF03",
      "#C6FF00", "#FFEA00", "#FFC400", "#FF9100", "#FF3D00",
      "#DD2C00", "#AA00FF", "#6200EA", "#304FFE", "#2962FF",
      "#0091EA", "#00B8D4", "#00BFA5", "#00C853", "#64DD17",
      "#AEEA00", "#FFD600", "#FFAB00", "#FF6D00", "#FF5722",
      "#E64A19", "#BF360C", "#3E2723", "#212121", "#263238"
    ];


    const getRandomColor = () => {
      const randomIndex = Math.floor(Math.random() * brightPopColors.length);
      return brightPopColors[randomIndex];
    }

    const StyledCard = styled(Card)(({ theme }) => ({
      backgroundColor: getRandomColor(),
      textAlign: 'center',
      padding: theme.spacing(3),
      borderRadius: theme.spacing(2),
      height: '250px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }));

const AlbumDynamicGridPage = () => {
  const [dataArray,setDataArray] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
        const isLogged = localStorage.getItem('token');
        if(!isLogged){
            navigate('/login');
            window.location.reload();
        }
        fetchGetDataWithAuth("/albums/fetch")
        .then(res => {
          setDataArray(res.data);
          console.log("dataArray",dataArray);
        })
  },[]); 

  
  return (
    <Grid container spacing={2}>
      {dataArray.map((data, index) => (
        <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
          <Link to={`/album/show?id=${data.id}`}>
          <StyledCard sx={{ backgroundColor: getRandomColor() }}>
            <CardContent>
              <h1 style={{ fontSize: "2rem", margin: 0, color: "white" }}>
                {data.name}
              </h1>
            </CardContent>
          </StyledCard>
          </Link>
        </Grid>
      ))}
    </Grid>
  );
};

export default AlbumDynamicGridPage;

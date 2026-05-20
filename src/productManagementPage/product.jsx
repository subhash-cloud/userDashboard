import React,{useState, useEffect} from "react";
import { Card, Typography, CardMedia, CardHeader, IconButton,Avatar,MoreVertIcon,CardContent, CardActions,FavoriteIcon, ExpandMoreIcon } from '@mui/material';

function Product(){

    const [data, setData]=useState([])

    const findData=async ()=>{
         let rawData= await fetch("https://dummyjson.com/recipes");


         let newData=rawData.json()

         setData(newData.recipes)
    }


    useEffect(()=>{
 findData();
    }, [])


    return(
   <>

   data.map((arr, index)=>{
       <Card  key={index} sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            R
          </Avatar>
        }
      
        title="Shrimp and Chorizo Paella"
        subheader="September 14, 2016"
      />
      <CardMedia
        component="img"
        height="194"
        image={arr.image}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         
        </Typography>
      </CardContent>
     
     
        <CardContent>
          <Typography sx={{ marginBottom: 2 }}> content:{arr.instructions}</Typography>
          
         
        </CardContent>
       <button>Add</button>
    </Card>
   })
 
   </>
    )
   
}

export default Product;
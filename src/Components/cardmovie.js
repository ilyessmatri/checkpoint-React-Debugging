import Card from 'react-bootstrap/Card';
import Rating from '@mui/material/Rating';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const CardMovie=({el})=>{
    const [showMore, setShowMore] = useState(false);
    return(
        <Card style={{ width: '18rem' }}>
      <Link to={`/Description/${el.id}`}>
         <Card.Img style={{width:"287px", height:"407px"}} variant="top" src={el.posterURL} />
      </Link>    
     
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text>
            {
                showMore ? el.description : el.description.substr(0,50)
            }

            <button className={showMore ? "showLess" :"showMore"} onClick={()=> setShowMore(!showMore)}>{showMore ? "Show less" : "Show more"}</button>

        </Card.Text>
        <Rating name="read-only" value={el.rating} readOnly />
   
      </Card.Body>
    </Card>
    )
}

export default CardMovie

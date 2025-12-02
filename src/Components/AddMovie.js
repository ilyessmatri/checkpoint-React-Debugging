import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { Rating } from '@mui/material';

const AddMovie=({movies, setMovies})=>{
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [posterURL, setPosterURL] = useState('')
    const [rating, setRating] = useState(0)

    const handleAdd=()=>{

        if(title === "" || description === "" || posterURL === "" || rating === 0){
            alert('Ya foulen fi9')
        }else{
        setMovies([...movies, {title, description, posterURL, rating, id : Math.random()}])
        setTitle('')
        setDescription('')
        setPosterURL('')
        setRating(0)
        handleClose()
        }

        
    }
    return(
        <>
      <Button variant="success" onClick={handleShow}>
        +
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
             <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control value={title} onChange={(e)=> setTitle(e.target.value)}  type="text" placeholder="Enter title" />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control value={description} onChange={(e)=> setDescription(e.target.value)}  type="text" placeholder="Enter decription" />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Image</Form.Label>
                    <Form.Control value={posterURL} onChange={(e)=> setPosterURL(e.target.value)} type="text" placeholder="Enter image" />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Rating</Form.Label>
                    <br/>
                    <Rating value={rating} onChange={(e)=> setRating(e.target.value)}/>
                </Form.Group>

              
           
                </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            ADD
          </Button>
        </Modal.Footer>
      </Modal>
    </>
    )
}

export default AddMovie
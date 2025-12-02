import { Button, Card, Container } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom"

const MovieDescription = ({ movies }) => {
    const { id } = useParams()
    const found = movies.find((el) => el.id === id)
    const navigate = useNavigate()

    return (
        <Container className="d-flex justify-content-center mt-5">
            <Card style={{ width: "60rem", padding: "20px", borderRadius: "20px", boxShadow: "0px 4px 15px rgba(0,0,0,0.2)" }}>
                
                <h1 className="text-center mb-4" style={{ fontWeight: "700" }}>
                    🎬 Movie Description
                </h1>

                <Card.Img 
                    src={found.posterURL} 
                    alt="Poster"
                    style={{ 
                        borderRadius: "15px",
                        maxHeight: "500px",
                        objectFit: "cover"
                    }}
                />

                <Card.Body className="mt-4">
                    <Card.Title style={{ fontSize: "2rem", fontWeight: "600" }}>
                        {found.title}
                    </Card.Title>

                    <Card.Text style={{ fontSize: "1.2rem", lineHeight: "1.6", opacity: 0.8 }}>
                        {found.description}
                    </Card.Text>

                    <div className="mt-4 d-flex justify-content-center">
                        <iframe 
                            width="100%" 
                            height="400"
                            style={{ borderRadius: "15px" }}
                            src={found.trailer}
                            title="YouTube video player"
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className="text-center mt-4">
                        <Button 
                            variant="dark"
                            style={{
                                padding: "10px 30px",
                                borderRadius: "30px",
                                fontSize: "1.1rem"
                            }}
                            onClick={() => navigate("/")}
                        >
                            ⬅ Go Home
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default MovieDescription
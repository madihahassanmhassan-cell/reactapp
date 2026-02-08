import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Card, Alert } from 'react-bootstrap';
import Products from '../data/Products';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [showAlert, setShowAlert] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h3>Product not found</h3>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </Container>
    );
  }
  const handleAddToCart = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <Container className="py-5">
      {showAlert && (
        <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
          Added to cart!
        </Alert>
      )}

      <Row>
        <Col md={6} className="mb-4">
          <Card>
            <Card.Img 
              variant="top" 
              src={product.image}
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>

        <Col md={6}>
          <h1 className="fw-bold">{product.name}</h1>
          <div className="mb-3">
            <span className="text-warning">
              {'⭐'.repeat(Math.floor(product.rating))}
            </span>
            <span className="ms-2">({product.reviews} reviews)</span>
          </div>

          <Card className="mb-3">
            <Card.Body>
              <div className="d-flex align-items-center gap-3">
                <h2 className="text-success mb-0">${product.price}</h2>
                {product.originalPrice > product.price && (
                  <>
                    <h4 className="text-muted text-decoration-line-through mb-0">
                      ${product.originalPrice}
                    </h4>
                    <Badge bg="danger">{discountPercentage}% OFF</Badge>
                  </>
                )}
              </div>
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body>
              <h5>Description</h5>
              <p>{product.description}</p>
            </Card.Body>
          </Card>

          {product.inStock && (
            <Card>
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={4}>
                    <label className="fw-bold">Quantity:</label>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        variant="outline-secondary"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </Button>
                      <span className="fw-bold mx-2">{quantity}</span>
                      <Button
                        variant="outline-secondary"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </Col>
                  <Col md={8}>
                    <div className="d-flex gap-2">
                      <Button
                        variant="primary"
                        className="flex-grow-1"
                        onClick={handleAddToCart}
                      >
                        🛒 Add to Cart
                      </Button>
                      <Button
                        variant="warning"
                        className="flex-grow-1"
                        onClick={() => navigate('/cart')}
                      >
                        Buy Now
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetails;
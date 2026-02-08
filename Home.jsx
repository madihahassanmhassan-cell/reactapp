import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import products, { categories, featuredProducts } from '../data/Products';
function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="fw-bold mb-3">Welcome to E-Shop</h1>
              <p className="lead mb-4">
                Discover amazing products at unbeatable prices.
              </p>
              <Button as={Link} to="/Products" variant="light" className="px-4">
                Shop Now 🛍️
              </Button>
            </Col>
            <Col md={6} className="text-center">
              <img 
                src="https://picsum.photos/500/300?random=10" 
                alt="Shopping" 
                className="img-fluid rounded"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-4">Shop by Category</h2>
          <Row>
            {categories.map((category) => (
              <Col md={4} key={category.id} className="mb-4">
                <Card className="text-center h-100">
                  <Card.Body>
                    <Card.Title>{category.name}</Card.Title>
                    <Card.Text>{category.count} Products</Card.Text>
                    <Button as={Link} to="/products" variant="outline-primary">
                      Browse
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-4">Featured Products</h2>
          <Row>
            {featuredProducts.map((product) => (
              <Col lg={4} md={6} key={product.id} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/products" variant="primary" className="px-5">
              View All Products →
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Home;
import { useState } from 'react';
import { Container, Row, Col, Form, Card, Button } from 'react-bootstrap';
import ProductCard from '../components/common/ProductCard';
import Products, { categories } from '../data/Products';

function ProductListing() {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    let result = [...products];

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setFilteredProducts(products);
  };

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">All Products</h2>

      <Row>
        {/* Filters */}
        <Col lg={3} className="mb-4">
          <Card className="mb-3">
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Search</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="All">All</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Button variant="primary" onClick={handleSearch} className="w-100 mb-2">
                Apply Filters
              </Button>
              <Button variant="outline-secondary" onClick={clearFilters} className="w-100">
                Clear Filters
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Products */}
        <Col lg={9}>
          <div className="d-flex justify-content-between mb-4">
            <h5>Showing {filteredProducts.length} products</h5>
          </div>

          {filteredProducts.length > 0 ? (
            <Row>
              {filteredProducts.map((product) => (
                <Col lg={4} md={6} key={product.id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          ) : (
            <Card className="text-center py-5">
              <Card.Body>
                <h4>No Products Found</h4>
                <Button variant="primary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default ProductListing;
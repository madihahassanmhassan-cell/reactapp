import { Container, Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import Products from '../data/Products';

function AdminDashboard() {
  const stats = [
    { title: "Total Products", value: products.length, color: "primary" },
    { title: "Total Orders", value: "24", color: "success" },
    { title: "Total Revenue", value: "$2,845", color: "warning" },
    { title: "Active Users", value: "156", color: "info" }
  ];

  const orders = [
    { id: 1, customer: "John Doe", amount: "$299", status: "Completed" },
    { id: 2, customer: "Jane Smith", amount: "$149", status: "Pending" },
    { id: 3, customer: "Bob Johnson", amount: "$89", status: "Processing" }
  ];

  return (
    <Container fluid className="py-4">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      {/* Stats Cards */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col lg={3} md={6} key={index} className="mb-3">
            <Card className={`border-0 bg-${stat.color} text-white`}>
              <Card.Body>
                <h6 className="card-title">{stat.title}</h6>
                <h2 className="fw-bold">{stat.value}</h2>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        {/* Products Table */}
        <Col lg={8} className="mb-4">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Products</h5>
              <Button variant="primary" size="sm">+ Add Product</Button>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.slice(0, 5).map(product => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>${product.price}</td>
                      <td>
                        <Badge bg={product.inStock ? "success" : "danger"}>
                          {product.inStock ? "In Stock" : "Out"}
                        </Badge>
                      </td>
                      <td>
                        <Button size="sm" variant="outline-primary" className="me-2">
                          Edit
                        </Button>
                        <Button size="sm" variant="outline-danger">
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Recent Orders */}
        <Col lg={4}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Recent Orders</h5>
            </Card.Header>
            <Card.Body>
              <Table borderless size="sm">
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.amount}</td>
                      <td>
                        <Badge bg={
                          order.status === "Completed" ? "success" :
                          order.status === "Pending" ? "warning" : "primary"
                        }>
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminDashboard;
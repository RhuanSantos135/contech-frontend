import { Button, Form } from "react-bootstrap";

function Login() {
  return (
    <Form
      style={{
        padding: "20px",
        borderRadius: "5px",
        maxWidth: "400px",
        margin: "20px auto",
      }}
    >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Usuario</Form.Label>
        <Form.Control type="text" placeholder="User" />
        <Form.Text className="text-muted">
          Não compartilharemos seu usuario com ninguém.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Senha</Form.Label>
        <Form.Control type="password" placeholder="Password" />
      </Form.Group>

      <Button
        style={{ backgroundColor: "#ffbf69", border: "none" }}
        variant="primary"
        type="submit"
      >
        Login
      </Button>
    </Form>
  );
}

export default Login;

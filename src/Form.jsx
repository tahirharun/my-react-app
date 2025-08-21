import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 15px;
`;

const Input = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
`;

const Button = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: #0056b3;
  }
`;

function Form({ onLogIn }) {
  const [username, setUsername] = useState("");

  const handleSubmit = () => {
    if (username.trim() !== "") {
      onLogIn(username);
    } else {
      alert("Please enter a username");
    }
  };

  return (
    <Container>
      <h2>Login</h2>
      <Input
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Enter your phone number"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <Button onClick={handleSubmit}>Log In</Button>
    </Container>
  );
}

export default Form

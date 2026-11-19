import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  function register() {
    if (name == "" || email == "" || password == "" || confirmPassword == "") {
      setMessage("Please enter all fields!");
    } else if (!email.includes("@")) {
      setMessage("Invalid Email Address!");
    } else if (password.length < 6) {
      setMessage("Password must contain at least 6 characters!");
    } else if (password != confirmPassword) {
      setMessage("Passwords do not match!");
    } else {
      setMessage("Registration Successful!");
    }
  }
  return (
    <View style={{ padding: 30 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Student Registration
      </Text>

      <Text>Full Name</Text>
      <TextInput
        placeholder="Enter full name"
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

      <Text>Email Address</Text>
      <TextInput
        placeholder="Enter email address"
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

      <Text>Password</Text>
      <TextInput
        placeholder="Enter password"
        secureTextEntry={true}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

      <Text>Confirm Password</Text>
      <TextInput
        placeholder="Confirm password"
        secureTextEntry={true}
        onChangeText={setConfirmPassword}
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
      />

      <Pressable
        onPress={register}
        style={{
          backgroundColor: "blue",
          padding: 12,
          marginTop: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Register</Text>
      </Pressable>

      <Text style={{ marginTop: 15, fontSize: 16 }}>{message}</Text>
    </View>
  );
}

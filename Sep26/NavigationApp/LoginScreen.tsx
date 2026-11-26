import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Check login details
  const handleLogin = () => {
    setError("");

    if (username === "admin" && password === "123") {
      navigation.replace("Home");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 25,
        }}
      >
        Login
      </Text>

      {/* Username */}
      <TextInput
        placeholder="Enter Username"
        value={username}
        onChangeText={setUsername}
        style={{
          borderWidth: 1,
          width: "100%",
          padding: 12,
          marginBottom: 15,
          borderRadius: 8,
        }}
      />

      {/* Password */}
      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          width: "100%",
          padding: 12,
          marginBottom: 15,
          borderRadius: 8,
        }}
      />

      {/* Login Button */}
      <Pressable
        onPress={handleLogin}
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          width: "100%",
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Login
        </Text>
      </Pressable>

      {/* Error Message */}
      <Text
        style={{
          color: "red",
          marginTop: 15,
        }}
      >
        {error}
      </Text>
    </View>
  );
}

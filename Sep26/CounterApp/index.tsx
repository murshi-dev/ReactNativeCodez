import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Count: {count}</Text>

      {/* Increase */}
      <Pressable
        onPress={() => setCount(count + 1)}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "darkgreen" : "green",
          padding: 10,
          marginTop: 10,
        })}
        disabled={count === 5}
      >
        <Text style={{ color: "white" }}>Increase</Text>
      </Pressable>

      {/* Decrease*/}
      <Pressable
        onPress={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "darkred" : "red",
          padding: 10,
          marginTop: 10,
        })}
        disabled={count === 0}
      >
        <Text style={{ color: "white" }}>Decrease</Text>
      </Pressable>

      {/* Reset */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "gray" : "black",
          padding: 10,
          marginTop: 10,
        })}
      >
        <Text style={{ color: "white" }}>Reset</Text>
      </Pressable>
    </View>
  );
}

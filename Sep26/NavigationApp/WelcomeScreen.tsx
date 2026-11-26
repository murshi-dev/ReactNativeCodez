import { View, Text, Pressable } from "react-native";
export default function WelcomeScreen({ navigation }: any) {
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
          color: "#2563EB",
        }}
      >
        Welcome!
      </Text>

      <Text
        style={{
          fontSize: 16,
          marginTop: 15,
        }}
      >
        Welcome to the Profile Directory App
      </Text>

      {/* View Profiles Button */}
      <Pressable
        onPress={() => navigation.navigate("Profile")}
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          width: 220,
          borderRadius: 10,
          marginTop: 25,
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
          View Profiles
        </Text>
      </Pressable>
    </View>
  );
}

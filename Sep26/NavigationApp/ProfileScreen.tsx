import { View, Text, Pressable, } from "react-native";

export default function ProfileScreen({ navigation }: any) {

  return (

    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    }}>

      <Text style={{
        fontSize: 25,
        color: "blue",
        fontWeight: "bold",
      }}>
        Profiles
      </Text>

      {/* Ali Button */}
      <Pressable
        onPress={() =>
          navigation.navigate("Details", {
            name: "Ali",
            job: "Developer",
            description: "Builds mobile apps",
            image: require("../../assets/images/ali.jpg"),
          })
        }
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          marginTop: 20,
          width: 220,
          borderRadius: 10,
          alignItems: "center",
        }}
      >

        <Text style={{ color: "white", fontSize: 18 }}>
          Ali
        </Text>
      </Pressable>

      {/* John Button */}
      <Pressable
        onPress={() =>
          navigation.navigate("Details", {
            name: "John",
            job: "Designer",
            description: "Designs UI/UX",
            image: require("../../assets/images/john.jpg"),
          })
        }
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          marginTop: 15,
          width: 220,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 18 }}>
          John
        </Text>
      </Pressable>

      {/* Siti Button */}
      <Pressable
        onPress={() =>
          navigation.navigate("Details", {
            name: "Siti",
            job: "Manager",
            description: "Manages projects",
            image: require("../../assets/images/siti.jpg"),
          })
        }
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          marginTop: 15,
          width: 220,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 18 }}>
          Siti
        </Text>
      </Pressable>

      {/* Logout Button */}
      <Pressable
        onPress={() => navigation.replace("Login")}
        style={{
          backgroundColor: "red",
          padding: 12,
          marginTop: 30,
          width: 220,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Logout
        </Text>
      </Pressable>

    </View>
  );
}

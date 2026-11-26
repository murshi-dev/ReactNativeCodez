import { View, Text, Image, Pressable, } from "react-native";

export default function ProfileDetailScreen({ route, navigation }: any) {

  // Receive information from Profiles screen
  const { name, job, description, image } = route.params;

  return (

    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    }}>

      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 20,
      }}>
        Profile Details
      </Text>

      {/* Profile Image */}
      <Image
        source={image}
        style={{
          width: 150,
          height: 150,
          borderRadius: 75,
        }}
      />

      {/* Profile Information */}
      <Text style={{
        fontSize: 20,
        marginTop: 20,
      }}>
        Name: {name}
      </Text>

      <Text style={{ fontSize: 18, marginTop: 10 }}>
        Job: {job}
      </Text>

      <Text style={{ fontSize: 16, marginTop: 10 }}>
        Description: {description}
      </Text>

      {/* Back Button */}
      <Pressable
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: "#2563EB",
          padding: 12,
          marginTop: 25,
          width: 180,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Go Back
        </Text>
      </Pressable>

    </View>
  );
}

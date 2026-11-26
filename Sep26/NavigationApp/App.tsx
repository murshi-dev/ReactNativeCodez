import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ProfileDetailScreen from "./src/screens/ProfileDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {

  return (
       //NavigationContainer--manages the navigation system

    <NavigationContainer>
            {/* Stack.Navigator -- contains all the screens in the app */}
        {/* Stack.Screen -- contains the details of individual screen*/}
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="Home" component={WelcomeScreen} />

        <Stack.Screen name="Profile" component={ProfileScreen} />

        <Stack.Screen name="Details" component={ProfileDetailScreen} />

      </Stack.Navigator>

    </NavigationContainer>
  );
}

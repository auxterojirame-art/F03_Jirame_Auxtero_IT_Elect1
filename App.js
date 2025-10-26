import React, { useRef } from "react";
import {
  View,
  Text,
  TouchableWithoutFeedback,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

import Chat from "./Chat";
import Comment from "./Comment";

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  const chatScale = useRef(new Animated.Value(1)).current;
  const commentScale = useRef(new Animated.Value(1)).current;

  const onPressIn = (scaleValue) => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = (scaleValue, navigateTo) => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start(() => navigateTo());
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E91E63" />

      {/* Header Section */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="account-group" size={60} color="#fff" />
        <Text style={styles.appTitle}>InsideTMC</Text>
        <Text style={styles.subtitle}>Connect. Chat. Comment.</Text>
      </View>

      {/* Animated Buttons Section */}
      <View style={styles.buttonContainer}>
        <TouchableWithoutFeedback
          onPressIn={() => onPressIn(chatScale)}
          onPressOut={() =>
            onPressOut(chatScale, () => navigation.navigate("Chat"))
          }
        >
          <Animated.View
            style={[styles.cardButton, { transform: [{ scale: chatScale }] }]}
          >
            <Ionicons name="chatbubbles" size={28} color="#E91E63" />
            <Text style={styles.cardText}>Go to Chat</Text>
          </Animated.View>
        </TouchableWithoutFeedback>

        <TouchableWithoutFeedback
          onPressIn={() => onPressIn(commentScale)}
          onPressOut={() =>
            onPressOut(commentScale, () => navigation.navigate("Comment"))
          }
        >
          <Animated.View
            style={[
              styles.cardButton,
              { backgroundColor: "#E91E63", transform: [{ scale: commentScale }] },
            ]}
          >
            <MaterialCommunityIcons name="comment-text" size={28} color="#fff" />
            <Text style={[styles.cardText, { color: "#fff" }]}>
              Go to Comments
            </Text>
          </Animated.View>
        </TouchableWithoutFeedback>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>Made with 💗 by InsideTMC Dev Team</Text>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Chat" component={Chat} options={{ headerShown: false }} />
        <Stack.Screen
          name="Comment"
          component={Comment}
          options={{
            title: "Comment Section",
            headerStyle: { backgroundColor: "#E91E63" },
            headerTintColor: "#fff",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    backgroundColor: "#E91E63",
    width: "100%",
    paddingVertical: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    elevation: 8,
  },
  appTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#F8BBD0",
  },
  buttonContainer: {
    width: "90%",
    marginTop: 20,
    alignItems: "center",
  },
  cardButton: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    marginVertical: 10,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
    color: "#333",
  },
  footer: {
    position: "absolute",
    bottom: 15,
    fontSize: 14,
    color: "#888",
  },
});
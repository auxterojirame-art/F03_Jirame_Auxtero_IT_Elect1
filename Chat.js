import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Chat({ navigation }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");

  const sendMessage = () => {
    if (inputText.trim()) {
      setMessages((prev) => [
        {
          id: Date.now().toString(),
          text: inputText,
          sender: "me",
        },
        ...prev,
      ]);
      setInputText("");
    }
  };

  const renderMessage = ({ item }) => {
    const isMe = item.sender === "me";
    return (
      <View
        style={[
          styles.messageRow,
          { justifyContent: isMe ? "flex-end" : "flex-start" },
        ]}
      >
        {!isMe && (
          <Image
            source={require("./assets/jirame.png")}
            style={styles.messageProfile}
          />
        )}
        <View
          style={[
            styles.messageBubble,
            isMe ? styles.myMessage : styles.otherMessage,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: isMe ? "#fff" : "#333" },
            ]}
          >
            {item.text}
          </Text>
        </View>
        {isMe && (
          <Image
            source={require("./assets/jirame.png")}
            style={styles.messageProfile}
          />
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#FF69B4" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.leftHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Image
            source={require("./assets/jirame.png")}
            style={styles.profileImage}
          />
          <Text style={styles.userName}>Jirame</Text>
        </View>

        <View style={styles.rightHeader}>
          <Ionicons name="call-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="videocam-outline" size={24} color="#fff" style={styles.icon} />
          <Ionicons name="information-circle-outline" size={24} color="#fff" />
        </View>
      </View>

      {/* CHAT AREA */}
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.content}>
            <FlatList
              data={messages}
              inverted
              renderItem={renderMessage}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingTop: 10, paddingHorizontal: 10 }}
            />

            {/* INPUT BAR */}
            <View style={styles.inputBar}>
              <TextInput
                style={styles.input}
                value={inputText}
                onChangeText={setInputText}
                placeholder="Type a message..."
                placeholderTextColor="#999"
                returnKeyType="send"
                onSubmitEditing={sendMessage}
              />
              <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                <Ionicons name="send" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: "#FF69B4", // 💗 pink
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 15,
    elevation: 5,
    zIndex: 10,
  },
  leftHeader: { flexDirection: "row", alignItems: "center" },
  profileImage: { width: 40, height: 40, borderRadius: 50, marginLeft: 10 },
  userName: { color: "#fff", fontSize: 18, fontWeight: "bold", marginLeft: 8 },
  rightHeader: { flexDirection: "row", alignItems: "center" },
  icon: { marginHorizontal: 8 },
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#FFF0F5", // soft pink background
  },
  content: {
    flex: 1,
    marginTop: 90,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
  },
  messageProfile: {
    width: 32,
    height: 32,
    borderRadius: 50,
    marginHorizontal: 5,
  },
  messageBubble: {
    padding: 10,
    borderRadius: 20,
    maxWidth: "70%",
  },
  myMessage: {
    backgroundColor: "#FF69B4", // 💖 pink
    borderBottomRightRadius: 0,
  },
  otherMessage: {
    backgroundColor: "#FFD6E7", // light pink for others
    borderBottomLeftRadius: 0,
  },
  messageText: {
    color: "#fff",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#FFD6E7",
    backgroundColor: "#FFF",
  },
  input: {
    flex: 1,
    backgroundColor: "#FFE4EC",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 10 : 6,
    marginRight: 8,
    color: "#333",
  },
  sendButton: {
    backgroundColor: "#FF69B4",
    borderRadius: 25,
    padding: 10,
  },
});
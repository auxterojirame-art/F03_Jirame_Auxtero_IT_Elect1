import React, { useState, useEffect, useRef } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Keyboard,
  Animated,
  Platform,
  TouchableWithoutFeedback,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

import profilePic from "./assets/jirame.png";
import postImage from "./assets/jirame.png";

export default function Comment() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const keyboardHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (e) => {
        const height = e.endCoordinates.height;
        Animated.timing(keyboardHeight, {
          toValue: height,
          duration: Platform.OS === "ios" ? e.duration : 200,
          useNativeDriver: false,
        }).start();
      }
    );

    const hideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        Animated.timing(keyboardHeight, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }).start();
      }
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const addComment = () => {
    if (comment.trim() === "") return;
    const newComment = {
      id: Date.now().toString(),
      text: comment,
      profilePic,
      time: "Just now",
      likes: 0,
      liked: false,
    };
    setComments([newComment, ...comments]);
    setComment("");
    Keyboard.dismiss();
  };

  const toggleLike = (id) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.commentRow}>
      <Image source={item.profilePic} style={styles.avatar} />
      <View style={styles.commentContent}>
        <View style={styles.commentBox}>
          <Text style={styles.commentName}>Jirame</Text>
          <Text style={styles.commentText}>{item.text}</Text>
        </View>
        <View style={styles.commentActions}>
          <Text style={styles.actionTime}>{item.time}</Text>
          {item.likes > 0 && (
            <Text style={styles.actionCount}>
              {item.likes} {item.likes === 1 ? "Like" : "Likes"}
            </Text>
          )}
          <TouchableOpacity>
            <Text style={styles.actionReply}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => toggleLike(item.id)} style={styles.likeButton}>
        <MaterialCommunityIcons
          name={item.liked ? "heart" : "heart-outline"}
          size={20}
          color={item.liked ? "#FF4D6D" : "#B0B0B0"}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          {/* Post Header */}
          <View style={styles.postHeader}>
            <View style={styles.postHeaderLeft}>
              <Image source={profilePic} style={styles.avatarLarge} />
              <View>
                <Text style={styles.username}>Jirame</Text>
                <Text style={styles.postTime}>2h ago</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <Feather name="more-horizontal" size={22} color="#555" />
            </TouchableOpacity>
          </View>

          {/* Post Image */}
          <Image source={postImage} style={styles.postImage} />

          {/* Comment Header */}
          <Text style={styles.commentHeader}>Comments</Text>

          {/* Comments List */}
          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        </View>
      </TouchableWithoutFeedback>

      {/* Input Area */}
      <Animated.View style={[styles.inputWrapper, { marginBottom: keyboardHeight }]}>
        <Image source={profilePic} style={styles.avatarSmall} />
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="Write a comment..."
            placeholderTextColor="#999"
            value={comment}
            onChangeText={setComment}
            returnKeyType="send"
            onSubmitEditing={addComment}
            blurOnSubmit={false}
          />
        </View>
        {comment.length > 0 ? (
          <TouchableOpacity onPress={addComment} style={styles.sendButton}>
            <MaterialCommunityIcons name="send-circle" size={36} color="#FF4D6D" />
          </TouchableOpacity>
        ) : (
          <MaterialCommunityIcons
            name="emoticon-outline"
            size={28}
            color="#FFB6C1"
            style={{ marginLeft: 8 }}
          />
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF0F6",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#FFD6E7",
  },
  postHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarLarge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
  },
  username: {
    fontWeight: "700",
    fontSize: 16,
    color: "#D63384",
  },
  postTime: {
    fontSize: 12,
    color: "#FF85A2",
  },
  postImage: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  commentHeader: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 12,
    paddingHorizontal: 15,
    color: "#D63384",
  },
  commentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentBox: {
    backgroundColor: "#FFE6F0",
    borderRadius: 15,
    padding: 10,
    shadowColor: "#FFB6C1",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 1,
  },
  commentName: {
    fontWeight: "700",
    fontSize: 13,
    color: "#C2185B",
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    color: "#333",
    lineHeight: 18,
  },
  commentActions: {
    flexDirection: "row",
    marginTop: 5,
    marginLeft: 10,
  },
  actionTime: {
    fontSize: 11,
    color: "#888",
    marginRight: 15,
  },
  actionCount: {
    fontSize: 11,
    color: "#FF85A2",
    marginRight: 15,
  },
  actionReply: {
    fontSize: 11,
    fontWeight: "600",
    color: "#FF4D6D",
  },
  likeButton: {
    width: 30,
    alignItems: "center",
    marginTop: 5,
  },
  inputWrapper: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFF",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#FFD6E7",
    elevation: 10,
  },
  avatarSmall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 8,
  },
  inputBox: {
    flex: 1,
    backgroundColor: "#FFE6F0",
    borderRadius: 25,
    paddingHorizontal: 15,
    justifyContent: "center",
  },
  input: {
    height: 40,
    fontSize: 14,
    color: "#222",
  },
  sendButton: {
    marginLeft: 5,
  },
});
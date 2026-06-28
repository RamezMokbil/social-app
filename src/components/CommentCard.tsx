import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Comment } from "../types";

function getAvatarUrl(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6C63FF&color=fff&size=80`;
}

interface Props {
  comment: Comment;
}

export default function CommentCard({ comment }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image
          source={{ uri: getAvatarUrl(comment.name) }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{comment.name}</Text>
      </View>
      <Text style={styles.body}>{comment.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8f9fa",
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 10,
    padding: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
  },
  body: {
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },
});

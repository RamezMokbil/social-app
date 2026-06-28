import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./HomeScreen";
import { Comment } from "../types";
import { fetchComments } from "../api";
import CommentCard from "../components/CommentCard";

function getAvatarUrl(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4A90D9&color=fff&size=80`;
}

type Props = NativeStackScreenProps<RootStackParamList, "PostDetails">;

export default function PostDetailsScreen({ route }: Props) {
  const { post } = route.params;
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments(post.id)
      .then(setComments)
      .catch(() => { })
      .finally(() => setLoading(false));
  }, [post.id]);

  function renderHeader() {
    return (
      <View style={styles.postSection}>
        <View style={styles.header}>
          <Image
            source={{ uri: getAvatarUrl(post.userName) }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>{post.userName}</Text>
        </View>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>

        {/* comments section title */}
        <View style={styles.commentsHeader}>
          <Text style={styles.commentsTitle}>
            Comments {!loading && `(${comments.length})`}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => <CommentCard comment={item} />}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="small"
              color="#4A90D9"
              style={{ marginTop: 20 }}
            />
          ) : (
            <Text style={styles.emptyText}>No comments yet.</Text>
          )
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },
  postSection: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  body: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
  commentsHeader: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 20,
    fontSize: 14,
  },
});

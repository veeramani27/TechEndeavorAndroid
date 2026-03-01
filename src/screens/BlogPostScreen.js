import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Calendar, User } from 'lucide-react-native';
import api from '../services/api';

const BlogPostScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (err) {
        setError('Failed to load the article.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) return (
    <View style={styles.centerContainer}>
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );

  if (error || !blog) return (
    <View style={styles.centerContainer}>
      <Text style={styles.errorText}>{error || 'Article not found'}</Text>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backBtnText}>Back to Feed</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.meta}>
            <Calendar size={14} color="#2563eb" />
            <Text style={styles.metaText}>
              {new Date(blog.created_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
            </Text>
          </View>
          <Text style={styles.title}>{blog.title}</Text>
          <View style={styles.authorRow}>
            <View style={styles.avatar}>
              <User size={18} color="#94a3b8" />
            </View>
            <View>
              <Text style={styles.authorLabel}>Author</Text>
              <Text style={styles.authorName}>{blog.author?.username || 'TechEndeavor Writer'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.content}>{blog.content}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  scrollContent: { padding: 24 },
  header: { marginBottom: 32 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  metaText: { color: '#2563eb', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 32, fontWeight: '900', color: '#0f172a', lineHeight: 40, marginBottom: 24 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f1f5f9' },
  avatar: { width: 40, height: 40, backgroundColor: '#f8fafc', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  authorLabel: { fontSize: 10, fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' },
  authorName: { fontSize: 16, fontWeight: 'bold', color: '#0f172a' },
  contentContainer: { marginTop: 8 },
  content: { fontSize: 18, lineHeight: 28, color: '#334155' },
  errorText: { color: '#ef4444', fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  backBtn: { padding: 12 },
  backBtnText: { color: '#2563eb', fontWeight: 'bold' }
});

export default BlogPostScreen;

import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, SafeAreaView, RefreshControl } from 'react-native';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react-native';
import api from '../services/api';

const HomeScreen = ({ navigation }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBlogs = async (page) => {
    try {
      const response = await api.get(`/blogs/?page=${page}&limit=25`);
      setBlogs(response.data.items);
      setTotalPages(response.data.total_pages);
      setCurrentPage(response.data.page);
    } catch (err) {
      setError('Failed to connect to the TechEndeavor API.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBlogs(currentPage);
  }, [currentPage]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchBlogs(1);
  };

  const groupedBlogs = useMemo(() => {
    const groups = blogs.reduce((acc, blog) => {
      const date = new Date(blog.created_at).toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      if (!acc[date]) acc[date] = [];
      acc[date].push(blog);
      return acc;
    }, {});
    return Object.entries(groups).map(([date, items]) => ({ date, items }));
  }, [blogs]);

  const renderBlogItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.blogCard}
      onPress={() => navigation.navigate('BlogPost', { id: item.id })}
      activeOpacity={0.7}
    >
      <View style={styles.blogContent}>
        <Text style={styles.blogTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.blogSnippet} numberOfLines={2}>{item.content}</Text>
      </View>
      <View style={styles.readMoreContainer}>
        <Text style={styles.readMoreText}>Read</Text>
        <ArrowRight size={16} color="#2563eb" />
      </View>
    </TouchableOpacity>
  );

  const renderGroup = ({ item }) => (
    <View key={item.date} style={styles.groupContainer}>
      <View style={styles.dateHeader}>
        <Text style={styles.dateHeaderText}>{item.date}</Text>
      </View>
      {item.items.map((blog) => (
        <React.Fragment key={blog.id}>
          {renderBlogItem({ item: blog })}
        </React.Fragment>
      ))}
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={groupedBlogs}
        renderItem={renderGroup}
        keyExtractor={(item) => item.date}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={() => (
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>The Engineering Journal</Text>
            <Text style={styles.heroSubtitle}>Today’s Reading, Tomorrow’s Insight.</Text>
          </View>
        )}
        ListFooterComponent={() => totalPages > 1 && (
          <View style={styles.pagination}>
            <TouchableOpacity 
              disabled={currentPage === 1}
              onPress={() => setCurrentPage(currentPage - 1)}
              style={[styles.pageButton, currentPage === 1 && styles.disabledButton]}
            >
              <ChevronLeft color={currentPage === 1 ? "#94a3b8" : "#334155"} />
            </TouchableOpacity>
            <Text style={styles.pageText}>Page {currentPage} of {totalPages}</Text>
            <TouchableOpacity 
              disabled={currentPage === totalPages}
              onPress={() => setCurrentPage(currentPage + 1)}
              style={[styles.pageButton, currentPage === totalPages && styles.disabledButton]}
            >
              <ChevronRight color={currentPage === totalPages ? "#94a3b8" : "#334155"} />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingBottom: 40 },
  hero: { backgroundColor: '#0f172a', padding: 32, marginBottom: 24 },
  heroTitle: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 8 },
  heroSubtitle: { color: '#94a3b8', fontSize: 16 },
  groupContainer: { marginBottom: 24, paddingHorizontal: 16 },
  dateHeader: { borderBottomWidth: 1, borderBottomColor: '#f1f5f9', paddingVertical: 12, marginBottom: 12 },
  dateHeaderText: { color: '#64748b', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 },
  blogCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#f1f5f9',
    marginBottom: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  blogContent: { flex: 1, marginRight: 12 },
  blogTitle: { fontSize: 18, fontWeight: '900', color: '#0f172a', marginBottom: 4 },
  blogSnippet: { color: '#64748b', fontSize: 14, lineHeight: 20 },
  readMoreContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readMoreText: { color: '#2563eb', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' },
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 20, gap: 16 },
  pageButton: { padding: 12, backgroundColor: '#f1f5f9', borderRadius: 12 },
  disabledButton: { opacity: 0.5 },
  pageText: { fontWeight: 'bold', color: '#334155' }
});

export default HomeScreen;

import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Text, View, ActivityIndicator, StyleSheet, Pressable, Modal } from 'react-native';
import { PlusCircle, ChevronLeft, UserCircle, LogOut, User } from 'lucide-react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import CreateBlogScreen from './src/screens/CreateBlogScreen';
import BlogPostScreen from './src/screens/BlogPostScreen';

const Stack = createStackNavigator();

const Navigation = () => {
  const { user, loading, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <View style={{ flex: 1 }}>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#0f172a', elevation: 0, shadowOpacity: 0 },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '900' },
            headerLeft: ({ canGoBack, onPress }) => 
              canGoBack ? (
                <TouchableOpacity onPress={onPress} style={{ marginLeft: 16 }}>
                  <ChevronLeft color="#fff" size={28} />
                </TouchableOpacity>
              ) : null,
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={({ navigation }) => ({
              title: 'TechEndeavor',
              headerRight: () => (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginRight: 16 }}>
                  {user ? (
                    <>
                      <TouchableOpacity onPress={() => navigation.navigate('CreateBlog')}>
                        <PlusCircle color="#fff" size={24} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setShowProfile(true)}>
                        <UserCircle color="#fff" size={26} />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                      <Text style={{ color: '#fff', fontWeight: 'bold' }}>Login</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )
            })}
          />
          <Stack.Screen 
            name="BlogPost" 
            component={BlogPostScreen} 
            options={{ title: 'Article' }}
          />
          {!user ? (
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ title: 'Sign In' }}
            />
          ) : (
            <Stack.Screen 
              name="CreateBlog" 
              component={CreateBlogScreen} 
              options={{ title: 'New Post' }}
            />
          )}
        </Stack.Navigator>

        {/* Profile Dropdown Overlay */}
        <Modal
          visible={showProfile}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowProfile(false)}
        >
          <Pressable 
            style={styles.modalOverlay} 
            onPress={() => setShowProfile(false)}
          >
            <View style={styles.profileBox}>
              <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                  <User size={20} color="#64748b" />
                </View>
                <View>
                  <Text style={styles.usernameText}>{user?.username || 'User'}</Text>
                  <Text style={styles.onlineStatus}>Online</Text>
                </View>
              </View>
              
              <View style={styles.divider} />
              
              <TouchableOpacity 
                style={styles.logoutButton} 
                onPress={() => {
                  setShowProfile(false);
                  logout();
                }}
              >
                <LogOut size={18} color="#ef4444" />
                <Text style={styles.logoutText}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>
      </View>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Navigation />
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  profileBox: {
    marginTop: 60,
    marginRight: 16,
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  usernameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  onlineStatus: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: 14,
  }
});

export default App;

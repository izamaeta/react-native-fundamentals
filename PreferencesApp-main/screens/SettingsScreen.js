import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  const isDark = theme === 'dark';
  const dynamicStyles = {
    container: {
      ...styles.container,
      backgroundColor: isDark ? '#1F1F1F' : '#f5f5f5',
    },
    title: {
      ...styles.title,
      color: isDark ? '#FFFFFF' : '#333',
    },
    userInfo: {
      ...styles.userInfo,
      color: isDark ? '#CCCCCC' : '#666',
    },
  };

  return (
    <View style={dynamicStyles.container}>
      <Text style={dynamicStyles.title}>Settings</Text>
      <Text style={dynamicStyles.userInfo}>Logged in as: {user?.username}</Text>
      
      <View style={styles.themeSection}>
        <Text style={[styles.themeLabel, { color: isDark ? '#FFFFFF' : '#333' }]}>
          Theme: {theme}
        </Text>
        <Pressable style={styles.themeButton} onPress={toggleTheme}>
          <Text style={styles.themeButtonText}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
          </Text>
        </Pressable>
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  userInfo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  themeSection: {
    marginBottom: 30,
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  themeButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  themeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#d32f2f',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

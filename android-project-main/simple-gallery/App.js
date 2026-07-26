import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StyleSheet
} from 'react-native';

const GALLERY_DATA = [
  {
    id: '1',
    title: 'Mountain Sunset',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'Ocean Waves',
    url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'Forest Path',
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop'
  },
  {
    id: '4',
    title: 'City Lights',
    url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=400&fit=crop'
  },
  {
    id: '5',
    title: 'Desert Dunes',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=400&fit=crop'
  },
  {
    id: '6',
    title: 'Northern Lights',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=400&fit=crop'
  }
];

export default function SimpleGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.gridItem}
      onPress={() => setSelectedImage(item)}
    >
      <Image source={{ uri: item.url }} style={styles.thumbnail} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Viewer Area */}
      <View style={styles.viewerContainer}>
        {selectedImage ? (
          <>
            <Image
              source={{ uri: selectedImage.url }}
              style={styles.viewerImage}
              resizeMode="cover"
            />
            <Text style={styles.imageTitle}>{selectedImage.title}</Text>
          </>
        ) : (
          <Text style={styles.placeholderText}>Tap an image to view it</Text>
        )}
      </View>

      {/* Gallery Grid */}
      <View style={styles.galleryContainer}>
        <FlatList
          data={GALLERY_DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  viewerContainer: {
    height: 300,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
    padding: 16
  },
  viewerImage: {
    width: '100%',
    height: 240,
    borderRadius: 8
  },
  imageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#333'
  },
  placeholderText: {
    fontSize: 18,
    color: '#999',
    fontStyle: 'italic'
  },
  galleryContainer: {
    flex: 1,
    padding: 8
  },
  gridContent: {
    paddingBottom: 16
  },
  gridItem: {
    flex: 1,
    margin: 8,
    aspectRatio: 1,
    maxWidth: '45%'
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#e0e0e0'
  }
});
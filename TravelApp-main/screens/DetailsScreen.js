import { View, Text, Button } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { place, rating } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 }}>
      <Text>Welcome to {place}</Text>
      <Text>Rating: {rating} stars</Text>
      {rating === 5 ? (
        <Text style={{ color: 'gold', fontWeight: 'bold' }}>⭐ Excellent choice! This is a 5-star destination!</Text>
      ) : (
        <Text style={{ color: 'blue' }}>Great destination with {rating} stars!</Text>
      )}
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

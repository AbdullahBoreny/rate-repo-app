import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (

    <View style={styles.container}>

      <Text style={{ color: "white", backgroundColor: 'blue' }}
      >Open up App.js to start workissng on your app! right  now</Text>

      <StatusBar style="auto" />
      <Button
        title="Click Me"
        onPress={() => Alert.alert("Button Pressed right now")}
      />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

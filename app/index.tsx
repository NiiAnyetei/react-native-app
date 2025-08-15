import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World!</Text>

      <Button title="Click Me" onPress={handleClick} />

      <TouchableOpacity style={styles.button} onPress={handleClick}>
        <Text>Click</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontWeight: "bold",
    fontSize: 30,
  },
  button: {
    backgroundColor: "cyan",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
});

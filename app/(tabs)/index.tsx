// app/index.tsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>MealDeal</Text>

      <Text style={styles.tagline}>
        “Connecting extra meals with empty plates.” 🍛
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/role")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Together, we reduce waste & feed hope 🌍
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  appName: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#3FAE49",
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: "#2E2E2E",
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#3FAE49",
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 30,
    elevation: 2,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  footerText: {
    position: "absolute",
    bottom: 40,
    fontSize: 14,
    color: "#777",
    textAlign: "center",
  },
});

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const foods = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Pizza" },
  { id: "4", name: "Sushi" },
  { id: "5", name: "Ice Cream" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Theme colors change with the Switch
  const bg = darkMode ? "#0f172a" : "#f1f5f9";
  const textColor = darkMode ? "#f8fafc" : "#0f172a";
  const inputBg = darkMode ? "#1e293b" : "#ffffff";
  const placeholderColor = darkMode ? "#94a3b8" : "#64748b";

  const inputStyle = [
    styles.input,
    { backgroundColor: inputBg, color: textColor, borderColor: placeholderColor },
  ];

  // Everything except the food list goes in the header so the whole screen scrolls as one list
  const header = (
    <View>
      <Text style={[styles.title, { color: textColor }]}>Input Lab</Text>

      {/* 1. TextInput + greeting */}
      <Text style={[styles.label, { color: textColor }]}>Name</Text>
      <TextInput
        style={inputStyle}
        placeholder="Enter your name"
        placeholderTextColor={placeholderColor}
        value={name}
        onChangeText={setName}
      />
      <Text style={[styles.greeting, { color: textColor }]}>
        Hello, {name}!
      </Text>

      {/* 2. TextInput props */}
      <Text style={[styles.label, { color: textColor }]}>Age</Text>
      <TextInput
        style={inputStyle}
        placeholder="Enter your age"
        placeholderTextColor={placeholderColor}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={[styles.label, { color: textColor }]}>Password</Text>
      <TextInput
        style={inputStyle}
        placeholder="Enter a password"
        placeholderTextColor={placeholderColor}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* 3. Counter with built-in Button */}
      <Text style={[styles.sectionTitle, { color: textColor }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: textColor }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>

      {/* 4. Pressable: color changes while pressed, tap resets counter */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? "#1d4ed8" : "#60a5fa" },
        ]}
      >
        <Text style={styles.pressableText}>Reset Counter</Text>
      </Pressable>

      {/* 5. Switch: Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: textColor }]}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* 6. Alert */}
      <Button
        title="Show Alert"
        onPress={() =>
          Alert.alert("Hello!", `Nice to meet you, ${name || "friend"}.`, [
            { text: "OK" },
          ])
        }
      />

      <Text style={[styles.sectionTitle, { color: textColor }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      {/* 7. FlatList with renderItem and keyExtractor */}
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.foodRow, { backgroundColor: inputBg }]}>
            <Text style={[styles.foodText, { color: textColor }]}>
              {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  greeting: {
    fontSize: 18,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  count: {
    fontSize: 28,
    fontWeight: "bold",
  },
  pressable: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  pressableText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  foodRow: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  foodText: {
    fontSize: 16,
  },
});

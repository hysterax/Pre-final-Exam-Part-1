import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput
} from "react-native";

export default function App() {
  const [size, setSize] = useState(10);
  const [input, setInput] = useState("10");
  const [selected, setSelected] = useState<number[]>([]);

  const generateGrid = () => {
    const newSize = parseInt(input) || 10;
    setSize(newSize);
    setSelected([]);
  };

  const numbers = Array.from({ length: size * size }, (_, i) => i);

  const toggleSelect = (num: number) => {
    if (selected.includes(num)) {
      setSelected(selected.filter(👎 => n !== num));
    } else {
      setSelected([...selected, num]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>App</Text>

      {/* GRID */}
      <FlatList
        data={numbers}
        numColumns={size}
        key={size} // re-render grid when size changes
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item);

          return (
            <Pressable
              onPress={() => toggleSelect(item)}
              style={[
                styles.cell,
                isSelected && styles.selectedCell,
              ]}
            >
              <Text style={styles.cellText}>
                {item.toString().padStart(2, "0")}
              </Text>
            </Pressable>
          );
        }}
      />

      {/* SELECTED */}
      <Text style={styles.selectedText}>
        selected = {selected.length > 0 ? selected[selected.length - 1] : "-"}
      </Text>

      <Text style={styles.selectedList}>
        {selected.join(", ")}
      </Text>

      {/* INPUT */}
      <Text style={styles.label}>
        Enter the number of Rows and Columns:
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={input}
        onChangeText={setInput}
      />

      {/* BUTTON */}
      <Pressable style={styles.button} onPress={generateGrid}>
        <Text style={styles.buttonText}>REGENERATE</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  grid: {
    alignItems: "center",
  },
  cell: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    margin: 1,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedCell: {
    backgroundColor: "#90caf9",
  },
  cellText: {
    fontSize: 12,
  },
  selectedText: {
    marginTop: 10,
    fontSize: 16,
  },
  selectedList: {
    marginBottom: 10,
  },
  label: {
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

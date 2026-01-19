import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

export default function App() {
  const endPoint = "https://696dcb69d7bacd2dd7148e77.mockapi.io/books";
  const [bookList, setBookList] = useState([]);

  const getListOfBooks = async () => {
    const response = await axios.get(endPoint);
    console.log(JSON.stringify(response.data, null));
    setBookList(response.data);
  };
  return (
    <View style={styles.container}>
      <Text>Hello app</Text>
      <StatusBar style="auto" />
      <Button title="Get Books" onPress={getListOfBooks} />
      <FlatList
        data={bookList}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=><Text>{item.name_of_author}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

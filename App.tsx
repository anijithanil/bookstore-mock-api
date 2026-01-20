import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function App() {
  const endPoint = "https://696dcb69d7bacd2dd7148e77.mockapi.io/books";
  const [bookList, setBookList] = useState([]);

  const getListOfBooks = async () => {
    try {
      const response = await axios.get(endPoint);
      console.log(JSON.stringify(response.data, null));
      setBookList(response.data);
    } catch (error) {
      console.log("An error occured", error);
    }
  };

  const getBookById = async () => {
    try {
      const response = await axios.get(`${endPoint}/31 `);
      console.log(JSON.stringify(response.data, null));
    } catch (error) {
      console.log("An error occured", error);
    }
  };
  const deleteBookById = async () => {
    try {
      const response = await axios.delete(`${endPoint}/7`);
      Alert.alert("Deleted succesfully");
    } catch (error) {
      console.log(error);
    }
  };
  const body = {
    createdAt: "2026-01-18T12:26:18.563Z",
    name_of_author: "Priscilla McLaughlin",
    cover: "https://picsum.photos/seed/99hYw/2332/2402",
    price_of_book: "395.65",
    email_of_seller: "Everardo.Feeney-Effertz32@yahoo.com",
  };
  const updateBody = {
    createdAt: "2027-01-18T12:26:18.563Z",
    name_of_author: "name search",
    cover: "https://picsum.photos/seed/99hYw/2332/2402",
    price_of_book: "395.65",
    email_of_seller: "haidpo.Feeney-Effertz32@yahoo.com",
  };
  const createBook = async () => {
    try {
      const response = await axios.post(endPoint, body);
      Alert.alert("Book Created");
      getListOfBooks();
    } catch (error) {
      console.log(error);
    }
  };
  const updateBook = async () => {
    try {
      const response = await axios.put(`${endPoint}/8`,updateBody);
      Alert.alert("updated book")
      getListOfBooks()
    } catch (error) {
      console.log(error);
      
    }
  };

  return (
    <View style={styles.container}>
      <Text>Hello app</Text>
      <StatusBar style="auto" />
      <Button title="Get Books" onPress={getListOfBooks} />
      <Button title="Get Book by id" onPress={getBookById} />
      <Button title="delete Book by id" onPress={deleteBookById} />
      <Button title="Book created" onPress={createBook} />
      <Button title="update Book" onPress={updateBook} />
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.name_of_author}</Text>
            <Text>{item.price_of_book}</Text>
            <Image
              style={{ height: 150, width: 150 }}
              source={{ uri: item.cover }}
            />
          </View>
        )}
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

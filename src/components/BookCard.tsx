import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Feather from "@expo/vector-icons/Feather";
import { deleteBookById } from "../api/http";
interface BookCardInterface {
  id: any;
  title: string;
  author: string;
  price: string;
  imageUri: string;
  onDeleteItem:()=>{}
  onEditItem:()=>{}
}

const BookCard = ({ title, author, imageUri, price,onDeleteItem,onEditItem }: BookCardInterface) => {

  return (
    <View style={styles.container}>
      {/* Image section */}
      <Image
        source={{
          uri: imageUri,
        }}
        style={styles.coverImage}
      />
      {/* Detail Section */}
      <View style={styles.detailsContainer}>
        <Text style={styles.bookName}>{title}</Text>
        <Text style={styles.authorName}>{author}</Text>
        <Text style={styles.price}>${price}</Text>
      </View>

      {/* Delete and Edit Buttons */}
      <View style={styles.delEditContainer}>
        <TouchableOpacity style={styles.circleButton} onPress={onDeleteItem}>
          <MaterialIcons name="delete-outline" size={20} color="red" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleButton} onPress={onEditItem}>
          <Feather name="edit" size={20} color="#25a" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BookCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    margin: 10,
  },
  coverImage: {
    width: "25%",
    height: 120,
    borderRadius: 8,
    resizeMode: "stretch",
  },
  detailsContainer: {
    flex: 1,
    marginTop: 10,
    marginHorizontal: 10,
  },
  bookName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  authorName: {
    fontSize: 16,
    color: "#888",
    marginVertical: 3,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#25a",
  },
  delEditContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  circleButton: {
    height: 35,
    width: 35,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginStart: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

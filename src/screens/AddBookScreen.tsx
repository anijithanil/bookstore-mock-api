import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import AppTextInput from "../components/AppTextInput";
import AppButton from "../components/AppButton";
import { createBook, updateBook } from "../api/http";

const AddBookScreen = ({ onCloseIconPress,selectedItem,onGetBooksAfterSuccess }) => {
  console.log(selectedItem);
  
  const [bookName, setBookName] = useState(selectedItem?.email_of_seller??"");
  const [authorName, setAuthorName] = useState(selectedItem?.name_of_author??"");
  const [coverUrl, setCoverUrl] = useState(selectedItem?.cover??"");
  const [price, setPrice] = useState(selectedItem?.price_of_book??"");

  const createNewBook = () => {
    
    createBook({
      body: {
        name_of_author: authorName,
        cover: coverUrl,
        price_of_book: price,
        email_of_seller: bookName,
      },
      onSuccess: () => {
        onCloseIconPress()
        onGetBooksAfterSuccess()
      },
      onError: (err) => {
        console.log(err);
        
        Alert.alert("Error Happend");
      },
    });
  };

  const editBook = ()=>{
    updateBook({
      onSuccess:()=>{
        onCloseIconPress()
        onGetBooksAfterSuccess()
      },
      onError:(err)=>{
        console.log("err Happend");
        
      },
      updateBody: {
        name_of_author: authorName,
        cover: coverUrl,
        price_of_book: price,
        email_of_seller: bookName,
      },
      id:selectedItem.id

    })
  }

  return (
    <SafeAreaView>
      <TouchableOpacity onPress={onCloseIconPress}>
        <AntDesign name="close-circle" size={24} color="#B80000" />
      </TouchableOpacity>

      <View style={styles.body}>
        <Text style={styles.title}>Book Details</Text>
        <AppTextInput
          placeholder={"Book Name"}
          value={bookName}
          onChangeText={setBookName}
          keyboardType={"default"}
        />
        <AppTextInput
          placeholder={"Author Name"}
          value={authorName}
          onChangeText={setAuthorName}
          keyboardType={"default"}
        />
        <AppTextInput
          placeholder={"Cover Image"}
          value={coverUrl}
          onChangeText={setCoverUrl}
          keyboardType={"default"}
        />
        <AppTextInput
          placeholder={"Book Price"}
          value={price}
          onChangeText={setPrice}
          keyboardType={"numeric"}
        />
        <AppButton onPress={selectedItem?editBook:createNewBook} />
      </View>
    </SafeAreaView>
  );
};

export default AddBookScreen;

const styles = StyleSheet.create({
  body: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 15,
    paddingTop: 30,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 20,
  },
});

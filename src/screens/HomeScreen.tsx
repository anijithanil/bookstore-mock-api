import { FlatList, Modal, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import BookCard from "../components/BookCard";
import { deleteBookById, getListOfBooks } from "../api/http";
import AddButton from "../components/AddButton";
import AddBookScreen from "./AddBookScreen";

interface Book {
  id: number;
  name_of_author: string;
  cover: string;
  price_of_book: number;
  email_of_seller:string;
}

const HomeScreen = () => {
  const [bookList, setBookList] = useState<Book[]>([]);
  const [modalVisible,setModalVisible] = useState(false);
  const [selectedItem,setSelectedItem] = useState({})

  const getListOfBooksFN = () => {
    getListOfBooks({
      onSuccess: (books) => setBookList(books),
      onError: (error) => console.log(error),
    });
  };

  useEffect(() => {
    getListOfBooksFN();
  }, []);

  const onDeleteItem = (item: string) => {
    console.log("deleting...item", item.id);
    deleteBookById({
      onSuccess: () => {getListOfBooksFN()},
      onError: (error) => console.log(error),
      id: item.id,
    });
  };
  const onEditItem = (item:string)=>{
    setModalVisible(true)
    setSelectedItem(item)
    
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BookCard
            author={item.name_of_author}
            imageUri={item.cover}
            price={item.price_of_book.toString()}
            title={item.email_of_seller}
            onDeleteItem={() => onDeleteItem(item)}
            onEditItem={()=>onEditItem(item)}
          />
        )}
      />
      <AddButton onPress={()=>setModalVisible(true)}/>
      <Modal visible={modalVisible}>
          <AddBookScreen onCloseIconPress={()=>setModalVisible(false)} onGetBooksAfterSuccess={getListOfBooksFN} selectedItem={selectedItem}/>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});

import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import BookCard from "../components/BookCard";
import { getListOfBooks } from "../api/http";

interface Book {
  id: number;
  name_of_author: string;
  cover: string;
  price_of_book: number;
}

const HomeScreen = () => {
  const [bookList, setBookList] = useState<Book[]>([]);

  useEffect(() => {
    getListOfBooks({
      onSuccess: (books) => setBookList(books),
      onError: (error) => console.log(error),
    });
  }, []);
  const onDeleteItem =(item:string)=>{
    console.log("deleting...item",item);
    
    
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
            title="eee"
            onDeleteItem={()=>onDeleteItem(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});

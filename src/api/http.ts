import axios from "axios";
import { Alert } from "react-native";

const endPoint = "https://696dcb69d7bacd2dd7148e77.mockapi.io/books";

export const getListOfBooks = async ({ onSuccess, onError }) => {
  try {
    const response = await axios.get(endPoint);
    console.log(JSON.stringify(response.data, null));
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log("An error occured", error);
    onError && onError(error);
  }
};

export const getBookById = async ({ onSuccess, onError }) => {
  try {
    const response = await axios.get(`${endPoint}/31 `);
    console.log(JSON.stringify(response.data, null));
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log("An error occured", error);
    onError && onError(error);
  }
};
export const deleteBookById = async ({ onSuccess, onError,id }) => {
  try {
    const response = await axios.delete(`${endPoint}/${id}`);
    Alert.alert("Deleted succesfully");
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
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
export const createBook = async ({ onSuccess, onError }) => {
  try {
    const response = await axios.post(endPoint, body);
    Alert.alert("Book Created");
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
  }
};
export const updateBook = async ({ onSuccess, onError }) => {
  try {
    const response = await axios.put(`${endPoint}/8`, updateBody);
    Alert.alert("updated book");
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
  }
};

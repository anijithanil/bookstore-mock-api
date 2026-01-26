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


export const createBook = async ({ onSuccess, onError,body }) => {
  try {
    const response = await axios.post(endPoint, body);
    Alert.alert("Book Created");
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
  }
};
export const updateBook = async ({ onSuccess, onError,updateBody,id }) => {
  try {
    const response = await axios.put(`${endPoint}/${id}`, updateBody);
    Alert.alert("updated book");
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
  }
};

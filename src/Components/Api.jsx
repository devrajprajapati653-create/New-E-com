import axios from "axios";

export function getDataList(){
    return axios.get("https://dummyjson.com/products");
}

export function getData(id){
    return axios.get("https://dummyjson.com/products/" + id);
}
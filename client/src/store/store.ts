import { configureStore } from "@reduxjs/toolkit";
import products_slice from "./slices/productSlice"

export const store = configureStore({
    reducer:{
        products:products_slice
    }
})
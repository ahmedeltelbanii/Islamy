import { createStore } from "redux";
import combineReducer from "./reducers/combineReducers";

let store = createStore(combineReducer);

export default store;
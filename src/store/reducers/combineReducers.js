import { combineReducers } from "redux";
import languageReducer from "./LanguageReducer";
import themeReducer from "./ThemeReducer";
import azkarReducer from "./AzkarReducer";

let combineReducer = combineReducers({
    azkar: azkarReducer,
    language: languageReducer,
    theme: themeReducer
});

export default combineReducer;
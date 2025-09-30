import initialThemeState from "../states/ThemeState";

function themeReducer(state = initialThemeState , action)
{
    switch(action.type)
    {
        case "CHANGE_THEME":
            state = {
                ...state,
                theme : action.payload
            }
            return state;
        default:
            return state;
    }
}

export default themeReducer;
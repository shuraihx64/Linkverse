import { memo, useReducer, useContext } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

const authReducer = (authUser, action) => {
  switch (action.type) {
    case "signup":
    case "login":
      return action.payload;
    case "logout":
      return null;
    default:
      return authUser;
  }
};

const AuthContextProvider = memo(({ children }) => {
  const [authUser, authDispatch] = useReducer(authReducer, null);

  const authContextValue = { authUser, authDispatch };

  return <AuthContext.Provider value={authContextValue}>{children}</AuthContext.Provider>;
});

// export const authInfo = useContext(AuthContext);
export default AuthContextProvider;

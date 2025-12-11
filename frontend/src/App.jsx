import { useContext, memo } from "react";
import { UserContext } from "./contexts/UserContext.jsx";
import AppRouter from "./routers/appRouter.jsx";

const App = memo(
  () => {
    return <AppRouter />;
  },
  () => true
);

export default App;

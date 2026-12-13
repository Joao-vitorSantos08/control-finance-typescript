import { BrowserRouter } from "react-router-dom";
import { AuthContextProvider } from "./contexts/AuthContext";
import { FinanceContexProvider } from "./contexts/FinanceContext";
import RoutApp from "./routes";

const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <FinanceContexProvider>
          <RoutApp />
        </FinanceContexProvider>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;

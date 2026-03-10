import { AuthPage } from "./pages/AuthPage";
import { ChatPage } from "./pages/ChatPage";
import { Routes, Route } from "react-router";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  );
};

export default App;

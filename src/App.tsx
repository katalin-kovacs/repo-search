import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Container from "@mui/material/Container";
import Search from "./pages/Search";
import History from "./pages/History";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import PageNotFound from "./components/PageNotFound";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/search" replace />} />
          <Route path="/search" element={<Search />} />
          <Route path="/history" element={<History />} />
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

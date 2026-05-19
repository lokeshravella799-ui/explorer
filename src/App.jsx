import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router";
import Login from "./component/authentication";
import CreateAccount from "./component/createaccount";
import IntroPage from "./component/IntroPage";
import Home from "./component/Home";
import ProtectedRoute from "./component/protectedRoute";
import AboutUs from "./component/AboutUs";
import RecommendationContent from "./component/Recommendations";
import AdventureCountry from "./component/advanturecountry";
import WildLifeCountry from "./component/wildLifeCountry";
import AdventureIndiaPlaces from "./component/advanture_india_places";
import ChatBot from "./component/HelpAssist";
import DetailedInformation from "./component/detailed_information";
import BookingSection from "./component/Bookingseaction";

function AppContent() {
  const location = useLocation();
  const hideChatBot =
    location.pathname === "/login" ||
    location.pathname === "/createaccount" ||
    location.pathname === "/";

  return (
    <>
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/createaccount" element={<CreateAccount />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <RecommendationContent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <AboutUs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/RecommendationContent"
          element={
            <ProtectedRoute>
              <RecommendationContent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/adventurecountry/:id"
          element={
            <ProtectedRoute>
              <AdventureCountry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/WildLifeCountry/:id"
          element={
            <ProtectedRoute>
              <WildLifeCountry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/adventure_india_places"
          element={
            <ProtectedRoute>
              <AdventureIndiaPlaces />
            </ProtectedRoute>
          }
        />
        <Route
          path="/detailed_information/:id"
          element={
            <ProtectedRoute>
              <DetailedInformation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/place/:id"
          element={
            <ProtectedRoute>
              <DetailedInformation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookingsection"
          element={
            <ProtectedRoute>
              <BookingSection />
            </ProtectedRoute>
          }
        />

      </Routes>
      {!hideChatBot && <ChatBot />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { SiteShell } from "@/components/SiteShell";
import About from "@/pages/About";
import AdminInbox from "@/pages/AdminInbox";
import AdminSignIn from "@/pages/AdminSignIn";
import AdminSignUp from "@/pages/AdminSignUp";
import Contact from "@/pages/Contact";
import Courses from "@/pages/Courses";
import FlagshipProduct from "@/pages/FlagshipProduct";
import VerifyCertificate from "@/pages/VerifyCertificate";
import Blog from "@/pages/Blog";
import Videos from "@/pages/Videos";
import CareerCounseling from "./pages/CareerCounseling";
import Industries from "@/pages/Industries";
import Home from "@/pages/Home";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import StudyAbroad from "@/pages/StudyAbroad";
import SolutionPage from "@/pages/SolutionPage";
import TrainingTrackPage from "@/pages/TrainingTrackPage";
import { AustraliaPage, UsaPage } from "@/pages/GlobalOffices";
import Careers from "@/pages/Careers";

// One <Route> per page in src/pages; BrowserRouter already wraps this in main.tsx.
export default function App() {
  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/australia" element={<AustraliaPage />} />
        <Route path="/usa" element={<UsaPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/services/:group/:slug" element={<SolutionPage />} />
        <Route path="/flagship-product" element={<FlagshipProduct />} />
        <Route path="/verify" element={<VerifyCertificate />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Blog />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/career-counseling" element={<CareerCounseling />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<TrainingTrackPage />} />
        <Route path="/study-abroad" element={<StudyAbroad />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/admin" element={<AdminInbox />} />
        <Route path="/sign-in/*" element={<AdminSignIn />} />
        <Route path="/sign-up/*" element={<AdminSignUp />} />
      </Routes>
      <Toaster richColors offset={{ bottom: 96, right: 24 }} mobileOffset={{ bottom: 88 }} />
    </SiteShell>
  );
}
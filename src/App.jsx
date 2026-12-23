import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Treatments from "./components/Treatments";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import InstagramReels from "./components/InstagramReels";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Appointment from "./components/Appointment";
import WhatsAppButton from "./components/WhatsAppButton";
import ReviewsPage from "./pages/ReviewsPage";
import FAQPage from "./pages/FAQPage";

function getPageFromLocation() {
  if (window.location.pathname === "/reviews") return "reviews";
  if (window.location.pathname === "/faq") return "faq";
  return "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const pendingHashRef = useRef("");

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (currentPage !== "home" || !pendingHashRef.current) return;

    const hash = pendingHashRef.current;
    pendingHashRef.current = "";

    if (hash === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentPage]);

  const openPage = (pageName, path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setCurrentPage(pageName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openReviewsPage = () => openPage("reviews", "/reviews");
  const openFaqPage = () => openPage("faq", "/faq");

  const navigateHome = (hash = "#home") => {
    const targetPath = hash && hash !== "#home" ? `/${hash}` : "/";
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", targetPath);
    }

    if (currentPage === "home") {
      if (!hash || hash === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    pendingHashRef.current = hash || "#home";
    setCurrentPage("home");
  };

  const openAppointment = (treatment = "") => {
    setSelectedTreatment(typeof treatment === "string" ? treatment : "");
    setAppointmentOpen(true);
  };

  const closeAppointment = () => {
    setAppointmentOpen(false);
    setSelectedTreatment("");
  };

  return (
    <>
      <Navbar
        onBookAppointment={openAppointment}
        currentPage={currentPage}
        onNavigateHome={navigateHome}
        onOpenReviewsPage={openReviewsPage}
        onOpenFaqPage={openFaqPage}
      />

      <main>
        {currentPage === "reviews" ? (
          <ReviewsPage
            onBackHome={() => navigateHome("#home")}
            onBookAppointment={openAppointment}
          />
        ) : currentPage === "faq" ? (
          <FAQPage
            onBackHome={() => navigateHome("#home")}
            onBookAppointment={openAppointment}
          />
        ) : (
          <>
            <Hero onBookAppointment={openAppointment} />

            <About onBookAppointment={openAppointment} />

            <Treatments onBookAppointment={openAppointment} />

            <Gallery />

            <Testimonials onOpenReviewsPage={openReviewsPage} />

            <InstagramReels />

            <FAQ onOpenFaqPage={openFaqPage} />

            <Contact onBookAppointment={openAppointment} />
          </>
        )}
      </main>

      <Footer
        currentPage={currentPage}
        onNavigateHome={navigateHome}
        onOpenReviewsPage={openReviewsPage}
        onOpenFaqPage={openFaqPage}
      />

      <Appointment
        isOpen={appointmentOpen}
        onClose={closeAppointment}
        selectedTreatment={selectedTreatment}
      />

      <WhatsAppButton />
    </>
  );
}

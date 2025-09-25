import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { initBlockchain } from './blockchain';
import { getApplicants} from './blockchain';
 

import Artical from "./Artical";
import Navbar from "./Navbar";
import Herosection from "./home/Herosection"; 
import Footer from "./Footer";
import AboutCareer from "./AboutCareer";
import ContactForm from "./ContactForm";
import Latestjob from "./Latestjob";
import Sign_in from "./Sign_in";
import Sign_up from "./Sign_up";
import ResumeUploader from "./ResumeUploader";
import DashboardJobseeker from "./DashboardJobseeker";   
import Jobbord2 from "./Jobbord2";   
import CareerConnectInbox from "./CareerConnectInbox";
import JobPostForm from "./JobPostForm";
import TalentPoolApplications from "./TalentPoolApplications";
import NavbarofJobseeker from "./Navbarofjobseeker";
import Dashboard_c from "./Dashboard_c";

import "./App.css";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
const [userType, setUserType] = useState("public"); 



  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    
    <Router>

      {userType === "jobseeker" && <NavbarofJobseeker />}
     {userType === "public" && <Navbar isScrolled={isScrolled} />}

      


      <Routes>
        {/* public routes */}
        <Route path="/" element={<Herosection />} />
        <Route path="/Latest" element={<Latestjob />} />
        <Route path="/Artical" element={<Artical />} />
        <Route path="/about" element={<AboutCareer />} />
        <Route path="/contact" element={<ContactForm />} /> 
        <Route path="/Sign_in" element={<Sign_in />} />
        <Route path="/Sign_up" element={<Sign_up />} />



        {/* protected routes of jobseeker */}
        <Route path="/Resume" element={<ResumeUploader />} />
        <Route path="/Dashboard" element={<DashboardJobseeker/>} />
        <Route path="/Jobbord" element={<Jobbord2/>} /> 
        <Route path="/Inbox" element={<CareerConnectInbox />} />



        {/* protected routes of employer */}

        <Route path="/Dashboard_c" element={<Dashboard_c />} />

        <Route path="/JobPostForm" element={<JobPostForm />} />
        <Route path="/TalentPoolApplications" element={<TalentPoolApplications />} /> 
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

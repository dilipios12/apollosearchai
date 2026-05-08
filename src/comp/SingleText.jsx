import { useEffect, useState, useRef } from "react";
import "./SearchHero.css";
import "./showdata.css";
import "react-datepicker/dist/react-datepicker.css";
import { MdArrowDropUp } from "react-icons/md";
import { MdArrowDropDown } from "react-icons/md";
import { Country, State, City } from "country-state-city";
<<<<<<< HEAD
=======

>>>>>>> fafac74 (Initial commit)
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Papa from "papaparse";
import axios from "axios";
import { TbFilter2Pause } from "react-icons/tb";
import { IoMdSearch } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import { IoMdTrendingUp } from "react-icons/io";
import lodaingImg from "./img/time.png";
import { IoFilterSharp } from "react-icons/io5";
import { LuFileSpreadsheet } from "react-icons/lu";
import { IoMdMail } from "react-icons/io";

import { IoClose } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import SendEmailModal from "./SendEmailModal/SendEmailModal";
import "react-bootstrap-typeahead/css/Typeahead.css";

export default function SingleText() {
  const defaultData = [
    {
      Name: "James ",
      Title: "Doctor",
      Company: "Memorial Sloan Kettering Cancer Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mark ",
      Title: "Doctor",
      Company: "Summit Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Andrew ",
      Title: "Doctor",
      Company: "Jamaica Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yu ",
      Title: "Doctor",
      Company: "Y & Y Acupuncture and Chiropractic",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Samantha ",
      Title: "Doctor",
      Company: "New York College of Podiatric Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "Essex Union Podiatry",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zaher ",
      Title: "Doctor",
      Company: "Rejuvenating Fertility Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Laura ",
      Title: "Doctor",
      Company: "Nottingham University Hospitals NHS Trust",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "George ",
      Title: "Doctor",
      Company: "Honeywell",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "Axon Health Associates",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Erik ",
      Title: "Doctor",
      Company: "Motorola Solutions",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Tony ",
      Title: "Doctor",
      Company: "SSM Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Craig ",
      Title: "Doctor",
      Company: "Montefiore Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Oren ",
      Title: "Doctor",
      Company: "Princeton Radiation Oncology",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dylan ",
      Title: "Doctor",
      Company: "Hospital for Special Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Monica ",
      Title: "Doctor",
      Company: "UMass Memorial Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Samantha ",
      Title: "Doctor",
      Company: "Northwell Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pamela ",
      Title: "Doctor",
      Company: "The Practice of Health and Wellness",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Scott ",
      Title: "Doctor",
      Company: "Axon Health Associates",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jonathan ",
      Title: "Doctor",
      Company: "Center for Technology, Innovation and Community Engagement",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maureen ",
      Title: "Doctor",
      Company: "Primary Eye Care Optometry NYC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Walter ",
      Title: "Doctor",
      Company: "Pace University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Shaun ",
      Title: "Doctor",
      Company: "Serenity Care Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gil ",
      Title: "Doctor",
      Company: "Radiosurgery New York",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lauren ",
      Title: "Doctor",
      Company: "Memorial Sloan Kettering Cancer Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "Hudson Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "TeamHealth",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jonathan ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chun ",
      Title: "Doctor",
      Company: "National Taiwan University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Larry ",
      Title: "Doctor",
      Company: "Axon Health Associates",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Andrea ",
      Title: "Doctor",
      Company: "The Institute for Family Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "FACULTY OF Arts MANSOURA UNIVERSITY",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nabil ",
      Title: "Doctor",
      Company: "Lifespan",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Raghavendran ",
      Title: "Doctor",
      Company: "NYU Hospital for Joint Diseases",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kathy ",
      Title: "Doctor",
      Company: "Providence",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "New York Methodist Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Al ",
      Title: "Doctor",
      Company: "Montefiore Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Joanna ",
      Title: "Doctor",
      Company: "Columbia University Irving Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jonathan ",
      Title: "Doctor",
      Company: "New York University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jasmine ",
      Title: "Doctor",
      Company: "Warby Parker",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Arnold ",
      Title: "Doctor",
      Company: "UNHCR, the UN Refugee Agency",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nida ",
      Title: "Doctor",
      Company: "BronxCare Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Juan ",
      Title: "Doctor",
      Company: "HD Supply",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "Boston Children's Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Francis ",
      Title: "Doctor",
      Company: "Pope John XXIII High School",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ali ",
      Title: "Doctor",
      Company: "Columbia University Vagelos College of Physicians and Surgeons",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Franklin ",
      Title: "Doctor",
      Company: "Central Park West Wellness",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Galina ",
      Title: "Doctor",
      Company: "HCA Healthcare",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lenore ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gabriel ",
      Title: "Doctor",
      Company: "Westchester Medical Center Health Network",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ellen ",
      Title: "Doctor",
      Company: "White Plains Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pierre ",
      Title: "Doctor",
      Company: "CUNY School of Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hilali ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alexandra ",
      Title: "Doctor",
      Company: "Hackensack Meridian Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alan ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chy ",
      Title: "Doctor",
      Company: "Metropolitan Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jeffrey ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kellan ",
      Title: "Doctor",
      Company: "Private Clinic",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Osama ",
      Title: "Doctor",
      Company: "Staten Island University Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Othmane ",
      Title: "Doctor",
      Company: "Royal Dental Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lisa ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Matthew ",
      Title: "Doctor",
      Company: "New Jersey Urology, A Summit Health Company",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Charlene ",
      Title: "Doctor",
      Company: "HCA Healthcare Physician Services",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Judith ",
      Title: "Doctor",
      Company: "New York Medical College",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "McKeil Marine Limited",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Boyu ",
      Title: "Doctor",
      Company: "The Mount Sinai Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bright ",
      Title: "Doctor",
      Company: "Keller Army Community Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Allyson ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Abdul ",
      Title: "Doctor",
      Company: "Mental Health America",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sierrena ",
      Title: "Doctor",
      Company: "HOPE worldwide",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chaudhry ",
      Title: "Doctor",
      Company: "Long Island Jewish Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Felix ",
      Title: "Doctor",
      Company: "Johnson & Johnson",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Isheka ",
      Title: "Doctor",
      Company: "Nursing Practice",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Neeraj ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Peter ",
      Title: "Doctor",
      Company: "Cone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ariane ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Julia ",
      Title: "Doctor",
      Company: "Hospital for Special Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Carter ",
      Title: "Doctor",
      Company: "Doctor Expat",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Wilmar ",
      Title: "Doctor",
      Company: "Mount Sinai Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sharon ",
      Title: "Doctor",
      Company: "Royal London",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Katya ",
      Title: "Doctor",
      Company: "Rochester Regional Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hoke ",
      Title: "Doctor",
      Company: "NATO",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Akar ",
      Title: "Doctor",
      Company: "J.Crew",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "James ",
      Title: "Doctor",
      Company: "New York College of Podiatric Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Craig ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Steven ",
      Title: "Doctor",
      Company: "United Nations",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ryan ",
      Title: "Doctor",
      Company: "NYC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hubert ",
      Title: "Doctor",
      Company: "UNICEF",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Larry ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gabriel ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Susan ",
      Title: "Doctor",
      Company: "Montefiore Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "James ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Marc ",
      Title: "Doctor",
      Company: "Enedis",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Erica ",
      Title: "Doctor",
      Company: "The Mount Sinai Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "New York University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Reo ",
      Title: "Doctor",
      Company: "Stanford Health Care",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yick ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gop ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Awais ",
      Title: "Doctor",
      Company: "One Oak Medical Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Peter ",
      Title: "Doctor",
      Company: "Cone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gabriel ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Awais ",
      Title: "Doctor",
      Company: "One Oak Medical Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sint ",
      Title: "Doctor",
      Company: "Yangon General Hospital - YGH",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Varun ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Columbia University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jhon ",
      Title: "Doctor",
      Company: "Mayo Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Katelyn ",
      Title: "Doctor",
      Company: "Adelphi University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Prashanta ",
      Title: "Doctor",
      Company: "Manmohan Memorial Institute of Health Sciences",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kirtich ",
      Title: "Doctor",
      Company: "U.S. Department of Veterans Affairs",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yick ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Harry ",
      Title: "Doctor",
      Company: "GreenVets",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Immanuella ",
      Title: "Doctor",
      Company: "OnePay",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dina ",
      Title: "Doctor",
      Company: "NYC Footcare",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mary ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alyssa ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bobby ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Valley Forge General Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Charles ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Demetra ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Liu ",
      Title: "Doctor",
      Company: "UMass Memorial Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nick ",
      Title: "Doctor",
      Company: "Memorial Sloan Kettering Cancer Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ahmed ",
      Title: "Doctor",
      Company: "KINGS COUNTY HOSPITAL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Doctor ",
      Title: "Doctor",
      Company: "Temple",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maria ",
      Title: "Doctor",
      Company: "Organic Chemistry",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Benny ",
      Title: "Doctor",
      Company: "Northwell Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Miller ",
      Title: "Doctor",
      Company: "American Military University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Susan ",
      Title: "Doctor",
      Company: "Salem Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dina ",
      Title: "Doctor",
      Company: "West End Pediatrics",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Thomas ",
      Title: "Doctor",
      Company: "Time Warner Cable",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zoe ",
      Title: "Doctor",
      Company: "Montefiore",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Duang ",
      Title: "Doctor",
      Company: "New York Life Insurance Company",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "UNC Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Walker ",
      Title: "Doctor",
      Company: "American British Surgical And Medical Centre",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Katelyn ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dharmendra ",
      Title: "Doctor",
      Company: "RWJBarnabas Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maynor ",
      Title: "Doctor",
      Company: "D.R. Horton",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Borgen ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zoje ",
      Title: "Doctor",
      Company: "Montefiore",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Natalia ",
      Title: "Doctor",
      Company: "Osteopathic Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Reyna ",
      Title: "Doctor",
      Company: "ABN AMRO Bank N.V.",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ryan ",
      Title: "Doctor",
      Company: "Nolato Contour",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Doug ",
      Title: "Doctor",
      Company: "Hospital for Special Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Renee ",
      Title: "Doctor",
      Company: "Dominion Energy",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Hospital for Special Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Euihyun ",
      Title: "Doctor",
      Company: "SUNY Downstate College of Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kathleen ",
      Title: "Doctor",
      Company: "United States Air Force",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Esmeralda ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gerald ",
      Title: "Doctor",
      Company: "Health through Walls",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ghada ",
      Title: "Doctor",
      Company: "DNG",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Warren ",
      Title: "Doctor",
      Company: "PMH Produtos Médicos Hospitalares LTDA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Akhil ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Steffanie ",
      Title: "Doctor",
      Company: "Kaplan Test Prep",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Adam ",
      Title: "Doctor",
      Company: "Monti, Inc.",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lopinto ",
      Title: "Doctor",
      Company: "United Nations",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lei ",
      Title: "Doctor",
      Company: "Americare",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gerel ",
      Title: "Doctor",
      Company: "Mongolia",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Adam ",
      Title: "Doctor",
      Company: "Adirondack Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nhi ",
      Title: "Doctor",
      Company: "CITYMD",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "Adjust Health Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bob ",
      Title: "Doctor",
      Company: "North Central Bronx Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jonathan ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jenny ",
      Title: "Doctor",
      Company: "New York Community Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Christine ",
      Title: "Doctor",
      Company: "Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Johan ",
      Title: "Doctor",
      Company: "IESS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Monica ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Juan ",
      Title: "Doctor",
      Company: "Danger Zone Jobs",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nabil ",
      Title: "Doctor",
      Company: "The Brooklyn Hospital Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lea ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aimy ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "T ",
      Title: "Doctor",
      Company: "NYC Health + Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gerald ",
      Title: "Doctor",
      Company: "CUNY",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rob ",
      Title: "Doctor",
      Company: "Medlearnity",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Amanda ",
      Title: "Doctor",
      Company: "Osteopathic Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "AJ ",
      Title: "Doctor",
      Company: "Contento Eye Associates",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ezra ",
      Title: "Doctor",
      Company: "ProHealth Physicians",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ross ",
      Title: "Doctor",
      Company: "New York Presbyterian Hospital/PFS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mohamad ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bertine ",
      Title: "Doctor",
      Company: "Dominion Energy",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Milad ",
      Title: "Doctor",
      Company: "New York University - College of Dentistry",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jan ",
      Title: "Doctor",
      Company: "Humboldt Park Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lisa ",
      Title: "Doctor",
      Company: "Upper Manhattan Empowerment Zone Development Corporation",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alvin ",
      Title: "Doctor",
      Company: "Medical Science",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lance ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Felecia ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nicole ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jose ",
      Title: "Doctor",
      Company: "United Hospital Fund of New York",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Health Service Executive",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Marianna ",
      Title: "Doctor",
      Company: "Mount Sinai Beth Israel",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Janice ",
      Title: "Doctor",
      Company: "Phycological Help",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lisa ",
      Title: "Doctor",
      Company: "Jacobi",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Samira ",
      Title: "Doctor",
      Company: "HAVARD",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dovid ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rachelle ",
      Title: "Doctor",
      Company: "Excelacom",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pawneet ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "NSPC Brain and Spine Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Frank ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Anne ",
      Title: "Doctor",
      Company: "Acme",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ashley ",
      Title: "Doctor",
      Company: "Trinitas Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ashley ",
      Title: "Doctor",
      Company: "Trinitas Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jose ",
      Title: "Doctor",
      Company: "United Hospital Fund of New York",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mehandi ",
      Title: "Doctor",
      Company: "Maimonides Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Isabella ",
      Title: "Doctor",
      Company: "Staten Island University Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "NSPC Brain and Spine Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Eliot ",
      Title: "Doctor",
      Company: "Optum",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Senor ",
      Title: "Doctor",
      Company: "Peace Corps",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dusty ",
      Title: "Doctor",
      Company: "Armory",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Anildatt ",
      Title: "Doctor",
      Company: "Dominion Energy",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Natalie ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Frank ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ramin ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kenneth ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "WEP",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sukriti ",
      Title: "Doctor",
      Company: "Clinical Psychology",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mary ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Claire ",
      Title: "Doctor",
      Company: "Cohen's Fashion Optical",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Max ",
      Title: "Doctor",
      Company: "Einstein Hospital Israelita",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bert ",
      Title: "Doctor",
      Company: "real estate",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Amos ",
      Title: "Doctor",
      Company: "Doctor On Demand",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Liya ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jose ",
      Title: "Doctor",
      Company: "Long Island Jewish Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Larryson ",
      Title: "Doctor",
      Company: "Doctor and Media Medic",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Health ",
      Title: "Doctor",
      Company: "4RF Limited",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Grace ",
      Title: "Doctor",
      Company: "Children's Hospital of The King's Daughters",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pooja ",
      Title: "Doctor",
      Company: "Builder's Pro, LLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sam ",
      Title: "Doctor",
      Company: "The Mount Sinai Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Petra ",
      Title: "Doctor",
      Company: "NYC Health + Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sana ",
      Title: "Doctor",
      Company: "Hospitality Information & Jobs Vacancies",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sumit ",
      Title: "Doctor",
      Company: "Indian Air Force (IAF)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jhennelle ",
      Title: "Doctor",
      Company: "Dental Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Shany ",
      Title: "Doctor",
      Company: "NSLIJ",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jehad ",
      Title: "Doctor",
      Company: "Yale School of Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Health Service Executive",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pamela ",
      Title: "Doctor",
      Company: "Profesional independiente",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Karam ",
      Title: "Doctor",
      Company: "South Brooklyn Health Ctr",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Vincent ",
      Title: "Doctor",
      Company: "School of Hard Knocks",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alex ",
      Title: "Doctor",
      Company: "Laser & Skin Surgery Center of New York®",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dan ",
      Title: "Doctor",
      Company: "Bronx Psychiatric Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Timur ",
      Title: "Doctor",
      Company: "Best Foot Forward",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kuriakose ",
      Title: "Doctor",
      Company: "Doctor",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Balram ",
      Title: "Doctor",
      Company: "The Mount Sinai Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ikue ",
      Title: "Doctor",
      Company: "Chinese Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Adriana ",
      Title: "Doctor",
      Company: "AZ Dental",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Shifali ",
      Title: "Doctor",
      Company: "Columbia New York Presbyterian",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hemant ",
      Title: "Doctor",
      Company: "The Brooklyn Hospital Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Walsh ",
      Title: "Doctor",
      Company: "G&K Services",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kaitlyn ",
      Title: "The Doctor (doctor)",
      Company: "Sabre Holdings",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Crystal ",
      Title: "Doctor",
      Company: "Crystal Run Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Tameem ",
      Title: "Doctor",
      Company: "I-M Technology, LLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chelsea ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yusuf ",
      Title: "Doctor",
      Company: "T.C. Sağlık Bakanlığı",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nate ",
      Title: "Doctor",
      Company: "MSL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "LAFAYETTE FAMILY OPTOMETRY PLLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Carly ",
      Title: "Doctor",
      Company: "Veterinary Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Supreet ",
      Title: "Doctor",
      Company: "Physician Affiliate Group of New York, P.C. (PAGNY)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yakup ",
      Title: "Doctor",
      Company: "yok",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "Hosp. Hospitalar",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jkhobbs11@Gmailcom ",
      Title: "Doctor",
      Company: "UNICEF",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ana ",
      Title: "Doctor",
      Company: "Ministerio de Salud Pública de la República Dominicana",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Al ",
      Title: "Doctor",
      Company: "Yemen LNG Company",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Cash ",
      Title: "Doctor",
      Company: "Neuroscience News",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "New ",
      Title: "Doctor",
      Company: "New Medical Treatment Initiative, PLLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Samer ",
      Title: "Doctor",
      Company: "Kaplan Test Prep",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Carlos ",
      Title: "Doctor",
      Company: "Jacobi Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Robert ",
      Title: "Doctor",
      Company: "Oak Street Health, part of CVS Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michelle ",
      Title: "Doctor",
      Company: "Columbia University Irving Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mohamed ",
      Title: "Doctor",
      Company: "FAROUQ MOHAMED",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Charles ",
      Title: "Doctor",
      Company: "Medical Equipment Distributors",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Karina ",
      Title: "Doctor",
      Company: "Mt Sinai Hospital Systems",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Anna ",
      Title: "Doctor",
      Company: "Lenox Corporation",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mohamed ",
      Title: "Doctor",
      Company: "Medical Security",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Anand ",
      Title: "Doctor",
      Company: "Heco - Healthcare Ecosystem",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Wen ",
      Title: "Doctor",
      Company: "Hospital Authority",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kissa ",
      Title: "Doctor",
      Company: "The Bellevue Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pedro ",
      Title: "Doctor",
      Company: "Quality Home Health Care",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Meryl ",
      Title: "Doctor",
      Company: "NHS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ruxandra ",
      Title: "Doctor",
      Company: "Integrite Quality Consulting",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Miley ",
      Title: "Doctor",
      Company: "Doctor",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mohamed ",
      Title: "Doctor",
      Company: "faculty of medicine -benha university",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mike ",
      Title: "Doctor",
      Company: "United Nation Association in Lebanon",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sonia ",
      Title: "Doctor",
      Company: "Columbia University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Melissa ",
      Title: "Doctor",
      Company: "UNICEF UK",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ziming ",
      Title: "Doctor",
      Company: "Einstein & Jones",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Marcos ",
      Title: "Doctor",
      Company: "Ministry of Public Health of Ecuador",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Perry ",
      Title: "Doctor",
      Company: "Stony Brook Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "James ",
      Title: "Doctor",
      Company: "22squared",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Shira ",
      Title: "Doctor",
      Company: "Hospital for Special Surgery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Reza ",
      Title: "Doctor",
      Company: "Samsung Electronics",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "Johnson's Nursery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Suqin ",
      Title: "Doctor",
      Company: "vrm",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Test ",
      Title: "Doctor",
      Company: "AMC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Mount Sinai Beth Israel",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Katherine ",
      Title: "Doctor",
      Company: "Mt Sinai Hospital Systems",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ondina ",
      Title: "Doctor",
      Company: "MSP",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ruxandra ",
      Title: "Doctor",
      Company: "Greater New York Hospital Association",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ramakrishna ",
      Title: "Doctor",
      Company: "OLM Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Pamela ",
      Title: "Doctor",
      Company: "Westchester Medical Center Health Network",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Santosh ",
      Title: "Doctor",
      Company: "Medical Professionals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "Traumatology Institute",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Colin ",
      Title: "Doctor",
      Company: "IT Enginneering Ltd",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Elisabeth ",
      Title: "Doctor",
      Company: "Medical Solutions",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zeshan ",
      Title: "Doctor",
      Company: "Montefiore",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Shuanglin ",
      Title: "Doctor",
      Company: "Memorial Sloan Kettering Cancer Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alex ",
      Title: "Doctor",
      Company: "Hospital de São Bernardo, SA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Joel ",
      Title: "Doctor",
      Company: "Rockland Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Adrian ",
      Title: "Doctor",
      Company: "Massachusetts General Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "James ",
      Title: "Doctor",
      Company: "22squared",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Andrey ",
      Title: "Doctor",
      Company: "Valley Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mike ",
      Title: "Doctor",
      Company: "St. Johns Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "D??Ng ",
      Title: "Doctor",
      Company: "DIGI-TEXX VIETNAM",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Poter ",
      Title: "Doctor",
      Company: "MPV",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Saja ",
      Title: "Doctor",
      Company: "Sal",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sumaya ",
      Title: "Doctor",
      Company: "memoryBlue",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Doogie ",
      Title: "Doctor",
      Company: "Greater New York Hospital Association",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Amr ",
      Title: "Doctor",
      Company: "Aden",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "Johnson's Nursery",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Qi ",
      Title: "Doctor",
      Company: "Shanghai Renji Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Tristan ",
      Title: "Doctor",
      Company: "Sírio-Libanês",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Julia ",
      Title: "Doctor",
      Company: "Abbott",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mia ",
      Title: "Doctor",
      Company: "D&AD",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yu ",
      Title: "Doctor",
      Company: "Affinity",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sharath ",
      Title: "Doctor",
      Company: "SUNY Downstate Health Sciences University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Stacy ",
      Title: "Doctor",
      Company: "NYC Health + Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "United Nations",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jairo ",
      Title: "Doctor",
      Company: "Prevedonto, Conscious Dentistry",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "William ",
      Title: "Doctor",
      Company: "Icahn School of Medicine at Mount Sinai",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Doctors Without Borders/Médecins Sans Frontières (MSF) Canada",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Abourjaili ",
      Title: "Doctor",
      Company: "Mount Sinai Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kelly ",
      Title: "Doctor",
      Company: "Osteopathic Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alexander ",
      Title: "Doctor",
      Company: "EarthLink",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Berhanu ",
      Title: "Doctor",
      Company: "Lenox Hill Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kiley ",
      Title: "Doctor",
      Company: "Yale University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "Dentist SOS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "William ",
      Title: "Doctor",
      Company: "Unlimited Horizons Learning & Training Consultancy",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zainab ",
      Title: "Doctor",
      Company: "UNICEF USA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kristina ",
      Title: "Doctor",
      Company: "EarthLink",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Azeem ",
      Title: "Doctor",
      Company: "Pharming Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sudhanshu ",
      Title: "Doctor",
      Company: "The Mount Sinai Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Alex ",
      Title: "Doctor",
      Company: "United Nations",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Micheal ",
      Title: "Doctor",
      Company: "KCH Engineered Systems",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aleksey ",
      Title: "Doctor",
      Company: "CIA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Micheal ",
      Title: "Doctor",
      Company: "The Johns Hopkins University School of Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "Mount Sinai Beth Israel",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Fernando ",
      Title: "Doctor",
      Company: "Columbia University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Janssen ",
      Title: "Doctor",
      Company: "Cedars-Sinai",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Eric ",
      Title: "Doctor",
      Company: "SUNY Downstate Health Sciences University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jerry ",
      Title: "Doctor",
      Company: "United States Department of War",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Milton ",
      Title: "Doctor",
      Company: "PETRONAS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Radha ",
      Title: "Doctor",
      Company: "Lifespan",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aladdin ",
      Title: "Doctor",
      Company: "NewYork-Presbyterian Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rujin ",
      Title: "Doctor",
      Company: "Center for Technology, Innovation and Community Engagement",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Eric ",
      Title: "Doctor",
      Company: "CLiCK Chiropractic",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Phil ",
      Title: "Doctor",
      Company: "NYC Health + Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gerald ",
      Title: "Doctor",
      Company: "Saint Michael's Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Julio ",
      Title: "Doctor",
      Company: "Abbott House",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Elizabeth ",
      Title: "Doctor",
      Company: "New York State Office of Mental Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Robert ",
      Title: "Doctor",
      Company: "Clinic",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Natta ",
      Title: "Doctor",
      Company: "Ajax",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Frederick ",
      Title: "Doctor",
      Company: "Orthopedic Surgeon",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jerry ",
      Title: "Doctor",
      Company: "Economy Candy Market",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Phoebe ",
      Title: "Doctor",
      Company: "NYU Hospital for Joint Diseases",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sudesh ",
      Title: "Doctor",
      Company: "USANA Health Sciences",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Donald ",
      Title: "Doctor",
      Company: "Soto Medical Associates",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "International ",
      Title: "Doctor",
      Company: "Interborough Interventional Pain Management",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Triborough ",
      Title: "Doctor",
      Company: "Triborough GI",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Inam ",
      Title: "Doctor",
      Company: "King Edward Medical University Lahore",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bti ",
      Title: "Doctor",
      Company: "Breast Thermography International",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Moussa ",
      Title: "Doctor",
      Company: "Microsoft",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jose ",
      Title: "Doctor",
      Company: "Defensor",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Curtis ",
      Title: "Doctor",
      Company: "US Military Direct",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Elina ",
      Title: "Doctor",
      Company: "Smiths Medical",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gary ",
      Title: "Doctor",
      Company: "American Red Cross",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Andrea ",
      Title: "Doctor",
      Company: "Médecins Sans Frontières (MSF)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "Ingenuity",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Manasesli ",
      Title: "Doctor",
      Company: "VET Post Production & Training (now closed)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Joel ",
      Title: "Doctor",
      Company: "Consultants in Urology, PC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Dirina ",
      Title: "Doctor",
      Company: "Jackson Medical Products, LLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nicole ",
      Title: "Doctor",
      Company: "Vibrant Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Iran ",
      Title: "Doctor",
      Company: "Wasim",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ramanpreet ",
      Title: "Doctor",
      Company: "Urgent Care",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Calvin ",
      Title: "Doctor",
      Company: "World Health Organization",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nilofar ",
      Title: "Doctor",
      Company: "Northwell Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Tabrez ",
      Title: "Doctor",
      Company: "XYZ",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jason ",
      Title: "Doctor",
      Company: "Detroit Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Leo ",
      Title: "Doctor",
      Company: "Singapore Medical Group",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Omar ",
      Title: "Doctor",
      Company: "HBS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "John ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Lana ",
      Title: "Doctor",
      Company: "Nursing Practice",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Frank ",
      Title: "Doctor",
      Company: "Keller Army Community Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Karen ",
      Title: "Doctor",
      Company: "St. Luke's University Health Network",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Olga ",
      Title: "Doctor",
      Company: "Jet",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hutton ",
      Title: "Doctor",
      Company: "MONTEFIORE MEDICAL CENTER",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yuriy ",
      Title: "Doctor",
      Company: "Raritan Bay Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Erika ",
      Title: "Doctor",
      Company: "PRIMARY HEALTH CENTER",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Eleny ",
      Title: "Doctor",
      Company: "Pediatrics",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jim ",
      Title: "Doctor",
      Company: "Doct-a-Point",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rickson ",
      Title: "Doctor",
      Company: "Total Form Fitness",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Darren ",
      Title: "Doctor",
      Company: "Wyckoff Heights Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Inam ",
      Title: "Doctor",
      Company: "King Edward Medical University Lahore",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Triborough ",
      Title: "Doctor",
      Company: "Triborough GI",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Eleny ",
      Title: "Doctor",
      Company: "Pediatrics",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jim ",
      Title: "Doctor",
      Company: "Doct-a-Point",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Erika ",
      Title: "Doctor",
      Company: "PRIMARY HEALTH CENTER",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sandra ",
      Title: "Doctor",
      Company: "CCSS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Huascar ",
      Title: "Doctor",
      Company: "Holyoke Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mehedi ",
      Title: "Doctor",
      Company: "EMS",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Deryc ",
      Title: "Doctor",
      Company: "PHA-Adult Medicine, PC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Hadija ",
      Title: "Doctor",
      Company: "LINCON HOSPITAL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maria ",
      Title: "Doctor",
      Company: "Hospital Universitario Del Valle Evaristo Garcia E.S.E.",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aqsa ",
      Title: "Doctor",
      Company: "University of Rochester",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aandy ",
      Title: "Doctor",
      Company: "DOC+",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Peter ",
      Title: "Doctor",
      Company: "MDRC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kakaks ",
      Title: "Doctor",
      Company: "Gerard Hoff",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chris ",
      Title: "Doctor",
      Company: "United Nations",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Cathie ",
      Title: "Doctor",
      Company: "Chilton Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rickson ",
      Title: "Doctor",
      Company: "Total Form Fitness",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Darren ",
      Title: "Doctor",
      Company: "Wyckoff Heights Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jayson ",
      Title: "Doctor",
      Company: "Brightpoint Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maria ",
      Title: "Doctor",
      Company: "ROMEDICAL LTD",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aclit ",
      Title: "Doctor",
      Company: "Cambridge University Press & Assessment",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kacy ",
      Title: "Doctor",
      Company: "KINGS COUNTY HOSPITAL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Marie ",
      Title: "Doctor",
      Company: "Chace & Spurgeon, P.S.",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ben ",
      Title: "Doctor",
      Company: "Mt Sinai Medical",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Michael ",
      Title: "Doctor",
      Company: "CHC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Zara ",
      Title: "Doctor",
      Company: "Lwfa",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kyaw ",
      Title: "Doctor",
      Company: "National Taiwan University, DFLL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Cassandra ",
      Title: "Doctor",
      Company: "Nurse",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Yuriy ",
      Title: "Doctor",
      Company: "Raritan Bay Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Chavivan ",
      Title: "Doctor",
      Company: "Bayley Seton Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "David ",
      Title: "Doctor",
      Company: "KHAR",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Munne ",
      Title: "Doctor",
      Company: "CarePoint Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Cherry ",
      Title: "Doctor",
      Company: "Hosp. Hospitalar",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rashida ",
      Title: "Doctor",
      Company: "Fountain Pen Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jamie ",
      Title: "Doctor",
      Company: "AMEX Healthcare",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "James ",
      Title: "Doctor",
      Company: "Boskalis",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Augusto ",
      Title: "Doctor",
      Company: "Astroo",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rita ",
      Title: "Doctor",
      Company: "NYC Health + Hospitals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Bana ",
      Title: "Doctor",
      Company: "HSM",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Khader ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rawa ",
      Title: "Doctor",
      Company: "BROOKFIELDFAMILYDENTALART",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Nicholas ",
      Title: "Doctor",
      Company: "DOC+",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Albert ",
      Title: "Doctor",
      Company: "Los Angeles Community Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Harshit ",
      Title: "Doctor",
      Company: "Highland Hospital of Rochester NY",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Britney ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Neil ",
      Title: "Doctor",
      Company: "Cardinal Spellman High School",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Christian ",
      Title: "Doctor",
      Company: "El Maestro",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Juana ",
      Title: "Doctor",
      Company: "Docker, Inc",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sepideh ",
      Title: "Doctor",
      Company: "DFPG Investments",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maria ",
      Title: "Doctor",
      Company: "DDS Telecomunicações Ltda",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ryan ",
      Title: "Doctor",
      Company: "Envision Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jessica ",
      Title: "Doctor",
      Company: "Emory",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aziz ",
      Title: "Doctor",
      Company: "NMCT",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Robert ",
      Title: "Doctor",
      Company: "Doctors R Us",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jaswinder ",
      Title: "Doctor",
      Company: "King County, WA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Karpagam ",
      Title: "Doctor",
      Company: "MMC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Cueneyt ",
      Title: "Doctor",
      Company: "Uludag University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Quang ",
      Title: "Doctor",
      Company: "Spotify",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Enda ",
      Title: "Doctor",
      Company: "METROPOLITAN HEALTH CARE FAMILY CENTER NYCHHC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sophia ",
      Title: "Doctor",
      Company: "Heath",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sonya ",
      Title: "Doctor",
      Company: "CENTRO VASCO DE ORTODONCIA - CLINICA DENTAL INTEGRAL",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Paria ",
      Title: "Doctor",
      Company: "Noven Pharmaceuticals",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Qimei ",
      Title: "Doctor",
      Company: "Columbia University Irving Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Maria ",
      Title: "Doctor",
      Company: "ARTC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mika ",
      Title: "Doctor",
      Company: "Microsoft Service Provider",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Angela ",
      Title: "Doctor",
      Company: "Memorial Hospital",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Noor ",
      Title: "Doctor",
      Company: "HealthQuest",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Paul ",
      Title: "Doctor",
      Company: "AUC School of Medicine",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Becca ",
      Title: "Doctor",
      Company: "One Brooklyn Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Aaliah ",
      Title: "Doctor",
      Company: "HUMC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Marco ",
      Title: "Doctor",
      Company: "McMaster",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Luis ",
      Title: "Doctor",
      Company: "Hospital General San Juan de Dios",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ann ",
      Title: "Doctor",
      Company: "New York University",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Rita ",
      Title: "Doctor",
      Company: "Medica Health Management",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ramesh ",
      Title: "Doctor",
      Company: "medical",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ali ",
      Title: "Doctor",
      Company: "NYU Langone Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Silvia ",
      Title: "Doctor",
      Company: "MAMA & Company",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kumar ",
      Title: "Doctor",
      Company: "Methodis Medical Center",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Paris ",
      Title: "Doctor",
      Company:
        "'Physical Center' Physical Therapy and Rehabilitation private practice in Athens, Greece",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Wenqiang ",
      Title: "Doctor",
      Company: "MFA",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mine ",
      Title: "Doctor",
      Company: "Cindy A. McGarry, CPA, PC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Catherine ",
      Title: "Doctor",
      Company: "Agriculture Financial Services Corporation (AFSC)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Jay ",
      Title: "Doctor",
      Company: "Montefiore Health System",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Juan ",
      Title: "Doctor",
      Company: "Hospital Teofilo Davila",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Buenaventura ",
      Title: "Doctor",
      Company: "Owner at My Personal Secretary, LLC",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mrhealth ",
      Title: "Doctor",
      Company: "Health Fit",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Kie ",
      Title: "Doctor",
      Company: "Lenox Hill",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Mahdi ",
      Title: "Doctor",
      Company: "APP Manufacturing",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Angelo ",
      Title: "Doctor",
      Company: "Nossa Clínica",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gia ",
      Title: "Doctor",
      Company: "NSLIJ",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ankur ",
      Title: "Doctor",
      Company: "Doctor Web, Ltd.",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ko ",
      Title: "Doctor",
      Company: "MOH Holdings (Singapore)",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "V ",
      Title: "Doctor",
      Company: "Mater Private Network",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Ethel ",
      Title: "Doctor",
      Company: "Summit Medical Group of New Jersey",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Muhammad ",
      Title: "Doctor",
      Company: "Hosp. Hospitalar",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Gg ",
      Title: "Doctor",
      Company: "Aesthetic Everything® Influencers",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Basbosa ",
      Title: "Doctor",
      Company: "Society for Endocrinology",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "L ",
      Title: "Doctor",
      Company: "Lucas A. B. De Mello",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
    {
      Name: "Sulay ",
      Title: "Doctor",
      Company: "EMU Health",
      LinkedIn: "",
      Email: "",
      Location: "",
    },
  ];
  const [tableData, setTableData] = useState([]);
  const [qurry, setQurry] = useState("");
  const [FilterShow, setFilterShow] = useState(true);
  const [EmailShow, setEmailShow] = useState(false);
  const tableRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [originalData, setOriginalData] = useState([]);
  const [isNewSearch, setIsNewSearch] = useState(false);
  const [modalShow, setModalShow] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [search, setSearch] = useState("");
  const [isOpenInput, setIsOpenInput] = useState(false);
  const [sortBy, setSortBy] = useState("Relevance");
  const [order, setOrder] = useState("Descending");
  const [cvcData, setCvcData] = useState();
  const [currentPage, setCurrentPage] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  const itemsPerPage = 30;
  const endOffset = itemOffset + itemsPerPage;
  const currentItems = tableData.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(tableData.length / itemsPerPage);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sendType, setSendType] = useState("");
  const [scheduleDate, setScheduleDate] = useState(null);
  const [titleTable, settitleTable] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRefinput = useRef(null);
  const dropdownRef = useRef(null);
  const [finalResults, setFinalResults] = useState([]);





    const [SHowLocationInput, setSHowLocationInput] = useState(false);
  const [searchloctions, setSearchloctions] = useState("");
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [allLocations, setAllLocations] = useState([]);



<<<<<<< HEAD



=======
  useEffect(() => {

  

    const handleClickOutside = (e) => {
      if (!dropdownRefinput.current?.contains(e.target)) {
        setIsOpenInput(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
>>>>>>> fafac74 (Initial commit)
  //  seggestion decleared
  const examples = [
    "Doctor in New york",
    "Software engineer USA",
    "Marketing manager London",
    "Data analyst Remote",
  ];
  const [placeholder, setPlaceholder] = useState(examples[0]);

  //    handle changes in in name
  const handleCheckboxChange = (index) => {
    setSelectedRows((prev) => {
      if (prev.includes(index)) {
        return prev.filter((i) => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };
  // email usereff
  const emailRef = useRef(null);
  //    email btn click
  const handleEmailClick = (index, row) => {
    if (!selectedRows.includes(index)) {
      toast.error(" Please select the checkbox first");
      return;
    }

    setEmailShow(true);

    setTimeout(() => {
      emailRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // wait for render

    // toast.success(` Email: ${row["Email"] || "Not Available"}`);
  };
  // handle close email
  function handlCloseEmail() {
    setEmailShow(false);
    setTimeout(() => {
      tableRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // wait for render
  }
  // handle function when buld cheakbox are selected for email
  const handleBulkEmailClick = () => {
    if (selectedRows.length === 0) {
      toast.error(" Please select at least one row");
      return;
    }

    setEmailShow(true); // ADD THIS

    setTimeout(() => {
      emailRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  //  handle select lal Email
  const handleSelectAll = (checked) => {
    if (checked) {
      const allIndexes = currentItems.map((_, i) => i);
      setSelectedRows(allIndexes);
    } else {
      setSelectedRows([]);
    }
  };
 
  //  use when data is serached form fitter section
  const handleSearchDeta = async (
    locationsData = selectedLocations,
    sortByValue = sortBy,
    orderValue = order,
  ) => {
    try {
      setLoading(true);

      let allResults = [];

      for (let loc of locationsData) {
        let finalTitle = titleTable;

        const match = finalTitle.match(/in\s+(.+)/i);

        if (match) {
          finalTitle = finalTitle.replace(/in\s+(.+)/i, `in ${loc}`);
        } else {
          finalTitle = `${finalTitle} in ${loc}`;
        }

        const res = await axios.post(
          "https://oddsdrive1.com/api/apollosearch",
          {
            title: finalTitle,
            locations: [loc],
            keywords: search,

            //  ADD THIS (VERY IMPORTANT)
            sortBy: sortByValue,
            sortOrder: orderValue || "desc", // default descending
          },
        );

        allResults = [...allResults, ...res.data.data];
      }

      setTableData(allResults);
      setOriginalData(allResults);
      setIsNewSearch(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD


=======
  //  animatino for serach input bar
  useEffect(() => {
    if (qurry) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    const type = () => {
      const currentWord = examples[wordIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      setPlaceholder(currentWord.substring(0, charIndex));

      let speed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = 1000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % examples.length;
        speed = 500;
      }

      timeout = setTimeout(type, speed);
    };

    timeout = setTimeout(type, 100);

    return () => clearTimeout(timeout);
  }, [qurry]);
>>>>>>> fafac74 (Initial commit)
  //  function to handle search bar seaceh
  const handleSearch = async () => {
    if (!qurry.trim()) {
      toast.error("Please enter something to search");
      return;
    }
    setItemOffset(0);
    const Title = {
      title: qurry,
    };
    setCurrentPage(0);
    console.log(Title);
    setLoading(true);

    try {
      const response = await fetch("https://oddsdrive1.com/api/apollosearch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Title),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const blob = await response.blob();
      setCvcData(blob);
      const text = await blob.text();

      const result = Papa.parse(text, {
        header: true,
        skipEmptyLines: true,
      });

      const data = result.data;

      setTableData(data || []);
      setOriginalData(data || []);
      setIsNewSearch(true);
    } catch (err) {
      console.error(err);
      setTableData(defaultData);
    }
    setLoading(false);
    setQurry("");
  };
  //  function handle serach according to seggestion
  async function handelSuggestion(value) {
    setLoading(true);
    setItemOffset(0);
    setCurrentPage(0);
    const Title = {
      title: value,
    };
    console.log(Title);
    try {
      const response = await fetch("https://oddsdrive1.com/api/apollosearch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Title),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const blob = await response.blob();
      setCvcData(blob);
      const text = await blob.text();

      const result = Papa.parse(text, {
        header: true,
        skipEmptyLines: true,
      });
      const data = result.data;
      setTableData(data);
      setOriginalData(data);
      setIsNewSearch(true);
      settitleTable(value);
      console.log(data);
    } catch (err) {
      console.error(err);
      // toast.error("Error fetching leads");
      setTableData(defaultData); // only show default on error
      setOriginalData(defaultData);
    }
    setLoading(false);

    setQurry("");
  }

  // function for csv file
  function handleCliCkCvc() {
    const url = window.URL.createObjectURL(cvcData);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success("Leads downloaded successfully");
  }

<<<<<<< HEAD

//  1. HANDLE OUTSIDE CLICK (MERGED - ONLY ONE)
useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      dropdownRefinput.current &&
      !dropdownRefinput.current.contains(event.target)
    ) {
      setIsOpenInput(false);
    }

    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target)
    ) {
      setIsOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


//  2. SEARCH INPUT ANIMATION (FIXED TIMER)
const timeoutRef = useRef(null);

useEffect(() => {
  if (qurry) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentWord = examples[wordIndex];

    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

    setPlaceholder(currentWord.substring(0, charIndex));

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % examples.length;
      speed = 500;
    }

    timeoutRef.current = setTimeout(type, speed);
  };

  timeoutRef.current = setTimeout(type, 100);

  return () => clearTimeout(timeoutRef.current);
}, [qurry]);


//  3. SCROLL TO TABLE
useEffect(() => {
  if (tableData?.length > 0) {
    tableRef.current?.scrollIntoView({ behavior: "smooth" });
  }
}, [tableData]);


//  4. LOCATION DATA (OPTIMIZED  IMPORTANT)
useEffect(() => {
  //  Don't load all countries/states/cities (FREEZE ISSUE)
  const countries = Country.getAllCountries();
  //  LIMIT DATA (example)
  const limited = countries.slice(0, 20).map((c) => ({
    label: c.name,
    full: c.name,
  }));

  setAllLocations(limited);

}, []);


//  5. MERGED URL PARAM LOGIC (NO DUPLICATE)
useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  const email = params.get("email");
  const token = params.get("token");
  const refresh = params.get("refresh");

  if (email) {
    localStorage.setItem("userEmail", email);
  }

  if (token) {
    localStorage.setItem("token", token);
    localStorage.setItem("refresh", refresh);
  }

  const pending = localStorage.getItem("pendingEmailData");

  if (pending) {
    const data = JSON.parse(pending);

    setSubject(data.subject || "");
    setMessage(data.message || "");
    setSendType(data.sendType || "");
    setScheduleDate(data.scheduleDate || "");

    setTimeout(() => {
      sendEmailApi(data.emails || data);
    }, 1000);
  }

  if (email || token) {
    window.history.replaceState({}, document.title, "/buyingai");
  }

}, []);

  

const countries = Country.getAllCountries();
=======
  useEffect(() => {
    if (tableData && tableData.length > 0) {
      tableRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [tableData]);







  

  const countries = Country.getAllCountries();

//   const [allLocations, setAllLocations] = useState([]);

  useEffect(() => {
    let data = [];

    const countries = Country.getAllCountries();

    countries.forEach((country) => {
      const states = State.getStatesOfCountry(country.isoCode);

      states.forEach((state) => {
        const cities = City.getCitiesOfState(country.isoCode, state.isoCode);

        cities.forEach((city) => {
          data.push({
            label: city.name, //  UI me sirf city
            full: `${city.name}, ${state.name}, ${country.name}`, //  backend
          });
        });
      });
    });

    setAllLocations(data);
  }, []);


 useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRefinput.current &&
        !dropdownRefinput.current.contains(event.target)
      ) {
        setIsOpenInput(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

>>>>>>> fafac74 (Initial commit)

const handleLocationSearch = async (value) => {
  setSearchloctions(value);

  //  ZIP CODE SEARCH (numbers only)
  if (/^\d+$/.test(value) && value.length >= 4) {
    const countries = ["us", "in", "ca", "au","ad","as","bd","it","jp","lk","nz","pk","za","nz"]; // add more if needed

    for (let code of countries) {
      try {
        const res = await fetch(`https://api.zippopotam.us/${code}/${value}`);

        if (res.ok) {
          const data = await res.json();

          const zipResults = data.places.map((p) => ({
            label: p["place name"],
            full: `${p["place name"]}, ${p["state"]}, ${data.country}`,
            zip: value,
          }));

          setFinalResults(zipResults);
          setIsOpenInput(true);
          return; // stop after first match
        }
      } catch (err) {
        // ignore and try next country
      }
    }

    //  No ZIP found
    setFinalResults([]);
    setIsOpenInput(true);
    return;
  }

  // NORMAL CITY SEARCH
  if (value.length > 1) {
    const filtered = allLocations.filter((loc) =>
      loc.label.toLowerCase().includes(value.toLowerCase())
    );

    setFinalResults(filtered);
    setIsOpenInput(true);
  } else {
    setFinalResults([]);
    setIsOpenInput(false);
  }
};


  //  Add Location
  const addLocation = (loc) => {
    if (!selectedLocations.find((l) => l.full === loc.full)) {
      const updated = [...selectedLocations, loc];
      setSelectedLocations(updated);

      handleSearchDeta(updated.map((l) => l.full));
    }

    setSearchloctions("");
  };

  //  Remove Location
  const removeLocation = (loc) => {
    const updated = selectedLocations.filter((l) => l.full !== loc.full);
    setSelectedLocations(updated);

    handleSearchDeta(updated.map((l) => l.full));
  };
  


  //  code to convert 1000 to 1k
  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + "k";
    }
    return num;
  };

<<<<<<< HEAD
=======
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get("email");
    const token = params.get("token");
    const refresh = params.get("refresh");

    if (email && token) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("token", token);
      localStorage.setItem("refresh", refresh);

      const pending = localStorage.getItem("pendingEmailData");

      if (pending) {
        const data = JSON.parse(pending);

        setTimeout(() => {
          sendEmailApi(data);
        }, 1000);
      }

      window.history.replaceState({}, document.title, "/buyingai");
    }
  }, []);
>>>>>>> fafac74 (Initial commit)



  const sendEmailApi = async (payload) => {
    console.log(" sendEmailApi CALLED");

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("https://oddsdrive1.com/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // to:["dev@iosandweb.net"], //  FIXED
          subject: payload.subject,
          message: payload.message,
          access_token: token,
        }),
      });

      console.log("API HIT DONE");

      const data = await res.json();
      console.log("RESPONSE:", data);

      if (res.ok) {
        toast.success("Email sent successfully ");
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  const handleSendEmail = () => {
    const userEmail = localStorage.getItem("userEmail");

    const payload = {
      subject,
      message,
      emails: selectedRows.map((i) => currentItems[i]?.Email),
    };

    if (!userEmail) {
      localStorage.setItem("pendingEmailData", JSON.stringify(payload));
      window.location.href = "https://oddsdrive1.com/api/auth/google";
      return;
    }

    sendEmailApi(payload);
  };

<<<<<<< HEAD

=======
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get("email");

    if (email) {
      localStorage.setItem("userEmail", email);

      const pending = localStorage.getItem("pendingEmailData");

      if (pending) {
        const data = JSON.parse(pending);

        setSubject(data.subject);
        setMessage(data.message);
        setSendType(data.sendType);
        setScheduleDate(data.scheduleDate);

        //  AUTO SEND with saved emails
        setTimeout(() => {
          sendEmailApi(data.emails);
        }, 1000);
      }

      window.history.replaceState({}, document.title, "/buyingai");
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
>>>>>>> fafac74 (Initial commit)
  // functoin for shorting
  const handleLocalSort = (sortByValue, orderValue) => {
    let sorted = [...tableData];

    if (sortByValue === "name") {
      sorted.sort((a, b) =>
        orderValue === "asc"
          ? (a.Name || "").localeCompare(b.Name || "")
          : (b.Name || "").localeCompare(a.Name || ""),
      );
    }

    if (sortByValue === "company") {
      sorted.sort((a, b) =>
        orderValue === "asc"
          ? (a.Company || "").localeCompare(b.Company || "")
          : (b.Company || "").localeCompare(a.Company || ""),
      );
    }

    if (sortByValue === "Relevance") {
      sorted = [...originalData]; // reset
    }

    setTableData(sorted);
  };

  return (
    <>
      <div className="hero-wrapper">
        {loading ? (
          <div className="loaderImg">
            <img className="image" src={lodaingImg} alt="" />
          </div>
        ) : (
          ""
        )}

        <div className="hero-box">
          <div className="contaner">
            <h1 className="hero-title">
              <span className="diffcolor">Boost Sales</span> With AI Automation
            </h1>

            <form
              className="search-bar"
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
            >
              <div className="inputSearch">
                <IoMdSearch className="serachIcon" />
                <input
                  type="text"
                  placeholder={`Example: ${placeholder}`}
                  value={qurry}
                  onChange={(e) => setQurry(e.target.value)}
                />
              </div>

              <button type="submit" disabled={loading}>
                {loading ? (
                  "Loading..."
                ) : (
                  <>
                    Search <FaArrowRight className="arrow" />
                  </>
                )}
              </button>
            </form>

            <div className="trandingSeciton">
              Trending :
              <span
                className="trendingTab"
                onClick={() => handelSuggestion("Doctor in New York")}
              >
                <IoMdTrendingUp className="up" /> Doctor in New York
              </span>
              <span
                className="trendingTab"
                onClick={() => handelSuggestion("Developer in USA")}
              >
                <IoMdTrendingUp className="up" /> Developer in USA
              </span>
              <span
                className="trendingTab"
                onClick={() => handelSuggestion("Barber in Vienna")}
              >
                <IoMdTrendingUp className="up" /> Barber in Vienna
              </span>
            </div>
          </div>
        </div>

        <ToastContainer position="top-right" autoClose={3000} />

        {tableData.length > 0 && (
          <div className="tableDiv" ref={tableRef}>
            <h1 className="tableHeading">{titleTable}</h1>

            <div className="DataShowMainDiv">
              <div className="FilterDiv">
                <div className="BtnfilterDiv fulterDiv">
                  <button className="btnfulter">
                    <LuFileSpreadsheet />
                    Default View
                  </button>

                  <button
                    className="btnfulter"
                    onClick={() => setFilterShow((prev) => !prev)}
                  >
                    <IoFilterSharp />
                    {FilterShow ? "Hide Filters 2" : "Show Filters 2"}
                  </button>

                  <div className="tableBtn">
                    <div className="serachName">
                      <IoMdSearch className="serachIcon" />
                      <input
                        type="text"
                        placeholder="Search"
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleSearchDeta();
                          }
                        }}
                      />
                    </div>

                    <button
                      className="btnfulter"
                      onClick={() => handleCliCkCvc()}
                    >
                      Export CSV File
                    </button>

                    <div className="sort-wrapper" ref={dropdownRef}>
                      {/*  Button */}

                      <button
                        className="btnfulter"
                        onClick={() => setIsOpen(!isOpen)}
                      >
                        ↑↓ {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                      </button>

                      {isOpen && (
                        <div className="sort-container">
                          <label className="sort-label">
                            Sort by{" "}
                            <span className="info-icon">
                              <TbFilter2Pause />
                            </span>
                          </label>

                          <select
                            className="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                          >
                            <option>Relevance</option>
                            <option value="name">Name</option>
                            <option value="company">Company</option>
                          </select>

                          <select
                            className="sort-select"
                            value={order}
                            onChange={(e) => setOrder(e.target.value)}
                          >
                            <option value="desc">Descending</option>
                            <option value="asc">Ascending</option>
                          </select>

                          <button
                            className="apply-btn"
                            disabled={!sortBy && !order}
                            onClick={() => {
                              handleLocalSort(sortBy, order);
                            }}
                          >
                            Apply
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      className="btnfulter"
                      onClick={handleBulkEmailClick}
                    >
                      <IoMdMail /> Email
                    </button>
                  </div>
                </div>
              </div>

              <div className="LeftTableDiv">
                {FilterShow ? (
                  <div className="FilterList">
                    {/* Top Buttons */}
                    <span className="btnDivFilterList">
                      <button className="btnfulter">
                        Total <br />
                        <br /> {formatNumber(tableData.length)}
                      </button>

                      <button className="btnfulter">
                        Net New <br />
                        <br /> {formatNumber(tableData.length)}
                      </button>

                      <button className="btnfulter">
                        Saved <br />
                        <br /> 0
                      </button>
                    </span>

                    {/* 🔹 Company */}
                    {/* <span className="FilterListCompany">
              <CiHospital1 className="CompanySvg" /> Company
            </span> */}

                    <div className="locationWrapper">
                      {/* <span
                onClick={() => setOpen(!open)}
                className="FiltterListLocation"
              >
                <FaLocationPin className="CompanySvg" /> Location
              </span> */}

                      {/* <div className="chipsContainer">
            &nbsp;<div className="chip ">
                        india  <IoClose  />
                        </div>

                        <div className="chip">
                        New York  <IoClose  />
                        </div>
                </div> */}
                   <div className="locationBox">
      <p
        className={`regionTitle ${
          SHowLocationInput ? "activeReginTitle" : ""
        }`}
        onClick={() => setSHowLocationInput((prev) => !prev)}
      >
        Select Location{" "}
        {SHowLocationInput ? <MdArrowDropUp /> : <MdArrowDropDown />}
      </p>

      {SHowLocationInput && (
        <div className="LocationDiv">
          {/*  Selected Chips */}
          <div className="chipsContainer">
            {selectedLocations.map((loc, i) => (
              <div key={i} className="chip">
                {loc.label}
                <IoClose onClick={() => removeLocation(loc)} />
              </div>
            ))}
          </div>

          {/* Input + Dropdown */}
          <div className="locationDropdown" ref={dropdownRefinput}>
            <span className="TitleLocationInput">
              City / State / Country / ZIP
            </span>

            <input
              type="text"
              placeholder="Enter locations..."
              value={searchloctions}
              onFocus={() => setIsOpenInput(true)}
              onChange={(e) =>
                handleLocationSearch(e.target.value)
              }
              className="locationInput"
            />

            {/*  Dropdown */}
            {isOpenInput && (
              <div className="dropdownList">
                {finalResults.length > 0 ? (
                  finalResults.slice(0, 50).map((c, index) => (
                    <div
                      key={index}
                      className="dropdownItem"
                      onClick={() => {
                        addLocation(c);
                        setIsOpenInput(false);
                      }}
                    >
                     {c.label} {c.zip && `(${c.zip})`}
                    </div>
                  ))
                ) : (
                  <div className="noData">No location found</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                <div className="fulterDiv">
                  {/* <ExportCSVModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        data={tableData}
      /> */}
                </div>

                <div className="ScrollEffect">
                  <table className="table">
                    <thead>
                      <tr className="tableHead">
                        <th>
                          <div className="Align">
                            Name
                            <label className="custom-checkbox">
                              <input
                                type="checkbox"
                                checked={
                                  selectedRows.length === currentItems.length
                                }
                                onChange={(e) =>
                                  handleSelectAll(e.target.checked)
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        </th>

                        <th>Title</th>
                        <th>Company</th>
                        <th>Phone Number</th>
                        <th>Email</th>
                      </tr>
                    </thead>

                    <tbody>
                      {currentItems.map((row, index) => (
                        <>
                          <tr key={index} className="tableData">
                            <td className="Data" data-label="Name">
                              <div className="Align">
                                <label className="custom-checkbox">
                                  <input
                                    type="checkbox"
                                    checked={selectedRows.includes(index)}
                                    onChange={() => handleCheckboxChange(index)}
                                  />
                                  <span className="checkmark"></span>
                                </label>
                                {row["Name"] || "N/A"}
                              </div>
                            </td>

                            <td className="Data" data-label="Title">
                              <button className="btnfulter">
                                {typeof row["Title"] === "object"
                                  ? row["Title"]?.name || "N/A"
                                  : row["Title"] || "N/A"}
                              </button>
                            </td>

                            <td className="Data" data-label="Company">
                              {row["Company"] || "N/A"}
                            </td>

                            <td data-label="LinkedIn">
                              <button className="btnfulter">
                                <FiPhoneCall /> Access Mobile
                              </button>
                            </td>

                            <td className="email" data-label="Email">
                              <button
                                className="btnfulter"
                                onClick={() => handleEmailClick(index, row)}
                              >
                                <IoMdMail /> Access Email
                              </button>
                            </td>

                          </tr>
                        </>
                      ))}
                    </tbody>
                  </table>

                  <div className="apolloPagination">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 0))
                      }
                      disabled={currentPage === 0}
                    >
                      {"<"}
                    </button>

                    <select
                      value={currentPage}
                      onChange={(e) => {
                        const page = Number(e.target.value);
                        setCurrentPage(page);
                        setItemOffset(page * itemsPerPage);
                      }}
                    >
                      {Array.from({ length: pageCount }, (_, i) => (
                        <option key={i} value={i}>
                          {i + 1}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() =>
                        setCurrentPage((prev) => {
                          const next = Math.min(prev + 1, pageCount - 1);
                          setItemOffset(next * itemsPerPage);
                          return next;
                        })
                      }
                      disabled={currentPage === pageCount - 1}
                    >
                      {">"}
                    </button>

                    <span>
                      {itemOffset + 1}–
                      {Math.min(itemOffset + itemsPerPage, tableData.length)} of{" "}
                      {formatNumber(tableData.length)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {EmailShow && (
          <div className="EmailContiner" ref={emailRef}>
            <span className="Close">
              <h1 className="EmailHeading">Compose Message </h1>{" "}
              <button onClick={handlCloseEmail}>CLose</button>{" "}
            </span>
            <div className="emailForm">
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />

              <textarea
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>
            <div className="sendOrSehdual">
              <div className="Align emailAlign">
                <label className="custom-checkbox EmailCeakbox">
                  <input
                    type="radio"
                    name="sendType"
                    onChange={() => setSendType("now")}
                  />
                  <span className="checkmark"></span> Send Now
                </label>
              </div>
              <div className="Align">
                <label className="custom-checkbox">
                  <input
                    type="radio"
                    name="sendType"
                    onChange={() => setSendType("later")}
                  />
                  <span className="checkmark"></span> Schedule Later
                </label>
              </div>
             
            </div>
            <div className="DatePicler">
              {sendType === "later" && (
                <input
                  type="datetime-local"
                  value={scheduleDate || ""}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="dateInput"
                />
              )}
            </div>

            <div className="emailBtn">
              <button onClick={handleSendEmail}>Send Email</button>
            </div>

            <SendEmailModal
              show={modalShow}
              onHide={() => setModalShow(false)}
            />
          </div>
        )}
      </div>
    </>
  );
}
 
<<<<<<< HEAD


=======
>>>>>>> fafac74 (Initial commit)

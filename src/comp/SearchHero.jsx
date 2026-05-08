import React, { useEffect, useState } from "react";
import "./SearchHero.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Papa from "papaparse";
import { useRef } from "react";
export default function SearchHero() {
  const [title, settitle] = useState("");
  const [location, setLocation] = useState("");
  const tableRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const handleSearch = async () => {
    if (!title.trim() || !location.trim()) {
      toast.error("Please fill in both title and location");
      return;
    }

    const searchData = {
      title: title,
      location: location,
    };

    console.log(searchData);
    setLoading(true);

    try {
      const response = await fetch("https://oddsdrive1.com/api/apollosearch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(searchData),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }
     
      const blob = await response.blob();
      const text = await blob.text();

      const result = Papa.parse(text, {
        header: true, 
      });
      console.log(result.data);

      setTableData(result.data);
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      console.log(a);
      
      a.href = url;
      a.download = "leads.csv";
      a.click();

      toast.success("Leads downloaded successfully ");

    } catch (err) {
      console.error(err);
      toast.error("Error fetching leads ");
    }

    setLoading(false);
    settitle("");
    setLocation("")
  };
useEffect(() => {
  if (tableData.length > 0) {
    tableRef.current?.scrollIntoView({ behavior: "smooth" });
  }
}, [tableData]);
  return (
    <div className="hero-wrapper">
      <div className="hero-box">
        <h1 className="hero-title">Find exactly what you need</h1>

        <p className="hero-desc">
         lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
        </p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search title..."
            value={title}
            onChange={(e) => settitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          ></input>

          <button onClick={handleSearch}>
            {loading ? "Loading..." : "Search →"}
          </button>
        </div>
        <div className="trandingSeciton">Trending :: <span className="trendingTab">lorem</span> <span className="trendingTab">lorem</span> <span className="trendingTab">lorem</span></div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />

      {tableData.length > 0 && (
              <div className="tableDiv" ref={tableRef}>
        <table className="table">
          <thead>
            <tr className="tableHead">
              {Object.keys(tableData[0]).map((key) => (
                <th className="head" key={key}>{key}</th>
              ))}
            </tr>
          </thead>

          <tbody className="table">
            {tableData.map((row, index) => (
              <tr key={index} className="tableData">
                {Object.values(row).map((val, i) => (
                  <td key={i} className="Data">{val}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
                </div>

        )}
    </div>
  );
<<<<<<< HEAD
}

=======
}
>>>>>>> fafac74 (Initial commit)

// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());
<<<<<<< HEAD

=======
// const HUNTER_API_KEY = "eb0f98eeddd00c0b8c266521abf727c5789b8876";
//  const CLEARBIT_API_KEY = "5e9842dd9ff508e04b6f83acea2b0774";
>>>>>>> fafac74 (Initial commit)

// app.post("/search-full-data", async (req, res) => {
//   try {
//     const { query } = req.body;

//     if (!query) {
//       return res.status(400).json({ message: "Query required" });
//     }

//     // ✅ STEP 1: Get domains from DuckDuckGo
//     const searchRes = await axios.get(
//       `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json`
//     );

//     const topics = searchRes.data.RelatedTopics || [];

//     let domains = [];

//     topics.forEach((item) => {
//       if (item.FirstURL) {
//         try {
//           const url = new URL(item.FirstURL);
//           domains.push(url.hostname);
//         } catch {}
//       }
//     });

//     domains = [...new Set(domains)].slice(0, 5); // limit

//     let finalData = [];

//     // ✅ STEP 2: Domain → Hunter
//     for (let domain of domains) {
//       try {
//         const hunterRes = await axios.get(
//           "https://api.hunter.io/v2/domain-search",
//           {
//             params: {
//               domain: domain, // ✅ correct
//               api_key: HUNTER_API_KEY,
//             },
//           }
//         );

//         const emails = hunterRes.data.data.emails;

//         // ✅ STEP 3: Clearbit enrichment
//         for (let item of emails) {
//           try {
//             const email = item.value;

//             const clearbitRes = await axios.get(
//               `https://person.clearbit.com/v2/people/find?email=${email}`,
//               {
//                 headers: {
//                   Authorization: `Bearer ${CLEARBIT_API_KEY}`,
//                 },
//               }
//             );

//             finalData.push({
//               email,
//               name: clearbitRes.data.name?.fullName,
//               company: clearbitRes.data.employment?.name,
//               designation: clearbitRes.data.employment?.title,
//             });

//           } catch {
//             finalData.push({
//               email: item.value,
//               name: item.first_name || "N/A",
//               company: hunterRes.data.data.organization || domain,
//               designation: "N/A",
//             });
//           }
//         }

//       } catch (err) {
//         console.log("Hunter error:", domain);
//       }
//     }

//     res.json({
//       query,
//       domains,
//       results: finalData,
//     });

//   } catch (error) {
//     console.error(error.message);
//     res.status(500).json({ message: "Error" });
//   }
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });


// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

<<<<<<< HEAD
=======
// const HUNTER_API_KEY = "f92da918eb5da38aa6f40bd072d8a9ca5ee19a57";
>>>>>>> fafac74 (Initial commit)

// // 🔥 MAIN API
// app.post("/search", async (req, res) => {
//   try {
//     let { query } = req.body;

//     if (!query) {
//       return res.status(400).json({ message: "Query required" });
//     }

//     // ✅ Convert query to company search (important)
//     query = query + " companies";

//     // ✅ Step 1: Get domains using simple Google scrape API (free trick)
//     const searchRes = await axios.get(
//       `https://serpapi.com/search.json`,
//       {
//         params: {
//           q: query,
//           api_key: "020579e0-3967-11f1-88e7-af23d024e1be", // free account milta hai
//         },
//       }
//     );

//     let domains = [];

//     if (searchRes.data.organic_results) {
//       searchRes.data.organic_results.forEach((item) => {
//         try {
//           const url = new URL(item.link);
//           domains.push(url.hostname);
//         } catch {}
//       });
//     }

//     // fallback (agar kuch na mile)
//     if (domains.length === 0) {
//       domains = ["microsoft.com", "google.com"];
//     }

//     domains = [...new Set(domains)].slice(0, 5);

//     let results = [];

//     // ✅ Step 2: Hunter API
//     for (let domain of domains) {
//       try {
//         const hunterRes = await axios.get(
//           "https://api.hunter.io/v2/domain-search",
//           {
//             params: {
//               domain: domain,
//               api_key: HUNTER_API_KEY,
//             },
//           }
//         );

//         hunterRes.data.data.emails.forEach((item) => {
//           results.push({
//             email: item.value,
//             name: item.first_name || "N/A",
//             company: hunterRes.data.data.organization || domain,
//             source: domain,
//           });
//         });

//       } catch (err) {
//         console.log("Hunter error:", domain);
//       }
//     }

//     res.json({
//       query,
//       domains,
//       results,
//     });

//   } catch (error) {
//     console.error(error.message);
//     res.status(500).json({ message: "Error fetching data" });
//   }
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

<<<<<<< HEAD
const HUNTER_API_KEY = "xxxxxxxx";
=======
const HUNTER_API_KEY = "f92da918eb5da38aa6f40bd072d8a9ca5ee19a57";
>>>>>>> fafac74 (Initial commit)

// 🔥 Extract domains
const extractDomains = (html) => {
  const urls = [...html.matchAll(/https?:\/\/([^\/"]+)/g)];
  return [...new Set(urls.map((u) => u[1]))];
};

// 🔥 Create multiple query variations
const generateQueries = (query) => {
  return [
    query,
    query + " companies",
    query + " businesses",
    query + " services",
    query + " agencies",
    query + " firms",
  ];
};

app.post("/search", async (req, res) => {
  try {
    let { query } = req.body;

    if (!query) {
      return res.status(400).json({ message: "Query required" });
    }

    const queries = generateQueries(query);

    let domains = [];

<<<<<<< HEAD
    //  Multiple queries + pages
=======
    // 🔥 Multiple queries + pages
>>>>>>> fafac74 (Initial commit)
    for (let q of queries) {
      for (let page = 0; page < 5; page++) {
        try {
          const start = page * 10;

          const searchRes = await axios.get(
            `https://www.google.com/search?q=${encodeURIComponent(q)}&start=${start}`,
            {
              headers: { "User-Agent": "Mozilla/5.0" },
            }
          );

          domains.push(...extractDomains(searchRes.data));

        } catch (err) {
          console.log("Search failed:", q);
        }
      }
    }

<<<<<<< HEAD
    //  unique + limit increase
=======
    // 🔥 unique + limit increase
>>>>>>> fafac74 (Initial commit)
    domains = [...new Set(domains)].slice(0, 100);

    let results = [];

<<<<<<< HEAD
    //  Hunter API
=======
    // 🔥 Hunter API
>>>>>>> fafac74 (Initial commit)
    for (let domain of domains) {
      try {
        const hunterRes = await axios.get(
          "https://api.hunter.io/v2/domain-search",
          {
            params: {
              domain,
              api_key: HUNTER_API_KEY,
            },
          }
        );

        hunterRes.data.data.emails.forEach((item) => {
          results.push({
            email: item.value,
            name: item.first_name || "N/A",
            company: hunterRes.data.data.organization || domain,
            source: domain,
          });
        });

<<<<<<< HEAD
        //  Stop if too many results
=======
        // 🔥 Stop if too many results
>>>>>>> fafac74 (Initial commit)
        if (results.length > 2000) break;

      } catch (err) {
        console.log("Hunter error:", domain);
      }
    }

    res.json({
      query,
      totalDomains: domains.length,
      totalResults: results.length,
      results,
    });

  } catch (error) {
    console.log("MAIN ERROR:", error.message);
    res.status(500).json({ message: "Error fetching data" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});



// https://hunter.io/api-keys
// https://app.snov.io/database-search/prospects


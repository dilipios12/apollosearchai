const express = require('express');
const axios = require('axios');
const { Parser } = require('json2csv');
require('dotenv').config();
const nodemailer = require("nodemailer");

const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const APOLLO_API_KEY = process.env.APOLLO_API_KEY;

// parser
function parseInput(input) {
  let clean = input.toLowerCase();
clean = clean.replace(
  /\b(best|top|in|near|of|for|and|with|from|at|on|to|a|an|the|find|search|list|show|me|give|companies|company|people|person|contacts|leads)\b/g,
  ''
).trim();
  const parts = clean.split(' ');
  const jobTitle = parts[0];
  const location = parts.slice(1).join(' ');

  return { jobTitle, location };
}


let storedLeads = []; // 👈 memory store (temporary)

app.post('/search', async (req, res) => {
  try {
    const { title } = req.body;
 
    if (!title || title.trim() === '') {
      return res.status(400).send('Title is required');
    }
 
    const { jobTitle, location } = parseInput(title);
 
    let allPeople = [];
    let page = 1;
    const MAX_PAGES = 5; //  control limit (5 pages = ~500 records)
 
    while (page <= MAX_PAGES) {
      const params = new URLSearchParams();
 
      params.append('person_titles[]', jobTitle);
      params.append('page', page);
      params.append('per_page', 100); //  max records per request
 
      if (location && location.trim() !== '') {
        params.append('person_locations[]', location);
      }
 
      const response = await axios.post(
        'https://api.apollo.io/api/v1/mixed_people/api_search',
        params,
        {
          headers: {
            'x-api-key': APOLLO_API_KEY,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );
 
      const people = response.data.people || [];
 
      if (people.length === 0) break; // stop if no more data
 
      allPeople = [...allPeople, ...people];
 
      page++;
    }
 
    // map data
    const leads = allPeople.map(p => ({
      Name: (p.first_name || '') + ' ' + (p.last_name || ''),
      Title: p.title || '',
      Company: p.organization?.name || '',
      LinkedIn: p.linkedin_url || '',
      Email: p.email || '',
      Location: p.city || ''
    }));
 
    const parser = new Parser();
    const csv = parser.parse(leads);
 
    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
 
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error fetching data');
  }
});


//  Sort Mapping (Frontend → Apollo)
const getSortField = (sortBy) => {
  switch (sortBy) {
    case "Name":
      return "first_name";
    case "title":
      return "title";
    case "Company":
      return "organization.name";
    case "Emails":
      return "email";
    case "Phone numbers":
      return "phone_numbers";
    case "Company · Number of employees":
      return "organization.num_employees";
    case "Company · Industries":
      return "organization.industry";
    default:
      return null; // Relevance
  }
};


app.post('/advanced-search', async (req, res) => {
  try {
    const {
      titles = [],
      locations = [],
      seniorities = [],
      keywords = "",
      companyDomains = [],
      emailStatus = [],
      industries = [],
      employeesRange = [],
      companyNames = [],          //  include
      excludeCompanies = [],      //  exclude
      includePastCompany = false,
      excludePastCompany = false,
      sortBy = "Relevance",
      sortOrder = "asc"
    } = req.body;

    let allPeople = [];
    let page = 1;
    const MAX_PAGES = 5;

    while (page <= MAX_PAGES) {
      const params = new URLSearchParams();

      //  Titles
      titles.forEach(t => params.append('person_titles[]', t));

      //  Locations
      locations.forEach(loc => params.append('person_locations[]', loc));

      // Seniority
      seniorities.forEach(s => params.append('person_seniorities[]', s));

      //  Keywords
      if (keywords) params.append('q_keywords', keywords);

      //  Company Domains
      companyDomains.forEach(d =>
        params.append('q_organization_domains_list[]', d)
      );

      //  Company Include
      companyNames.forEach(name =>
        params.append('organization_names[]', name)
      );

      //  Company Exclude
      excludeCompanies.forEach(name =>
        params.append('not_organization_names[]', name)
      );

      //  Past Company
      if (includePastCompany) {
        params.append('include_past_organizations', 'true');
      }

      if (excludePastCompany) {
        params.append('exclude_past_organizations', 'true');
      }

      //  Email Status
      emailStatus.forEach(e =>
        params.append('contact_email_status[]', e)
      );

      //  Industry
      industries.forEach(i =>
        params.append('organization_industries[]', i)
      );

      //  Employees Range
      employeesRange.forEach(r =>
        params.append('organization_num_employees_ranges[]', r)
      );

      //  Pagination
      params.append('page', page);
      params.append('per_page', 100);

      //  REMOVE Apollo sorting (causes errors)
      // Apollo sorting unreliable → handled below

      const response = await axios.post(
        'https://api.apollo.io/api/v1/mixed_people/api_search',
        params,
        {
          headers: {
            'x-api-key': APOLLO_API_KEY,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      const people = response.data.people || [];

      if (people.length === 0) break;

      allPeople.push(...people);
      page++;

      await new Promise(r => setTimeout(r, 300));
    }

    //  Clean Data
    let leads = allPeople.map(p => ({
      Name: `${p.first_name || ''} ${p.last_name || ''}`.trim(),
      Title: p.title || '',
      Company: p.organization?.name || '',
      Email: p.email || '',
      Phone: p.phone_numbers?.[0]?.sanitized_number || '',
      Location: [p.city, p.state, p.country].filter(Boolean).join(', ')
    }));

    // Backend Company Filter Fallback (safe)
    if (companyNames.length > 0) {
      leads = leads.filter(l =>
        companyNames.some(c =>
          l.Company.toLowerCase().includes(c.toLowerCase())
        )
      );
    }

    if (excludeCompanies.length > 0) {
      leads = leads.filter(l =>
        !excludeCompanies.some(c =>
          l.Company.toLowerCase().includes(c.toLowerCase())
        )
      );
    }

    //  Universal Sorting (FINAL FIX)
    const sortKeyMap = {
      name: "Name",
      title: "Title",
      company: "Company",
      email: "Email",
      location: "Location"
    };

    if (sortBy && sortBy.toLowerCase() !== "relevance") {
      const key = sortKeyMap[sortBy.toLowerCase()];

      if (key) {
        leads.sort((a, b) => {
          const valA = (a[key] || "").toLowerCase();
          const valB = (b[key] || "").toLowerCase();

          if (sortOrder === "asc") {
            return valA.localeCompare(valB);
          } else {
            return valB.localeCompare(valA);
          }
        });
      }
    }

    res.json({
      total: leads.length,
      data: leads
    });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error in advanced search');
  }
});

app.post('/filter-data', (req, res) => {
  try {
    let data = [...storedLeads];

    const {
      name,
      title,
      company,
      email,
      sortBy = 'Name',
      sortOrder = 'asc'
    } = req.body;

    // 🔹 Filtering
    if (name) {
      data = data.filter(d =>
        d.Name.toLowerCase().includes(name.toLowerCase())
      );
    }

    if (title) {
      data = data.filter(d =>
        d.Title.toLowerCase().includes(title.toLowerCase())
      );
    }

    if (company) {
      data = data.filter(d =>
        d.Company.toLowerCase().includes(company.toLowerCase())
      );
    }

    if (email) {
      data = data.filter(d =>
        d.Email.toLowerCase().includes(email.toLowerCase())
      );
    }

    // 🔹 Sorting
    data.sort((a, b) => {
      let valA = (a[sortBy] || '').toString().toLowerCase();
      let valB = (b[sortBy] || '').toString().toLowerCase();

      if (sortOrder === 'asc') {
        return valA.localeCompare(valB);
      } else {
        return valB.localeCompare(valA);
      }
    });

    res.json({
      total: data.length,
      data
    });

  } catch (err) {
    res.status(500).send('Filter error');
  }
});





//  ENV based use karo
// const REDIRECT_URI = "https://oddsdrive1.com/api/auth/google/callback";
const REDIRECT_URI ="http://localhost:5000/auth/google/callback"



// const FRONTEND_URL = "https://backupbuying.com/buyingai"
const FRONTEND_URL="http://localhost:3000";


/////////////////////////////


app.get("/auth/google", (req, res) => {
  const scope = encodeURIComponent(
    "openid email https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/gmail.send"
  );

  const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}
  &redirect_uri=${REDIRECT_URI}
  &response_type=code
  &scope=${scope}
  &access_type=offline
  &prompt=consent`;

  res.redirect(url.replace(/\s+/g, ""));
});

//////////////////////////////////////////////////////////
// CALLBACK
//////////////////////////////////////////////////////////

app.get("/auth/google/callback", async (req, res) => {
  const code = req.query.code;
  try {
    const tokenRes = await axios.post(
      "https://oauth2.googleapis.com/token",
      new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret:process.env.CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: "authorization_code",
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );
    const access_token = tokenRes.data.access_token;
    const refresh_token = tokenRes.data.refresh_token;
    const userRes = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${access_token}` },
      }
    );
    const email = userRes.data.email;
    console.log(email);

    res.redirect(
      `${FRONTEND_URL}?email=${email}&token=${access_token}&refresh=${refresh_token}`
    );

  } catch (error) {
    console.log("LOGIN ERROR:", error.response?.data);
    res.send("Login Error");
  }
});

//////////////////////////////////////////////////////////
// SEND EMAIL
//////////////////////////////////////////////////////////

app.post("/send-email", async (req, res) => {
  try {
    const { subject, message, access_token } = req.body;

    const rawMessage = [
      "To: dev@iosandweb.net", //  hardcoded
      `Subject: ${subject}`,
      "Content-Type: text/plain; charset=utf-8",
      "",
      message,
    ].join("\n");

    const encodedMessage = Buffer.from(rawMessage)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    const response = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          raw: encodedMessage,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("EMAIL ERROR:", data);
      return res.status(500).json({ error: data });
    }

    res.json({ success: true });

  } catch (err) {
    console.log("SERVER ERROR:", err);
    res.status(500).json({ error: "Email failed" });
  }
});
//////////////////////////////////////////////////////////
// REFRESH TOKEN
//////////////////////////////////////////////////////////

app.post("/refresh-token", async (req, res) => {
  const { refresh_token } = req.body;

  try {
    const response = await axios.post(
      "https://oauth2.googleapis.com/token",
      new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret:process.env.CLIENT_SECRET,
        refresh_token,
        grant_type: "refresh_token",
      })
    );

    res.json({ access_token: response.data.access_token });

  } catch (err) {
    res.status(500).json({ error: "Token refresh failed" });
  }
});


app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000');
});



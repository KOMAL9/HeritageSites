import React, { useState, useEffect } from "react";
import './SearchResults.css'; 
import { Link } from "react-router-dom";

function SearchResults() {
  const [sites, setSites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredSites, setFilteredSites] = useState([]);

  useEffect(() => {
    fetch(
      `${process.env.NODE_ENV === "production" ? "" : "http://localhost:5001"}/api/heritage-sites`
    )
      .then((res) => res.json())
      .then((data) => {
        const tajIndex = data.findIndex(
          (site) => site.name === "Taj Mahal"
        );
      
        const veniceIndex = data.findIndex(
          (site) => site.name === "Venice and its Lagoon"
        );
      
        if (tajIndex !== -1 && veniceIndex !== -1) {
          [data[tajIndex], data[veniceIndex]] =
            [data[veniceIndex], data[tajIndex]];
        }
      
        setSites(data);
        setFilteredSites(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // Handle search
  const handleSearch = () => {
    const filtered = sites.filter((site) =>
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (site.tags && site.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    );
    setFilteredSites(filtered);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "Arial, sans-serif" }}>
      {/* Title */}
      <h2 style={{ fontSize: "28px", marginBottom: "20px", color: "#333" ,fontFamily: "Serif"
}}>

        Search Heritage Sites
      </h2>
<div style={{margin:10,padding:3,color:"navy"}}><i>Heritage sites offer insights into ancient civilizations, architectural advancements, environmental adaptations, and cultural evolution.</i></div>
      {/* Search Box */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by name or tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            outline: "none",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: "10px 15px",
            backgroundColor: "navy",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Search
        </button>
      </div>


<div class="tags-container">
  <span>#Prehistoric</span>
  <span>#Rock-Cut</span>
 
  <span>#Cave Paintings</span>
  
  
  <span>#Religious</span>
  
  <span>#Ancient City</span>
  
  <span>#Indus valley</span>
  <span>#Archaeology</span>
  <span>#Khmer empire</span>
 
  <span>#Buddhist-Hindu</span>
  <span>#Pakistan</span>
 
  <span>#Hoysala</span>
  <span>#Christianity</span>
  <span>#Medieval</span>


</div>
<div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {filteredSites.length > 0 ? (
          filteredSites.map((site) => (
            <div
              key={site._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                width: "320px",
                borderRadius: "8px",
                boxShadow: "2px 2px 12px rgba(0, 0, 0, 0.1)",
                transition: "0.3s",
                backgroundColor: "rgba(0, 0, 128, 0.1)",
              }}
            >
              <Link
                to={`/site/${site._id}`}
                style={{ textDecoration: "none", color: "black" }}
              >
                <h3 style={{ fontSize: "20px", marginBottom: "10px", color: "navy" }}>
                  {site.name}
                </h3>
                <p><strong>Location:</strong> {site.location}</p>
                <p><strong>Type:</strong> {site.type}</p>
                <p><strong>Scientific Importance:</strong> {site.scientific_importance}</p>

                {site.images && site.images.length > 0 && (
                  <img
                    src={site.images[0]}
                    alt={site.name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "5px",
                      marginTop: "10px",
                      
                    }}
                  />
                )}
              </Link>
            </div>
          ))
        ) : (
          <p style={{ fontSize: "18px", marginTop: "20px", color: "#888" }}>No sites found.</p>
        )}
      </div>

      {/* UNESCO World Heritage Sites Information */}
      <div style={{
        backgroundColor: "F5F5F5",
        padding: "20px",
        marginTop: "40px",
        borderRadius: "8px",
        textStyle:"Serif",
        boxShadow: "2px 2px 12px rgba(0, 0, 128, 0.1)",
        textAlign: "left",
        maxWidth: "1050px",
        margin: "40px auto"
      }}>
       
<ul>
  <div style={{color:"navy",margin:5,padding:4,textAlign:"center"}}><b><i>Scientific Importance of World & Indian Heritage Sites (esp. Cultural)</i></b></div>
  

  <li><strong>Archaeological and Historical Significance</strong></li>
  <ul>
    <li>Sites like <strong>Mohenjo-Daro (Pakistan)</strong> and <strong>Kalibangan (India)</strong> provide evidence of <strong>urban planning, trade, and agriculture</strong> from the Indus Valley Civilization (~2600 BCE).</li>
    <li>Rock paintings in <strong>Bhimbetka (India)</strong> reveal prehistoric human life and artistic expression.</li>
  </ul>

  <li><strong>Architectural and Engineering Marvels</strong></li>
  <ul>
    <li><strong>Taj Mahal (India)</strong> and <strong>Angkor Wat (Cambodia)</strong> demonstrate <strong>advanced building techniques, symmetry, and material science</strong>.</li>
    <li>The <strong>Konark Sun Temple (Odisha)</strong> is a prime example of early knowledge in <strong>astronomy and solar alignment</strong>.</li>
  </ul>

  <li><strong>Scientific Study of Materials & Conservation</strong></li>
  <ul>
    <li>Ancient construction techniques such as <strong>lime mortar, interlocking stones, and wooden reinforcement</strong> inspire <strong>sustainable architecture</strong> today.</li>
    <li><strong>UNESCO sites like Hampi and Ajanta Caves</strong> are monitored for <strong>climate impact, air pollution, and structural preservation</strong>.</li>
  </ul>

  <li><strong>Cultural Anthropology & Linguistics</strong></li>
  <ul>
    <li>Scripts, paintings, and murals provide insights into <strong>language evolution, religious beliefs, and trade influences</strong>.</li>
    <li>The <strong>Ellora and Ajanta Caves</strong> depict a <strong>fusion of Buddhist, Hindu, and Jain traditions</strong>, showing early cultural exchanges.</li>
  </ul>

  <li><strong>Climate and Environmental Studies</strong></li>
  <ul>
    <li>Heritage sites like <strong>Machu Picchu (Peru)</strong> and <strong>Hampi (India)</strong> were built using <strong>eco-friendly, disaster-resistant techniques</strong>, providing knowledge on <strong>sustainable urban development</strong>.</li>
    <li>Studies on <strong>Venice and its Lagoon (Italy)</strong> help understand <strong>rising sea levels and heritage preservation</strong>.</li>
  </ul>

  <li><strong>UNESCO World Heritage Sites</strong></li>
  <ul>
    <li><strong>UNESCO</strong> protects <strong>heritage sites of outstanding cultural and scientific value</strong>.</li>
    <li>As of <strong>2024</strong>, there are <strong>1,199 UNESCO sites</strong> worldwide, including <strong>42 in India</strong>.</li>
    <li>These sites are classified as <strong>Cultural, Natural, and Mixed</strong> heritage and are monitored for <strong>preservation, research, and tourism management</strong>.</li>
  </ul>

  <li><strong>To conclude,</strong></li>
  <ul>
    <li style={{listStyleType:"none"}}>Heritage sites help scientists and historians <strong>decode human progress</strong>, inspire <strong>modern sustainable practices</strong>, and ensure their <strong>conservation for future generations</strong>.</li>
  </ul>
</ul>
      </div>
    </div>
  );
}

export default SearchResults;

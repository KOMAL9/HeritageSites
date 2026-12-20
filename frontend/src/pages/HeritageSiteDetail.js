import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function HeritageSiteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [site, setSite] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch(
      `${process.env.NODE_ENV === "production" ? "" : "http://localhost:5001"}/api/heritage-sites/${id}`
    )
      .then((res) => res.json())
      .then((data) => setSite(data))
      .catch((error) => console.error("Error fetching site details:", error));
  }, [id]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "row",
      width: "90%",
      maxWidth: "1200px",
      margin: "40px auto",
      border: "2px solid #ddd",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    }}>
      {site && site.images && site.images.length > 0 && (
        <div style={{ width: "50%", overflow: "hidden" }}>
          <img
            src={site.images[0]}
            alt={site.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}
      <div style={{
        width: "50%",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        textAlign: "left",
        backgroundColor: "#f9f9f9",
      }}>
        {site ? (
          <>
            <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>{site.name}</h1>
            <p><strong>Location:</strong> {site.location}</p>
            <p><strong>Type:</strong> {site.type}</p>
            <p><strong>Scientific Importance:</strong> {site.scientific_importance}</p>
            <p><strong>Conservation Efforts:</strong> {site.conservation_efforts}</p>
            <p><strong>Established (or Date of Inscription by UNESCO):</strong> {site.established_date === "Ancient" ? "Ancient" : new Date(site.established_date).toDateString()}</p>
            {site.tags && site.tags.length > 0 && (
              <div>
                <strong>Tags:</strong>
                <div style={{ marginTop: "10px" }}>
                  {site.tags.map((tag, index) => (
                    <span key={index} style={{
                      backgroundColor: "#f1f1f1",
                      padding: "5px 10px",
                      marginRight: "10px",
                      borderRadius: "20px",
                      fontSize: "16px",
                    }}>#{tag}</span>
                  ))}
                </div>
              </div>
            )}
            <button onClick={openModal} style={{
              marginTop: "20px",
              padding: "12px 20px",
              fontSize: "16px",
              backgroundColor: "rgba(0, 0, 128, 0.6)",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
              width: "40%",
              margin: "20px auto 10px auto"
            }}>Heritage & updates</button>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      {isModalOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "50%",
            maxWidth: "600px",
            position: "relative",
            textAlign: "left"
          }}>
            <button onClick={closeModal} style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "30px",
              height: "30px",
              cursor: "pointer"
            }}>X</button>
            <h2 style={{textAlign:"center"}}>Legacy & latest developments</h2>
            <ul>
              {site.moreInfo && site.moreInfo.length > 0 ? (
                site.moreInfo.map((info, index) => <li key={index}>{info}</li>)
              ) : (
                <p>No additional information available.</p>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default HeritageSiteDetail;

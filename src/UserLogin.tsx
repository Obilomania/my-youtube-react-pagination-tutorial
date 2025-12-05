import React, { useState } from "react";
import { locationData } from "./locationData";
import "./UserLogin.css";

interface UserLoginProps {
  itemsPerPage?: number;
}

const UserLogin: React.FC<UserLoginProps> = ({ itemsPerPage = 4 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = locationData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = locationData.slice(indexOfFirstItem, indexOfLastItem);

  const formatPrice = (price: number): string => {
    if (price >= 1000000) return `₦${(price / 1000000).toFixed(1)}M`;
    if (price >= 1000) return `₦${(price / 1000).toFixed(0)}K`;
    return `₦${price}`;
  };

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="user-login">
      <div className="user-login-header">
        <h1>Homelora Estates - Available Properties</h1>
        <p className="page-info">
          Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)}{" "}
          of {totalItems} properties
        </p>
      </div>

      <div className="properties-grid">
        {currentItems.map((property) => (
          <div key={property.id} className="property-card">
            <div className="property-image">
              <img
                src={property.images[0]}
                alt={property.title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/300x200?text=Property+Image";
                }}
              />
              <span className="property-badge">
                {property.type === "shortlet" ? "🏨 Shortlet" : "🏠 For Rent"}
              </span>
              <span className="property-price">
                {property.type === "shortlet"
                  ? `${formatPrice(property.price)}/night`
                  : `${formatPrice(property.price)}/year`}
              </span>
            </div>

            <div className="property-content">
              <h3 className="property-title">{property.title}</h3>

              <div className="property-location">
                <span>📍</span>
                <span>
                  {property.city}, {property.state}
                </span>
              </div>

              <div className="property-details">
                <div className="detail">
                  <span>👤</span>
                  <span>
                    {property.guest} guest{property.guest !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="detail">
                  <span>🛏️</span>
                  <span>
                    {property.bed} bed{property.bed !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="detail">
                  <span>🚿</span>
                  <span>
                    {property.bath} bath{property.bath !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="detail">
                  <span>🏠</span>
                  <span>
                    {property.room} room{property.room !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              <div className="property-rating">
                <div className="stars">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <span
                        key={i}
                        className={
                          i < Math.floor(property.rating)
                            ? "star-filled"
                            : "star-empty"
                        }
                      >
                        ★
                      </span>
                    ))}
                </div>
                <span className="rating-text">
                  {property.rating.toFixed(1)} ({property.reviewCount} reviews)
                </span>
              </div>

              <p className="property-description">
                {property.description.length > 100
                  ? `${property.description.substring(0, 100)}...`
                  : property.description}
              </p>

              <button className="view-button">View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <div className="pagination-info">
          Page {currentPage} of {totalPages}
        </div>

        <div className="pagination-controls">
          <button
            className={`pagination-btn ${currentPage === 1 ? "disabled" : ""}`}
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>

          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  className={`page-number ${
                    currentPage === number ? "active" : ""
                  }`}
                  onClick={() => handlePageChange(number)}
                >
                  {number}
                </button>
              )
            )}
          </div>

          <button
            className={`pagination-btn ${
              currentPage === totalPages ? "disabled" : ""
            }`}
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;

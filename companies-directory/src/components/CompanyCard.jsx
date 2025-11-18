import React from "react";

export default function CompanyCard({ company }) {
  return (
    <div className="company-card">
      <h3>{company.name}</h3>
      <p><strong>Industry:</strong> {company.industry}</p>
      <p><strong>Location:</strong> {company.location}</p>
      <p><strong>Employees:</strong> {company.employees}</p>
      <a href={company.website} target="_blank" rel="noreferrer">Website</a>
    </div>
  );
}

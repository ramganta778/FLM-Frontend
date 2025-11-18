import React, { useEffect, useMemo, useState } from "react";
import { getCompanies } from "../api/Api";
import Filters from "../components/Filters";
import CompanyCard from "../components/CompanyCard";
import Loading from "../components/Loading";
import Pagination from "../components/Pagination";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // filter state
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [sort, setSort] = useState({ field: "name", dir: "asc" });

  // pagination
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    setLoading(true);
    setError(null);
    getCompanies()
      .then((res) => setCompanies(res.data))
      .catch((err) => setError(err.message || "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  // filter options
  const locations = useMemo(() => ["All", ...new Set(companies.map(c => c.location))], [companies]);
  const industries = useMemo(() => ["All", ...new Set(companies.map(c => c.industry))], [companies]);

  // filtered + sorted
  const filtered = useMemo(() => {
    let list = [...companies];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q));
    }
    if (location !== "All") list = list.filter(c => c.location === location);
    if (industry !== "All") list = list.filter(c => c.industry === industry);

    if (sort.field) {
      list.sort((a,b) => {
        const valA = (a[sort.field] || "").toString().toLowerCase();
        const valB = (b[sort.field] || "").toString().toLowerCase();
        return sort.dir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    return list;
  }, [companies, query, location, industry, sort]);

  // pagination
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  useEffect(() => { if (page > totalPages) setPage(1); }, [totalPages]);
  const visible = filtered.slice((page-1)*pageSize, page*pageSize);

  return (
    <div className="container">
      <h1>Companies Directory</h1>

      <Filters
        query={query}
        setQuery={setQuery}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        locations={locations}
        industries={industries}
        sort={sort}
        setSort={setSort}
      />

      {loading && <Loading />}

      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="no-results">No companies found.</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <>
          <div className="cards-grid">
            {visible.map(c => (
              <CompanyCard key={c._id || c.id} company={c} />
            ))}
          </div>

          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      )}
    </div>
  );
}

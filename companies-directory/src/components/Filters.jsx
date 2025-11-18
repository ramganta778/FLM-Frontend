import React from "react";

export default function Filters({
  query, setQuery,
  location, setLocation,
  industry, setIndustry,
  locations = [], industries = [],
  sort, setSort
}) {
  return (
    <div className="filters">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name..."
        className="input"
      />

      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="select"
      >
        {locations.map((l, i) => (
          <option key={i} value={l}>{l}</option>
        ))}
      </select>

      <select
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        className="select"
      >
        {industries.map((i, idx) => (
          <option key={idx} value={i}>{i}</option>
        ))}
      </select>

      <select
        value={sort.field + "_" + sort.dir}
        onChange={(e) => {
          const [field, dir] = e.target.value.split("_");
          setSort({ field, dir });
        }}
        className="select"
      >
        <option value="name_asc">Name A → Z</option>
        <option value="name_desc">Name Z → A</option>
        <option value="employees_desc">Employees ↓</option>
        <option value="employees_asc">Employees ↑</option>
      </select>
    </div>
  );
}

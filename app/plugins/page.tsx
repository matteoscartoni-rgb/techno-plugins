"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function PluginsPage() {
  const [plugins, setPlugins] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceSort, setPriceSort] = useState("none");

  const categories = ["All", "Synth", "Drum", "FX"];

  useEffect(() => {
    const fetchPlugins = async () => {
      const { data } = await supabase.from("plugins").select("*");
      setPlugins(data || []);
      setFiltered(data || []);
    };
    fetchPlugins();
  }, []);

  useEffect(() => {
    let temp = [...plugins];

    if (query) {
      temp = temp.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.developer.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (categoryFilter !== "All") {
      temp = temp.filter((p) => p.category === categoryFilter);
    }

    if (priceSort === "asc") {
      temp.sort((a, b) => a.price - b.price);
    } else if (priceSort === "desc") {
      temp.sort((a, b) => b.price - a.price);
    }

    setFiltered(temp);
  }, [query, categoryFilter, priceSort, plugins]);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>All Plugins</h1>

      <input
        type="text"
        placeholder="Search plugin or developer..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "100%", marginBottom: "20px", fontSize: "16px" }}
      />

      <div style={{ marginBottom: "20px", display: "flex", gap: "20px" }}>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={priceSort} onChange={(e) => setPriceSort(e.target.value)}>
          <option value="none">Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {filtered.map((plugin) => (
          <div key={plugin.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "20px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
            <img
              src={plugin.image_url || "https://via.placeholder.com/400"}
              alt={plugin.name}
              style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
            />
            <h3 style={{ marginTop: "10px" }}>{plugin.name}</h3>
            <p style={{ color: "#555", margin: "5px 0" }}>{plugin.developer}</p>
            <p style={{ fontWeight: "bold", margin: "5px 0" }}>${plugin.price}</p>
            <Link
              href={`/plugins/${plugin.slug}`}
              style={{
                display: "inline-block",
                padding: "10px 15px",
                background: "black",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
                marginTop: "10px"
              }}
            >
              Check Price
            </Link>
          </div>
        ))}
        {filtered.length === 0 && <p>No plugins found</p>}
      </div>
    </div>
  );
}


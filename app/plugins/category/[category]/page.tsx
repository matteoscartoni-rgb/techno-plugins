"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

// SEO dinamico
export async function generateMetadata({ params }: { params: { category: string } }) {
  const { category } = params;

  return {
    title: `Best ${category} VST Plugins 2026 | Techno Plugins`,
    description: `Discover the top ${category} plugins for music production. Compare prices and check deals with affiliate links.`
  };
}

interface Plugin {
  id: number;
  name: string;
  developer: string;
  category: string;
  price: number;
  image_url: string;
  affiliate_url: string;
}

// Componente Client
export default function CategoryPageClient({ category }: { category: string }) {
  const [plugins, setPlugins] = useState<Plugin[]>([]);
  const [filtered, setFiltered] = useState<Plugin[]>([]);
  const [query, setQuery] = useState("");
  const [priceSort, setPriceSort] = useState("none");

  useEffect(() => {
    const fetchPlugins = async () => {
      const { data } = await supabase
        .from("plugins")
        .select("*")
        .eq("category", category);

      setPlugins(data || []);
      setFiltered(data || []);
    };
    fetchPlugins();
  }, [category]);

  // Filtra e ordina
  useEffect(() => {
    let temp = [...plugins];

    if (query) {
      temp = temp.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.developer.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (priceSort === "asc") {
      temp.sort((a, b) => a.price - b.price);
    } else if (priceSort === "desc") {
      temp.sort((a, b) => b.price - a.price);
    }

    setFiltered(temp);
  }, [query, priceSort, plugins]);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Best {category} Plugins</h1>
      <p>Discover the top {category} VST plugins for your music production. Compare prices and check deals.</p>

      {/* Barra ricerca e filtri */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search plugin or developer..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "10px", flexGrow: 1, minWidth: "200px" }}
        />

        <select value={priceSort} onChange={(e) => setPriceSort(e.target.value)}>
          <option value="none">Sort by Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>

      {/* Griglia plugin */}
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
            <a
              href={plugin.affiliate_url}
              target="_blank"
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
            </a>
          </div>
        ))}
        {filtered.length === 0 && <p>No plugins found</p>}
      </div>
    </div>
  );
}

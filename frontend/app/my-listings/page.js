"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const backendBase =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:5000";

export default function MyListingsPage() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${backendBase}/api/listings/my/listings`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setListings(data));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
        }}
      >
        My Listings
      </h1>

      {listings.length === 0 ? (
        <p>No listings found</p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: 16,
          }}
        >
          {listings.map((item) => (
            <Link
              key={item._id}
              href={`/marketplace/${item._id}`}
              style={{
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <div
                style={{
                  border: "1px solid #e5e7eb",
                  padding: 20,
                  borderRadius: 14,
                  background: "#fff",
                  cursor: "pointer",
                  transition: "0.2s",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#111827",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#f97316",
                  }}
                >
                  ₹{item.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
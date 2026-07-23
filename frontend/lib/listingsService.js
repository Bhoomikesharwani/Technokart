const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

// Sabhi listings
const getAllListings = async ({ search = "", category = "" }) => {
  try {
    const query = new URLSearchParams({ search, category }).toString();
    const response = await fetch(`${API_URL}/api/listings?${query}`);
    if (!response.ok) throw new Error("Failed to fetch listings");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// Single listing by ID  ← YE ADD KARO
export const getListingById = async (id) => {
  const response = await fetch(`${API_URL}/api/listings/${id}`);
  if (!response.ok) throw new Error("Listing not found");
  return await response.json();
};

export default getAllListings;
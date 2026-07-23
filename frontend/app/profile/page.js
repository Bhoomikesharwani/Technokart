// // "use client";

// // import { useAuth } from "@/context/AuthContext";

// // export default function ProfilePage() {
// //   const { user } = useAuth();

// //   if (!user) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <h1 className="text-xl">Please login first</h1>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen p-10">
// //       <h1 className="text-3xl font-bold">Profile</h1>

// //       <div className="mt-6 space-y-2">
// //         <p><b>Name:</b> {user.name}</p>
// //         <p><b>Email:</b> {user.email}</p>
// //       </div>
// //     </div>
// //   );
// // }


// "use client";

// import { useEffect, useState } from "react";
// import {
//   User,
//   Mail,
//   Phone,
//   Calendar,
//   MapPin,
//   ShieldCheck,
//   Package,
//   Heart,
//   MessageCircle,
//   LogOut,
//   Pencil,
// } from "lucide-react";

// const backendBase =
//   process.env.NEXT_PUBLIC_BACKEND_URL ||
//   "http://localhost:5000";

// export default function ProfilePage() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     fetch(`${backendBase}/api/auth/me`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/";
//   };

//   if (loading) {
//     return (
//       <div
//         style={{
//           minHeight: "100vh",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           fontSize: 18,
//           fontWeight: 600,
//           color: "#f97316",
//           background: "#fff7ed",
//         }}
//       >
//         Loading Profile...
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#fff7ed",
//         padding: "40px 20px",
//         fontFamily: "sans-serif",
//       }}
//     >
//       {/* Top Card */}
//       <div
//         style={{
//           maxWidth: 1100,
//           margin: "0 auto",
//           background: "#fff",
//           borderRadius: 28,
//           overflow: "hidden",
//           boxShadow: "0 10px 40px rgba(249,115,22,0.12)",
//           border: "1px solid #fed7aa",
//         }}
//       >
//         {/* Banner */}
//         <div
//           style={{
//             height: 180,
//             background:
//               "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fdba74 100%)",
//             position: "relative",
//           }}
//         >
//           {/* Avatar */}
//           <div
//             style={{
//               position: "absolute",
//               left: 40,
//               bottom: -50,
//               width: 110,
//               height: 110,
//               borderRadius: "50%",
//               background: "#fff",
//               border: "5px solid white",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
//             }}
//           >
//             <User size={46} color="#f97316" />
//           </div>
//         </div>

//         {/* Content */}
//         <div
//           style={{
//             padding: "70px 40px 40px",
//           }}
//         >
//           {/* Name + Edit */}
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               flexWrap: "wrap",
//               gap: 16,
//               marginBottom: 30,
//             }}
//           >
//             <div>
//               <h1
//                 style={{
//                   margin: 0,
//                   fontSize: 34,
//                   fontWeight: 800,
//                   color: "#111827",
//                 }}
//               >
//                 {user?.name || "User"}
//               </h1>

//               <p
//                 style={{
//                   marginTop: 6,
//                   color: "#6b7280",
//                   fontSize: 15,
//                 }}
//               >
//                 Welcome back 👋
//               </p>
//             </div>

//             <button
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 8,
//                 background: "#f97316",
//                 color: "#fff",
//                 border: "none",
//                 padding: "12px 18px",
//                 borderRadius: 12,
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 fontSize: 14,
//               }}
//             >
//               <Pencil size={16} />
//               Edit Profile
//             </button>
//           </div>

//           {/* Info Grid */}
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
//               gap: 20,
//               marginBottom: 35,
//             }}
//           >
//             {/* Email */}
//             <div
//               style={{
//                 background: "#fff7ed",
//                 padding: 20,
//                 borderRadius: 18,
//                 border: "1px solid #fed7aa",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                   marginBottom: 10,
//                 }}
//               >
//                 <Mail color="#f97316" size={20} />
//                 <span
//                   style={{
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Email
//                 </span>
//               </div>

//               <p
//                 style={{
//                   margin: 0,
//                   color: "#4b5563",
//                   wordBreak: "break-word",
//                 }}
//               >
//                 {user?.email || "No email"}
//               </p>
//             </div>

//             {/* Phone */}
//             <div
//               style={{
//                 background: "#fff7ed",
//                 padding: 20,
//                 borderRadius: 18,
//                 border: "1px solid #fed7aa",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                   marginBottom: 10,
//                 }}
//               >
//                 <Phone color="#f97316" size={20} />
//                 <span
//                   style={{
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Phone
//                 </span>
//               </div>

//               <p
//                 style={{
//                   margin: 0,
//                   color: "#4b5563",
//                 }}
//               >
//                 {user?.phone || "Not added"}
//               </p>
//             </div>

//             {/* Joined */}
//             <div
//               style={{
//                 background: "#fff7ed",
//                 padding: 20,
//                 borderRadius: 18,
//                 border: "1px solid #fed7aa",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                   marginBottom: 10,
//                 }}
//               >
//                 <Calendar color="#f97316" size={20} />
//                 <span
//                   style={{
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Joined
//                 </span>
//               </div>

//               <p
//                 style={{
//                   margin: 0,
//                   color: "#4b5563",
//                 }}
//               >
//                 {user?.createdAt
//                   ? new Date(user.createdAt).toLocaleDateString()
//                   : "Recently"}
//               </p>
//             </div>

//             {/* Status */}
//             <div
//               style={{
//                 background: "#fff7ed",
//                 padding: 20,
//                 borderRadius: 18,
//                 border: "1px solid #fed7aa",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                   marginBottom: 10,
//                 }}
//               >
//                 <ShieldCheck color="#f97316" size={20} />
//                 <span
//                   style={{
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Account Status
//                 </span>
//               </div>

//               <p
//                 style={{
//                   margin: 0,
//                   color: "#16a34a",
//                   fontWeight: 700,
//                 }}
//               >
//                 Verified Account
//               </p>
//             </div>
//           </div>

//           {/* Stats */}
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
//               gap: 20,
//               marginBottom: 40,
//             }}
//           >
//             {[
//               {
//                 icon: Package,
//                 title: "My Listings",
//                 value: "12",
//               },
//               {
//                 icon: Heart,
//                 title: "Wishlist",
//                 value: "24",
//               },
//               {
//                 icon: MessageCircle,
//                 title: "Messages",
//                 value: "8",
//               },
//             ].map((item, idx) => (
//               <div
//                 key={idx}
//                 style={{
//                   background: "#fff",
//                   borderRadius: 20,
//                   padding: 24,
//                   border: "1px solid #fed7aa",
//                   boxShadow: "0 4px 14px rgba(249,115,22,0.08)",
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 52,
//                     height: 52,
//                     borderRadius: 14,
//                     background: "#fff7ed",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     marginBottom: 14,
//                   }}
//                 >
//                   <item.icon color="#f97316" size={24} />
//                 </div>

//                 <h3
//                   style={{
//                     margin: 0,
//                     fontSize: 28,
//                     color: "#111827",
//                     fontWeight: 800,
//                   }}
//                 >
//                   {item.value}
//                 </h3>

//                 <p
//                   style={{
//                     marginTop: 6,
//                     color: "#6b7280",
//                     fontWeight: 500,
//                   }}
//                 >
//                   {item.title}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Logout */}
//           <button
//             onClick={logout}
//             style={{
//               width: "100%",
//               background: "#ef4444",
//               color: "#fff",
//               border: "none",
//               padding: "14px 20px",
//               borderRadius: 16,
//               fontWeight: 700,
//               fontSize: 15,
//               cursor: "pointer",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: 10,
//               }}
//             >
//               <LogOut size={18} />
//               Logout
//             </div>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   User,
//   Mail,
//   Phone,
//   Calendar,
//   ShieldCheck,
//   Package,
//   Heart,
//   MessageCircle,
//   LogOut,
//   Pencil,
//   Save,
//   Camera,
// } from "lucide-react";

// const backendBase =
//   process.env.NEXT_PUBLIC_BACKEND_URL ||
//   "http://localhost:5000";

// export default function ProfilePage() {
//   const [user, setUser] = useState(null);
//   const [listings, setListings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     profileImage: "",
//   });

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     // USER DATA
//     fetch(`${backendBase}/api/auth/me`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);

//         setFormData({
//           name: data.name || "",
//           email: data.email || "",
//           phone: data.phone || "",
//           profileImage: data.profileImage || "",
//         });

//         setLoading(false);
//       })
//       .catch(() => setLoading(false));

//     // USER LISTINGS
//     fetch(`${backendBase}/api/listings/my/listings`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         setListings(data || []);
//       });
//   }, []);

//   // INPUT CHANGE
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // SAVE PROFILE
//   const handleSave = async () => {
//     try {
//       setSaving(true);

//       const token = localStorage.getItem("token");

//       const res = await fetch(`${backendBase}/api/auth/update-profile`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       setUser(data.user);

//       alert("Profile Updated Successfully ✅");
//     } catch (err) {
//       console.log(err);
//       alert("Something went wrong");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // LOGOUT
//   const logout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/";
//   };

//   if (loading) {
//     return (
//       <div
//         style={{
//           minHeight: "100vh",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           fontSize: 18,
//           fontWeight: 700,
//           color: "#f97316",
//         }}
//       >
//         Loading Profile...
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#fff7ed",
//         padding: "30px 20px",
//         fontFamily: "sans-serif",
//       }}
//     >
//       <div
//         style={{
//           maxWidth: 1200,
//           margin: "0 auto",
//         }}
//       >
//         {/* PROFILE CARD */}
//         <div
//           style={{
//             background: "#fff",
//             borderRadius: 30,
//             overflow: "hidden",
//             boxShadow: "0 10px 40px rgba(249,115,22,0.12)",
//             border: "1px solid #fed7aa",
//             marginBottom: 30,
//           }}
//         >
//           {/* TOP BANNER */}
//           <div
//             style={{
//               height: 220,
//               background:
//                 "linear-gradient(135deg,#f97316 0%,#fb923c 50%,#fdba74 100%)",
//               position: "relative",
//             }}
//           >
//             {/* PROFILE IMAGE */}
//             <div
//               style={{
//                 position: "absolute",
//                 left: 40,
//                 bottom: -60,
//                 width: 130,
//                 height: 130,
//                 borderRadius: "50%",
//                 overflow: "hidden",
//                 border: "5px solid white",
//                 background: "#fff",
//                 boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
//               }}
//             >
//               {formData.profileImage ? (
//                 <img
//                   src={formData.profileImage}
//                   alt="profile"
//                   style={{
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                   }}
//                 />
//               ) : (
//                 <div
//                   style={{
//                     width: "100%",
//                     height: "100%",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <User size={50} color="#f97316" />
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* CONTENT */}
//           <div
//             style={{
//               padding: "80px 40px 40px",
//             }}
//           >
//             {/* NAME */}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 gap: 20,
//                 marginBottom: 30,
//               }}
//             >
//               <div>
//                 <h1
//                   style={{
//                     margin: 0,
//                     fontSize: 36,
//                     fontWeight: 800,
//                     color: "#111827",
//                   }}
//                 >
//                   {formData.name || "User"}
//                 </h1>

//                 <p
//                   style={{
//                     marginTop: 6,
//                     color: "#6b7280",
//                   }}
//                 >
//                   Welcome back 👋
//                 </p>
//               </div>

//               <button
//                 onClick={handleSave}
//                 disabled={saving}
//                 style={{
//                   background: "#f97316",
//                   color: "#fff",
//                   border: "none",
//                   padding: "14px 22px",
//                   borderRadius: 14,
//                   cursor: "pointer",
//                   fontWeight: 700,
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                 }}
//               >
//                 <Save size={18} />
//                 {saving ? "Saving..." : "Save Profile"}
//               </button>
//             </div>

//             {/* FORM */}
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
//                 gap: 20,
//                 marginBottom: 35,
//               }}
//             >
//               {/* FULL NAME */}
//               <div
//                 style={{
//                   background: "#fff7ed",
//                   padding: 20,
//                   borderRadius: 18,
//                   border: "1px solid #fed7aa",
//                 }}
//               >
//                 <label
//                   style={{
//                     display: "block",
//                     marginBottom: 10,
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Full Name
//                 </label>

//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter name"
//                   style={inputStyle}
//                 />
//               </div>

//               {/* EMAIL */}
//               <div
//                 style={{
//                   background: "#fff7ed",
//                   padding: 20,
//                   borderRadius: 18,
//                   border: "1px solid #fed7aa",
//                 }}
//               >
//                 <label
//                   style={{
//                     display: "block",
//                     marginBottom: 10,
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Email
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter email"
//                   style={inputStyle}
//                 />
//               </div>

//               {/* PHONE */}
//               <div
//                 style={{
//                   background: "#fff7ed",
//                   padding: 20,
//                   borderRadius: 18,
//                   border: "1px solid #fed7aa",
//                 }}
//               >
//                 <label
//                   style={{
//                     display: "block",
//                     marginBottom: 10,
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Mobile Number
//                 </label>

//                 <input
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter mobile number"
//                   style={inputStyle}
//                 />
//               </div>

//               {/* PROFILE IMAGE */}
//               <div
//                 style={{
//                   background: "#fff7ed",
//                   padding: 20,
//                   borderRadius: 18,
//                   border: "1px solid #fed7aa",
//                 }}
//               >
//                 <label
//                   style={{
//                     display: "block",
//                     marginBottom: 10,
//                     fontWeight: 700,
//                     color: "#111827",
//                   }}
//                 >
//                   Profile Image URL
//                 </label>

//                 <input
//                   type="text"
//                   name="profileImage"
//                   value={formData.profileImage}
//                   onChange={handleChange}
//                   placeholder="Paste image url"
//                   style={inputStyle}
//                 />
//               </div>
//             </div>

//             {/* STATS */}
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
//                 gap: 20,
//                 marginBottom: 40,
//               }}
//             >
//               {[
//                 {
//                   icon: Package,
//                   title: "My Listings",
//                   value: listings.length,
//                 },
//                 {
//                   icon: Heart,
//                   title: "Wishlist",
//                   value: "0",
//                 },
//                 {
//                   icon: MessageCircle,
//                   title: "Messages",
//                   value: "0",
//                 },
//               ].map((item, idx) => (
//                 <div
//                   key={idx}
//                   style={{
//                     background: "#fff",
//                     border: "1px solid #fed7aa",
//                     borderRadius: 20,
//                     padding: 24,
//                     boxShadow: "0 4px 14px rgba(249,115,22,0.08)",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 55,
//                       height: 55,
//                       borderRadius: 14,
//                       background: "#fff7ed",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       marginBottom: 15,
//                     }}
//                   >
//                     <item.icon color="#f97316" size={24} />
//                   </div>

//                   <h2
//                     style={{
//                       margin: 0,
//                       fontSize: 32,
//                       color: "#111827",
//                     }}
//                   >
//                     {item.value}
//                   </h2>

//                   <p
//                     style={{
//                       marginTop: 6,
//                       color: "#6b7280",
//                     }}
//                   >
//                     {item.title}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* MY LISTINGS */}
//             <div>
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "space-between",
//                   marginBottom: 20,
//                 }}
//               >
//                 <h2
//                   style={{
//                     margin: 0,
//                     color: "#111827",
//                     fontSize: 28,
//                   }}
//                 >
//                   My Listings
//                 </h2>

//                 <Link
//                   href="/my-listings"
//                   style={{
//                     textDecoration: "none",
//                     color: "#f97316",
//                     fontWeight: 700,
//                   }}
//                 >
//                   View All →
//                 </Link>
//               </div>

//               {listings.length === 0 ? (
//                 <div
//                   style={{
//                     background: "#fff",
//                     border: "1px solid #fed7aa",
//                     borderRadius: 20,
//                     padding: 30,
//                     textAlign: "center",
//                     color: "#6b7280",
//                   }}
//                 >
//                   No Listings Found
//                 </div>
//               ) : (
//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns:
//                       "repeat(auto-fit,minmax(250px,1fr))",
//                     gap: 20,
//                   }}
//                 >
//                   {listings.slice(0, 4).map((item) => (
//                     <div
//                       key={item._id}
//                       style={{
//                         background: "#fff",
//                         border: "1px solid #fed7aa",
//                         borderRadius: 20,
//                         overflow: "hidden",
//                         boxShadow: "0 4px 14px rgba(249,115,22,0.08)",
//                       }}
//                     >
//                       <img
//                         src={
//                           item.images?.[0] ||
//                           "https://via.placeholder.com/300x200"
//                         }
//                         alt={item.title}
//                         style={{
//                           width: "100%",
//                           height: 180,
//                           objectFit: "cover",
//                         }}
//                       />

//                       <div style={{ padding: 18 }}>
//                         <h3
//                           style={{
//                             margin: 0,
//                             color: "#111827",
//                           }}
//                         >
//                           {item.title}
//                         </h3>

//                         <p
//                           style={{
//                             marginTop: 10,
//                             color: "#f97316",
//                             fontWeight: 800,
//                             fontSize: 20,
//                           }}
//                         >
//                           ₹{item.price}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* LOGOUT */}
//             <button
//               onClick={logout}
//               style={{
//                 width: "100%",
//                 marginTop: 40,
//                 background: "#ef4444",
//                 color: "#fff",
//                 border: "none",
//                 padding: "16px",
//                 borderRadius: 16,
//                 cursor: "pointer",
//                 fontWeight: 700,
//                 fontSize: 16,
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   gap: 10,
//                 }}
//               >
//                 <LogOut size={18} />
//                 Logout
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// const inputStyle = {
//   width: "100%",
//   padding: "14px",
//   borderRadius: 12,
//   border: "1px solid #fed7aa",
//   outline: "none",
//   fontSize: 15,
//   background: "#fff",
//   color: "#111827",
// };

"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  User, Mail, Phone, Calendar, GraduationCap, Building2,
  Package, Heart, Bookmark, LogOut, Pencil, Save, X,
  Trash2, ShieldCheck, BookOpen, MapPin, ChevronRight,
} from "lucide-react";

const B = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

// ── Reusable listing card ─────────────────────
function ListingCard({ item, onDelete, onRemove, removeLabel }) {
  const [deleting, setDeleting] = useState(false);

  const handleAction = async () => {
    if (!confirm("Sure ho?")) return;
    setDeleting(true);
    await (onDelete || onRemove)(item._id);
    setDeleting(false);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-md transition-shadow group">
      <div className="relative">
        <img
          src={item.images?.[0] || "/placeholder.png"}
          alt={item.title}
          className="w-full h-44 object-cover"
        />
        <span className="absolute top-2 left-2 bg-orange-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full uppercase">
          {item.type || "sell"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-[15px] truncate">{item.title}</h3>
        <p className="text-orange-500 font-bold text-lg mt-1">₹{Number(item.price).toLocaleString("en-IN")}</p>
        <p className="text-gray-400 text-xs mt-1 truncate">{item.location || "No location"}</p>
        <button
          onClick={handleAction}
          disabled={deleting}
          className="mt-3 w-full flex items-center justify-center gap-2 text-sm font-semibold py-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition disabled:opacity-50"
        >
          <Trash2 size={14} />
          {deleting ? "Removing..." : (removeLabel || "Delete")}
        </button>
      </div>
    </div>
  );
}

// ── Empty state ───────────────────────────────
function Empty({ icon: Icon, text }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-300">
      <Icon size={52} strokeWidth={1.2} />
      <p className="mt-4 text-gray-400 font-medium">{text}</p>
    </div>
  );
}

// ── Main Page ─────────────────────────────────
export default function ProfilePage() {
  const { user: authUser, logout } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState("info"); // info | listings | liked | saved
  const [listings, setListings] = useState([]);
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({
    name: "", phone: "", bio: "", profileImage: "",
    college: "", branch: "", year: "", department: "",
  });

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // ── Fetch profile ─────────────────────────
  const fetchProfile = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${B}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setProfile(data);
      setForm({
        name: data.name || "",
        phone: data.phone || "",
        bio: data.bio || "",
        profileImage: data.profileImage || "",
        college: data.college || "",
        branch: data.branch || "",
        year: data.year || "",
        department: data.department || "",
      });
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [token]);

  // ── Fetch listings ────────────────────────
  const fetchListings = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${B}/api/listings/my/listings`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setListings(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); }
  }, [token]);

  // ── Fetch liked ───────────────────────────
  const fetchLiked = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${B}/api/auth/liked`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setLiked(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); }
  }, [token]);

  // ── Fetch saved ───────────────────────────
  const fetchSaved = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${B}/api/auth/saved`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setSaved(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); }
  }, [token]);

  useEffect(() => {
    fetchProfile();
    fetchListings();
    fetchLiked();
    fetchSaved();
  }, [fetchProfile, fetchListings, fetchLiked, fetchSaved]);

  // ── Save profile ──────────────────────────
  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${B}/api/auth/update-profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setProfile(data.user);
      setEditMode(false);
    } catch (e) { alert("Update failed"); }
    finally { setSaving(false); }
  };

  // ── Delete listing ────────────────────────
  const deleteListing = async (id) => {
    await fetch(`${B}/api/listings/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setListings((prev) => prev.filter((l) => l._id !== id));
  };

  // ── Unlike ────────────────────────────────
  const unlikeItem = async (id) => {
    await fetch(`${B}/api/auth/unlike/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setLiked((prev) => prev.filter((l) => l._id !== id));
  };

  // ── Unsave ────────────────────────────────
  const unsaveItem = async (id) => {
    await fetch(`${B}/api/auth/unsave/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setSaved((prev) => prev.filter((l) => l._id !== id));
  };

  if (!authUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <User size={48} className="text-orange-200 mx-auto mb-4" />
          <p className="text-gray-500 mb-4 font-medium">Please login first</p>
          <button onClick={() => router.push("/login")} className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition">
            Login
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
          <p className="text-orange-500 font-semibold">Loading Profile...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: "info", label: "Info", icon: User },
    { key: "listings", label: `Listings (${listings.length})`, icon: Package },
    { key: "liked", label: `Liked (${liked.length})`, icon: Heart },
    { key: "saved", label: `Saved (${saved.length})`, icon: Bookmark },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* ── HERO BANNER ── */}
      <div className="relative h-52 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300">
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-20">
        {/* ── PROFILE HEADER CARD ── */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 -mt-16 relative z-10 p-6 mb-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            {/* Avatar */}
            <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-white shadow-lg flex-shrink-0 bg-orange-100 flex items-center justify-center">
              {profile?.profileImage ? (
                <img src={profile.profileImage} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-black text-orange-500">
                  {profile?.name?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            {/* Name + badges */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl font-black text-gray-900">{profile?.name}</h1>
                {profile?.isVerified && (
                  <span className="flex items-center gap-1 bg-green-50 text-green-600 text-xs font-bold px-2 py-0.5 rounded-full border border-green-200">
                    <ShieldCheck size={11} /> Verified
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-sm">{profile?.email}</p>
              {profile?.bio && <p className="text-gray-600 text-sm mt-1">{profile.bio}</p>}
              <div className="flex flex-wrap gap-3 mt-2">
                {profile?.college && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <GraduationCap size={13} className="text-orange-400" />{profile.college}
                  </span>
                )}
                {profile?.department && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Building2 size={13} className="text-orange-400" />{profile.department}
                  </span>
                )}
                {profile?.year && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <BookOpen size={13} className="text-orange-400" />Year {profile.year}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => setEditMode(!editMode)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-orange-200 text-orange-500 font-semibold text-sm hover:bg-orange-50 transition"
              >
                <Pencil size={15} />
                {editMode ? "Cancel" : "Edit"}
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-500 font-semibold text-sm hover:bg-red-100 transition"
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          </div>

          {/* ── EDIT FORM ── */}
          {editMode && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", name: "name", type: "text" },
                  { label: "Phone", name: "phone", type: "text" },
                  { label: "College", name: "college", type: "text" },
                  { label: "Department", name: "department", type: "text" },
                  { label: "Branch", name: "branch", type: "text" },
                  { label: "Year", name: "year", type: "text" },
                  { label: "Profile Image URL", name: "profileImage", type: "text" },
                ].map(({ label, name, type }) => (
                  <div key={name}>
                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">{label}</label>
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100 transition bg-gray-50"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Bio</label>
                  <textarea
                    name="bio"
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    rows={3}
                    placeholder="Apne baare mein kuch likho..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100 transition bg-gray-50 resize-none"
                  />
                </div>
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="mt-4 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl transition disabled:opacity-60"
              >
                <Save size={16} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        {/* ── STATS ROW ── */}
        <div className="grid grid-cols-3 gap-4 mb-5">
          {[
            { icon: Package, label: "Listings", val: listings.length, color: "text-blue-500", bg: "bg-blue-50" },
            { icon: Heart, label: "Liked", val: liked.length, color: "text-pink-500", bg: "bg-pink-50" },
            { icon: Bookmark, label: "Saved", val: saved.length, color: "text-purple-500", bg: "bg-purple-50" },
          ].map(({ icon: Icon, label, val, color, bg }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon size={20} className={color} />
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">{val}</p>
                <p className="text-xs text-gray-400 font-medium">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── TABS ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                  tab === key
                    ? "border-orange-500 text-orange-500 bg-orange-50"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-5">
            {/* ── INFO TAB ── */}
            {tab === "info" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Mail, label: "Email", val: profile?.email },
                  { icon: Phone, label: "Phone", val: profile?.phone || "Not added" },
                  { icon: GraduationCap, label: "College", val: profile?.college || "Not added" },
                  { icon: Building2, label: "Department", val: profile?.department || "Not added" },
                  { icon: BookOpen, label: "Branch", val: profile?.branch || "Not added" },
                  { icon: Calendar, label: "Year", val: profile?.year || "Not added" },
                  {
                    icon: Calendar, label: "Joined",
                    val: profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }) : "—"
                  },
                  { icon: ShieldCheck, label: "Status", val: profile?.isVerified ? "Verified ✓" : "Not Verified", green: profile?.isVerified },
                ].map(({ icon: Icon, label, val, green }) => (
                  <div key={label} className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <Icon size={18} className="text-orange-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{label}</p>
                      <p className={`text-sm font-semibold mt-0.5 ${green ? "text-green-600" : "text-gray-800"}`}>{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── LISTINGS TAB ── */}
            {tab === "listings" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {listings.length === 0
                  ? <Empty icon={Package} text="Koi listing nahi hai" />
                  : listings.map((item) => (
                      <ListingCard key={item._id} item={item} onDelete={deleteListing} removeLabel="Delete Listing" />
                    ))}
              </div>
            )}

            {/* ── LIKED TAB ── */}
            {tab === "liked" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {liked.length === 0
                  ? <Empty icon={Heart} text="Koi liked listing nahi hai" />
                  : liked.map((item) => (
                      <ListingCard key={item._id} item={item} onRemove={unlikeItem} removeLabel="Unlike" />
                    ))}
              </div>
            )}

            {/* ── SAVED TAB ── */}
            {tab === "saved" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {saved.length === 0
                  ? <Empty icon={Bookmark} text="Koi saved listing nahi hai" />
                  : saved.map((item) => (
                      <ListingCard key={item._id} item={item} onRemove={unsaveItem} removeLabel="Unsave" />
                    ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

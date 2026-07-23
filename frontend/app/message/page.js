// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import { useSearchParams, useRouter } from "next/navigation";
// import { useAuth } from "@/context/AuthContext";
// import {
//   Search,
//   Send,
//   Paperclip,
//   MoreVertical,
//   Phone,
//   Video,
//   ArrowLeft,
//   MessageCircle,
//   Menu,
// } from "lucide-react";
// import io from "socket.io-client";

// const backendBase =
//   process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

// export default function MessagePage() {
//   const { user } = useAuth();
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const [socket, setSocket] = useState(null);
//   const [threads, setThreads] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [sending, setSending] = useState(false);
//   const messagesEndRef = useRef(null);

//   const urlSellerId = searchParams.get("sellerId");
//   const urlListingId = searchParams.get("listingId");
//   const urlSellerName = searchParams.get("sellerName");

//   const [activeThread, setActiveThread] = useState(
//     urlSellerId && urlListingId
//       ? {
//           otherUser: {
//             _id: urlSellerId,
//             name: decodeURIComponent(urlSellerName || "Seller"),
//           },
//           listingId: urlListingId,
//           listingTitle: "",
//           listingImage: "",
//           listingPrice: "",
//         }
//       : null,
//   );

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("token") : null;
//   const myId = user?.id || user?._id;

//   // Socket connect
//   useEffect(() => {
//     if (!token) return;
//     const s = io(backendBase, { auth: { token } });
//     setSocket(s);
//     return () => s.disconnect();
//   }, [token]);

//   // Fetch threads
//   useEffect(() => {
//     if (!token) {
//       console.log("No token found");
//       return;
//     }

//     fetch(`${backendBase}/api/messages`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((r) => r.json())
//       .then((data) => {
//         setThreads(Array.isArray(data) ? data : []);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, [token]);

//   // Fetch conversation
//   useEffect(() => {
//     if (!activeThread || !token) return;
//     const roomId = getRoomId(
//       myId,
//       activeThread.otherUser._id,
//       activeThread.listingId,
//     );
//     socket?.emit("join_room", roomId);

//     fetch(
//       `${backendBase}/api/messages/conversation?listingId=${activeThread.listingId}&otherUserId=${activeThread.otherUser._id}`,
//       { headers: { Authorization: `Bearer ${token}` } },
//     )
//       .then((r) => r.json())
//       .then((data) => setMessages(Array.isArray(data) ? data : []));
//   }, [activeThread, token, socket]);

//   // Real-time receive
//   useEffect(() => {
//     if (!socket) return;

//     const handleReceive = (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     };

//     socket.on("receive_message", handleReceive);

//     return () => {
//       socket.off("receive_message", handleReceive);
//     };
//   }, [socket]);

//   // Auto scroll
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const getRoomId = (a, b, listingId) =>
//     [String(a), String(b)].sort().join("_") + "_" + listingId;

//   const sendMessage = async () => {
//     if (!text.trim() || !activeThread || sending) return;
//     setSending(true);
//     try {
//       const res = await fetch(`${backendBase}/api/messages`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           senderId: myId,
//           listingId: activeThread.listingId,
//           receiverId: activeThread.otherUser._id,
//           text: text.trim(),
//         }),
//       });

//       if (!res.ok) {
//         const err = await res.json();
//         console.error("Send error:", err.message);
//         return;
//       }

//       const newMsg = await res.json();
//       const roomId = getRoomId(
//         myId,
//         activeThread.otherUser._id,
//         activeThread.listingId,
//       );
//       socket?.emit("send_message", { ...newMsg, roomId });
//       setText("");

//       setThreads((prev) => {
//         const exists = prev.find(
//           (t) =>
//             t.listingId?.toString() === activeThread.listingId &&
//             t.otherUser?._id?.toString() ===
//               activeThread.otherUser._id?.toString(),
//         );
//         if (exists) {
//           return prev.map((t) =>
//             t.listingId?.toString() === activeThread.listingId &&
//             t.otherUser?._id?.toString() === activeThread.otherUser._id
//               ? { ...t, lastMessage: text.trim(), lastTime: new Date() }
//               : t,
//           );
//         }
//         return [
//           {
//             listingId: activeThread.listingId,
//             listingTitle: activeThread.listingTitle,
//             listingImage: activeThread.listingImage,
//             listingPrice: activeThread.listingPrice,
//             otherUser: activeThread.otherUser,
//             lastMessage: text.trim(),
//             lastTime: new Date(),
//           },
//           ...prev,
//         ];
//       });
//     } catch (err) {
//       console.error("Send failed:", err);
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       sendMessage();
//     }
//   };

//   const formatTime = (date) => {
//     if (!date) return "";
//     return new Date(date).toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <MessageCircle size={48} className="text-gray-300 mx-auto mb-4" />
//           <p className="text-gray-500 mb-4">Please login to view messages</p>
//           <button
//             onClick={() => router.push("/login")}
//             className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold"
//           >
//             Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="flex bg-[#F0F2F5] overflow-hidden font-sans"
//       style={{ height: "calc(100vh - 64px)" }}
//     >
//       {/* LEFT SIDEBAR */}
//       <div
//         className={`${activeThread ? "hidden md:flex" : "flex"} w-full md:w-[35%] border-r border-gray-200 flex-col bg-white`}
//       >
//         <div className="p-4 flex items-center gap-3 border-b border-gray-100">
//           <Menu className="text-gray-400" size={22} />
//           <h2 className="text-lg font-bold text-gray-800 flex-1">Messages</h2>
//         </div>
//         <div className="px-4 py-3">
//           <div className="flex items-center bg-[#F0F2F5] rounded-full px-4 py-2 gap-2">
//             <Search size={16} className="text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search"
//               className="bg-transparent outline-none text-sm flex-1 text-gray-700 placeholder-gray-500"
//             />
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto">
//           {loading ? (
//             <p className="text-center text-gray-400 py-10 text-sm animate-pulse">
//               Loading...
//             </p>
//           ) : threads.length === 0 ? (
//             <div className="text-center py-16 px-6">
//               <MessageCircle size={40} className="text-gray-200 mx-auto mb-3" />
//               <p className="text-gray-400 text-sm font-medium">
//                 No conversations yet
//               </p>
//               <p className="text-gray-300 text-xs mt-1">
//                 Go to marketplace and chat with a seller!
//               </p>
//               <button
//                 onClick={() => router.push("/marketplace")}
//                 className="mt-4 bg-orange-500 text-white text-xs px-4 py-2 rounded-full font-semibold"
//               >
//                 Browse Marketplace
//               </button>
//             </div>
//           ) : (
//             threads.map((thread, idx) => {
//               const isActive =
//                 activeThread?.listingId === thread.listingId?.toString() &&
//                 activeThread?.otherUser?._id ===
//                   thread.otherUser?._id?.toString();
//               return (
//                 <div
//                   key={idx}
//                   onClick={() =>
//                     setActiveThread({
//                       otherUser: {
//                         _id: thread.otherUser._id.toString(),
//                         name: thread.otherUser.name,
//                       },
//                       listingId: thread.listingId?.toString(),
//                       listingTitle: thread.listingTitle,
//                       listingImage: thread.listingImage,
//                       listingPrice: thread.listingPrice,
//                     })
//                   }
//                   className={`flex items-center p-4 gap-3 cursor-pointer transition-colors hover:bg-[#F5F5F5] ${isActive ? "bg-[#EBF5FF] border-r-2 border-blue-500" : ""}`}
//                 >
//                   <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-sm">
//                     {thread.otherUser?.name?.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <div className="flex justify-between items-center mb-0.5">
//                       <h3 className="font-semibold text-gray-800 text-[15px] truncate">
//                         {thread.otherUser?.name}
//                       </h3>
//                       <span className="text-[11px] text-gray-400">
//                         {formatTime(thread.lastTime)}
//                       </span>
//                     </div>
//                     <p className="text-[12px] text-orange-500 font-medium truncate">
//                       {thread.listingTitle}
//                     </p>
//                     <p className="text-[13px] text-gray-500 truncate">
//                       {thread.lastMessage}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>

//       {/* RIGHT CHAT AREA */}
//       <div
//         className={`${activeThread ? "flex" : "hidden md:flex"} flex-1 flex-col bg-[#E7EBF0]`}
//       >
//         {activeThread ? (
//           <>
//             {/* Header */}
//             <div className="p-3 px-5 bg-white flex items-center gap-3 border-b border-gray-200 shadow-sm">
//               <button
//                 onClick={() => setActiveThread(null)}
//                 className="md:hidden text-gray-500"
//               >
//                 <ArrowLeft size={20} />
//               </button>
//               <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold flex-shrink-0">
//                 {activeThread.otherUser?.name?.charAt(0).toUpperCase()}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <h2 className="font-bold text-gray-800 text-[16px] leading-tight">
//                   {activeThread.otherUser?.name}
//                 </h2>
//                 {activeThread.listingTitle && (
//                   <p className="text-[12px] text-orange-500 truncate">
//                     Re: {activeThread.listingTitle}
//                     {activeThread.listingPrice &&
//                       ` — ₹${Number(activeThread.listingPrice).toLocaleString("en-IN")}`}
//                   </p>
//                 )}
//               </div>
//               <div className="flex gap-5 text-gray-400">
//                 <Video
//                   size={19}
//                   className="hover:text-blue-500 cursor-pointer transition-colors"
//                 />
//                 <Phone
//                   size={19}
//                   className="hover:text-blue-500 cursor-pointer transition-colors"
//                 />
//                 <Search
//                   size={19}
//                   className="hover:text-blue-500 cursor-pointer transition-colors"
//                 />
//                 <MoreVertical
//                   size={19}
//                   className="hover:text-blue-500 cursor-pointer transition-colors"
//                 />
//               </div>
//             </div>

//             {/* Messages */}
//             <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
//               {messages.length === 0 && (
//                 <div className="text-center py-16">
//                   <p className="text-gray-400 text-sm">
//                     No messages yet. Say hello! 👋
//                   </p>
//                 </div>
//               )}
//               {messages.map((msg, idx) => {
//                 const isMe =
//                   msg.sender?._id?.toString() === myId?.toString() ||
//                   msg.sender?.toString() === myId?.toString();
//                 return (
//                   <div
//                     key={idx}
//                     className={`flex ${isMe ? "justify-end" : "justify-start"}`}
//                   >
//                     <div
//                       className={`max-w-[70%] px-4 py-2.5 rounded-2xl shadow-sm text-[14px] ${
//                         isMe
//                           ? "bg-[#EFFDDE] text-gray-800 rounded-tr-none border border-[#D9E6C7]"
//                           : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
//                       }`}
//                     >
//                       <p className="leading-relaxed">{msg.text}</p>
//                       <p
//                         className={`text-[10px] mt-1 ${isMe ? "text-right text-gray-500" : "text-gray-400"}`}
//                       >
//                         {formatTime(msg.createdAt)}
//                         {isMe && (
//                           <span className="ml-1 text-blue-500 font-bold">
//                             ✓✓
//                           </span>
//                         )}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//               <div ref={messagesEndRef} />
//             </div>

//             {/* Input */}
//             <div className="p-4 flex items-center justify-center">
//               <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg flex items-center p-2 border border-gray-200">
//                 <input
//                   type="text"
//                   value={text}
//                   onChange={(e) => setText(e.target.value)}
//                   onKeyDown={handleKeyDown}
//                   placeholder="Message..."
//                   className="flex-1 px-4 py-2 bg-transparent outline-none text-[15px] text-gray-800 placeholder-gray-400"
//                 />
//                 <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
//                   <Paperclip size={22} />
//                 </button>
//                 <button
//                   onClick={sendMessage}
//                   disabled={!text.trim() || sending}
//                   className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-white p-2.5 rounded-xl ml-1 transition-all active:scale-95 shadow-md"
//                 >
//                   <Send size={18} className="ml-0.5" />
//                 </button>
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="flex-1 flex items-center justify-center flex-col gap-4">
//             <MessageCircle size={64} className="text-gray-200" />
//             <p className="text-gray-400 font-medium text-lg">
//               Select a conversation
//             </p>
//             <p className="text-gray-300 text-sm">
//               or go to marketplace to start chatting
//             </p>
//             <button
//               onClick={() => router.push("/marketplace")}
//               className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold text-sm hover:bg-orange-600 transition"
//             >
//               Browse Marketplace
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Search, Send, Paperclip, MoreVertical,
  Phone, Video, ArrowLeft, MessageCircle, Menu,
} from "lucide-react";
import io from "socket.io-client";

const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

function MessagePageContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [socket, setSocket] = useState(null);
  const [threads, setThreads] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const urlSellerId = searchParams.get("sellerId");
  const urlListingId = searchParams.get("listingId");
  const urlSellerName = searchParams.get("sellerName");

  const [activeThread, setActiveThread] = useState(
    urlSellerId && urlListingId
      ? {
          otherUser: {
            _id: urlSellerId,
            name: decodeURIComponent(urlSellerName || "Seller"),
          },
          listingId: urlListingId,
          listingTitle: "",
          listingImage: "",
          listingPrice: "",
        }
      : null
  );

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const myId = user?.id || user?._id;

  // ✅ Socket connect with JWT auth
  useEffect(() => {
    if (!token) return;
    const s = io(backendBase, {
      auth: { token }, // server pe verify hoga
    });

    s.on("connect", () => console.log("🔌 Socket connected:", s.id));
    s.on("connect_error", (err) => console.error("Socket error:", err.message));

    setSocket(s);
    return () => s.disconnect();
  }, [token]);

  // ✅ Fetch threads
  useEffect(() => {
    if (!token) return;
    fetch(`${backendBase}/api/messages`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setThreads(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token]);

  // ✅ Room join + conversation fetch jab bhi activeThread change ho
  useEffect(() => {
    if (!activeThread || !token) return;

    const roomId = getRoomId(myId, activeThread.otherUser._id, activeThread.listingId);

    // Pehle purane room se nikal kar naye mein join karo
    socket?.emit("join_room", roomId);

    fetch(
      `${backendBase}/api/messages/conversation?listingId=${activeThread.listingId}&otherUserId=${activeThread.otherUser._id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
      .then((r) => r.json())
      .then((data) => setMessages(Array.isArray(data) ? data : []));
  }, [activeThread, token, socket]);

  // ✅ Real-time receive — socket listener
  useEffect(() => {
    if (!socket) return;

    const handleReceive = (msg) => {
      setMessages((prev) => {
        // Duplicate check — agar already hai to mat add karo
        if (prev.some((m) => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
    };

    socket.on("receive_message", handleReceive);
    return () => socket.off("receive_message", handleReceive);
  }, [socket]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getRoomId = (a, b, listingId) =>
    [String(a), String(b)].sort().join("_") + "_" + listingId;

  const sendMessage = async () => {
    if (!text.trim() || !activeThread || sending) return;
    setSending(true);
    try {
      const res = await fetch(`${backendBase}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          // ✅ senderId body mein nahi — backend token se leta hai
          listingId: activeThread.listingId,
          receiverId: activeThread.otherUser._id,
          text: text.trim(),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.error("Send error:", err.message);
        return;
      }

      const newMsg = await res.json();

      // ✅ Apne messages mein turant add karo (optimistic update)
      setMessages((prev) => [...prev, newMsg]);

      // ✅ Dusre user ko socket se bhejo
      const roomId = getRoomId(myId, activeThread.otherUser._id, activeThread.listingId);
      socket?.emit("send_message", { ...newMsg, roomId });

      setText("");

      // Thread list update
      setThreads((prev) => {
        const exists = prev.find(
          (t) =>
            t.listingId?.toString() === activeThread.listingId &&
            t.otherUser?._id?.toString() === activeThread.otherUser._id?.toString()
        );
        if (exists) {
          return prev.map((t) =>
            t.listingId?.toString() === activeThread.listingId &&
            t.otherUser?._id?.toString() === activeThread.otherUser._id?.toString()
              ? { ...t, lastMessage: text.trim(), lastTime: new Date() }
              : t
          );
        }
        return [
          {
            listingId: activeThread.listingId,
            listingTitle: activeThread.listingTitle,
            listingImage: activeThread.listingImage,
            listingPrice: activeThread.listingPrice,
            otherUser: activeThread.otherUser,
            lastMessage: text.trim(),
            lastTime: new Date(),
          },
          ...prev,
        ];
      });
    } catch (err) {
      console.error("Send failed:", err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <MessageCircle size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">Please login to view messages</p>
          <button
            onClick={() => router.push("/login")}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-[#F0F2F5] overflow-hidden font-sans" style={{ height: "calc(100vh - 64px)" }}>
      {/* LEFT SIDEBAR */}
      <div className={`${activeThread ? "hidden md:flex" : "flex"} w-full md:w-[35%] border-r border-gray-200 flex-col bg-white`}>
        <div className="p-4 flex items-center gap-3 border-b border-gray-100">
          <Menu className="text-gray-400" size={22} />
          <h2 className="text-lg font-bold text-gray-800 flex-1">Messages</h2>
        </div>
        <div className="px-4 py-3">
          <div className="flex items-center bg-[#F0F2F5] rounded-full px-4 py-2 gap-2">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none text-sm flex-1 text-gray-700 placeholder-gray-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <p className="text-center text-gray-400 py-10 text-sm animate-pulse">Loading...</p>
          ) : threads.length === 0 ? (
            <div className="text-center py-16 px-6">
              <MessageCircle size={40} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm font-medium">No conversations yet</p>
              <p className="text-gray-300 text-xs mt-1">Go to marketplace and chat with a seller!</p>
              <button
                onClick={() => router.push("/marketplace")}
                className="mt-4 bg-orange-500 text-white text-xs px-4 py-2 rounded-full font-semibold"
              >
                Browse Marketplace
              </button>
            </div>
          ) : (
            threads.map((thread, idx) => {
              const isActive =
                activeThread?.listingId === thread.listingId?.toString() &&
                activeThread?.otherUser?._id === thread.otherUser?._id?.toString();
              return (
                <div
                  key={idx}
                  onClick={() =>
                    setActiveThread({
                      otherUser: { _id: thread.otherUser._id.toString(), name: thread.otherUser.name },
                      listingId: thread.listingId?.toString(),
                      listingTitle: thread.listingTitle,
                      listingImage: thread.listingImage,
                      listingPrice: thread.listingPrice,
                    })
                  }
                  className={`flex items-center p-4 gap-3 cursor-pointer transition-colors hover:bg-[#F5F5F5] ${isActive ? "bg-[#EBF5FF] border-r-2 border-blue-500" : ""}`}
                >
                  <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-sm">
                    {thread.otherUser?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center mb-0.5">
                      <h3 className="font-semibold text-gray-800 text-[15px] truncate">{thread.otherUser?.name}</h3>
                      <span className="text-[11px] text-gray-400">{formatTime(thread.lastTime)}</span>
                    </div>
                    <p className="text-[12px] text-orange-500 font-medium truncate">{thread.listingTitle}</p>
                    <p className="text-[13px] text-gray-500 truncate">{thread.lastMessage}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT CHAT AREA */}
      <div className={`${activeThread ? "flex" : "hidden md:flex"} flex-1 flex-col bg-[#E7EBF0]`}>
        {activeThread ? (
          <>
            {/* Header */}
            <div className="p-3 px-5 bg-white flex items-center gap-3 border-b border-gray-200 shadow-sm">
              <button onClick={() => setActiveThread(null)} className="md:hidden text-gray-500">
                <ArrowLeft size={20} />
              </button>
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                {activeThread.otherUser?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-gray-800 text-[16px] leading-tight">
                  {activeThread.otherUser?.name}
                </h2>
                {activeThread.listingTitle && (
                  <p className="text-[12px] text-orange-500 truncate">
                    Re: {activeThread.listingTitle}
                    {activeThread.listingPrice && ` — ₹${Number(activeThread.listingPrice).toLocaleString("en-IN")}`}
                  </p>
                )}
              </div>
              <div className="flex gap-5 text-gray-400">
                <Video size={19} className="hover:text-blue-500 cursor-pointer transition-colors" />
                <Phone size={19} className="hover:text-blue-500 cursor-pointer transition-colors" />
                <Search size={19} className="hover:text-blue-500 cursor-pointer transition-colors" />
                <MoreVertical size={19} className="hover:text-blue-500 cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
              {messages.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-400 text-sm">No messages yet. Say hello! 👋</p>
                </div>
              )}
              {messages.map((msg, idx) => {
                const isMe =
                  msg.sender?._id?.toString() === myId?.toString() ||
                  msg.sender?.toString() === myId?.toString();
                return (
                  <div key={idx} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl shadow-sm text-[14px] ${
                      isMe
                        ? "bg-[#EFFDDE] text-gray-800 rounded-tr-none border border-[#D9E6C7]"
                        : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
                    }`}>
                      <p className="leading-relaxed">{msg.text}</p>
                      <p className={`text-[10px] mt-1 ${isMe ? "text-right text-gray-500" : "text-gray-400"}`}>
                        {formatTime(msg.createdAt)}
                        {isMe && <span className="ml-1 text-blue-500 font-bold">✓✓</span>}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 flex items-center justify-center">
              <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg flex items-center p-2 border border-gray-200">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Message..."
                  className="flex-1 px-4 py-2 bg-transparent outline-none text-[15px] text-gray-800 placeholder-gray-400"
                />
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                  <Paperclip size={22} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!text.trim() || sending}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:cursor-not-allowed text-white p-2.5 rounded-xl ml-1 transition-all active:scale-95 shadow-md"
                >
                  <Send size={18} className="ml-0.5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center flex-col gap-4">
            <MessageCircle size={64} className="text-gray-200" />
            <p className="text-gray-400 font-medium text-lg">Select a conversation</p>
            <p className="text-gray-300 text-sm">or go to marketplace to start chatting</p>
            <button
              onClick={() => router.push("/marketplace")}
              className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold text-sm hover:bg-orange-600 transition"
            >
              Browse Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export default function MessagePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50"><p className="text-gray-400">Loading...</p></div>}>
      <MessagePageContent />
    </Suspense>
  );
}
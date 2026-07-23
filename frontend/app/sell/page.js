"use client";

import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/* ─────────────────────────────────────────────────────────────
   Constants — replace with your real data or import from lib
───────────────────────────────────────────────────────────── */
const CATEGORIES = [
  {
    id: "academic",
    icon: "📚",
    label: "Academic",
    subcategories: ["Textbooks", "Notes", "Lab Equipment", "Stationery"],
  },
  {
    id: "electronics",
    icon: "💻",
    label: "Electronics",
    subcategories: ["Laptops", "Phones", "Accessories", "Cameras"],
  },
  {
    id: "room",
    icon: "🛋️",
    label: "Room Essentials",
    subcategories: ["Furniture", "Bedding", "Appliances", "Decor"],
  },
  {
    id: "transport",
    icon: "🚲",
    label: "Transport",
    subcategories: ["Cycles", "Helmets", "Parts", "Scooters"],
  },
  {
    id: "clothing",
    icon: "👕",
    label: "Clothing",
    subcategories: ["Formal", "Casual", "Sports", "Accessories"],
  },
];

const CONDITIONS = [
  { id: "new", label: "🌟 Brand New" },
  { id: "like_new", label: "✨ Like New" },
  { id: "good", label: "👍 Good" },
  { id: "fair", label: "🙂 Fair" },
  { id: "poor", label: "⚠️ Poor" },
];

const CAMPUS_LOCATIONS = [
  "Main Campus",
  "Boys Hostel",
  "Girls Hostel",
  "Library Block",
  "Engineering Block",
  "MBA Block",
  "Sports Complex",
  "Canteen Area",
];

const LISTING_TYPES = [
  { id: "sell", label: "🛒 Sell", desc: "Sell your item" },
  { id: "exchange", label: "🔄 Exchange", desc: "Swap with another item" },
  { id: "rent", label: "📅 Rent", desc: "Rent it out" },
  { id: "bundle", label: "📦 Bundle", desc: "Bundle deal" },
  { id: "notes", label: "📝 Notes/PYQ", desc: "Share study material" },
];

const RENTAL_PERIODS = ["Day", "Week", "Month", "Semester"];

const MAX_IMAGES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

/* ─────────────────────────────────────────────────────────────
   Validation
───────────────────────────────────────────────────────────── */
function validateListing(data, listingType, imageFiles, existingImages) {
  const errors = {};

  if (!data.title?.trim()) errors.title = "Title is required";
  else if (data.title.trim().length < 5)
    errors.title = "Title must be at least 5 characters";

  if (!data.description?.trim()) errors.description = "Description is required";
  else if (data.description.trim().length < 20)
    errors.description = "Description must be at least 20 characters";

  if (!data.category) errors.category = "Category is required";
  if (!data.condition) errors.condition = "Condition is required";
  if (!data.location) errors.location = "Location is required";

  if (listingType !== "exchange") {
    if (!data.price && data.price !== 0) errors.price = "Price is required";
    else if (Number(data.price) < 0) errors.price = "Price must be 0 or more";
  }

  if (listingType === "exchange" && !data.exchangeFor?.trim())
    errors.exchangeFor = "Please specify what you want in return";

  const totalImages = imageFiles.length + existingImages.length;
  if (totalImages === 0) errors.images = "Please add at least one image";

  return { isValid: Object.keys(errors).length === 0, errors };
}

/* ─────────────────────────────────────────────────────────────
   ImagePreview component
───────────────────────────────────────────────────────────── */
function ImagePreview({ src, label, onRemove }) {
  return (
    <div className="group relative h-24 w-24 shrink-0 overflow-visible">
      <img
        src={src}
        alt={label || "preview"}
        className="h-24 w-24 rounded-xl object-cover ring-2 ring-white shadow-md"
      />
      {label && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 truncate rounded-b-xl bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
          {label}
        </div>
      )}
      <button
        type="button"
        onClick={onRemove}
        className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white shadow-lg opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-600"
        aria-label="Remove image"
      >
        ×
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   FormField helper
───────────────────────────────────────────────────────────── */
function FormField({ label, error, children, hint }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      {children}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      {error && <p className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}

const inputCls = (err) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-orange-400/40 ${
    err
      ? "border-red-400 bg-red-50 focus:border-red-400"
      : "border-gray-200 bg-gray-50 focus:border-orange-400 focus:bg-white"
  }`;

/* ─────────────────────────────────────────────────────────────
   Section wrapper
───────────────────────────────────────────────────────────── */
function Section({ step, title, children }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-5 flex items-center gap-3 text-base font-bold text-gray-900">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-xs font-black text-white">
          {step}
        </span>
        {title}
      </h3>
      <div className="flex flex-col gap-5">{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main Page
───────────────────────────────────────────────────────────── */
function SellPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("editId") || null;

  /* ── form state ── */
  const [fields, setFields] = useState({
    title: "",
    description: "",
    category: "",
    subcategory: "",
    condition: "",
    location: "",
    price: "",
    originalPrice: "",
    exchangeFor: "",
    rentalPeriod: "Week",
  });
  const [listingType, setListingType] = useState("sell");
  const [errors, setErrors] = useState({});

  /* ── image state ── */
  const [imageFiles, setImageFiles] = useState([]); // File[]
  const [imagePreviews, setImagePreviews] = useState([]); // object-URL[]
  const [existingImages, setExistingImages] = useState([]); // URL strings (edit mode)

  /* ── ui state ── */
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [toast, setToast] = useState(null);

  const fileInputRef = useRef(null);

  /* ── derived ── */
  const subcategories =
    CATEGORIES.find((c) => c.id === fields.category)?.subcategories || [];
  const totalImages = imageFiles.length + existingImages.length;

  /* ── load edit data ── */
  useEffect(() => {
    if (!editId) return;
    // Simulate fetch — replace with your real API call
    async function loadListing() {
      try {
        // const res = await fetch(`/api/listings/${editId}`);
        // const listing = await res.json();
        // Mocked for demo:
        const listing = {
          title: "Sample Listing",
          description: "This is a sample listing description for edit mode.",
          category: "academic",
          subcategory: "Textbooks",
          condition: "good",
          location: "Main Campus",
          type: "sell",
          price: "250",
          originalPrice: "400",
          exchangeFor: "",
          rentalPeriod: "Week",
          images: [],
        };
        setFields({
          title: listing.title || "",
          description: listing.description || "",
          category: listing.category || "",
          subcategory: listing.subcategory || "",
          condition: listing.condition || "",
          location: listing.location || "",
          price: listing.price?.toString() || "",
          originalPrice: listing.originalPrice?.toString() || "",
          exchangeFor: listing.exchangeFor || "",
          rentalPeriod: listing.rentalPeriod || "Week",
        });
        setListingType(listing.type || "sell");
        setExistingImages(listing.images || []);
      } catch {
        showToast("error", "Could not load listing for editing.");
      }
    }
    loadListing();
  }, [editId]);

  /* ── clean up object URLs ── */
  useEffect(() => {
    return () => imagePreviews.forEach((url) => URL.revokeObjectURL(url));
  }, [imagePreviews]);

  /* ── helpers ── */
  function showToast(type, message) {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  }

  function setField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  /* ── image upload ── */
  const addFiles = useCallback(
    (files) => {
      const remaining = MAX_IMAGES - totalImages;
      if (remaining <= 0) {
        showToast("warning", `Max ${MAX_IMAGES} images allowed.`);
        return;
      }
      const toAdd = Array.from(files).slice(0, remaining);
      const valid = [];
      const previews = [];
      for (const file of toAdd) {
        if (!file.type.startsWith("image/")) continue;
        if (file.size > MAX_FILE_SIZE) {
          showToast("warning", `${file.name} exceeds 5 MB limit.`);
          continue;
        }
        valid.push(file);
        previews.push(URL.createObjectURL(file));
      }
      setImageFiles((prev) => [...prev, ...valid]);
      setImagePreviews((prev) => [...prev, ...previews]);
      if (errors.images) setErrors((prev) => ({ ...prev, images: undefined }));
    },
    [totalImages, errors.images],
  );

  function removeNewImage(index) {
    URL.revokeObjectURL(imagePreviews[index]);
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  }

  function removeExistingImage(index) {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  }

  /* ── drag & drop ── */
  function onDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }
  function onDragLeave() {
    setIsDragging(false);
  }
  function onDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith("image/"),
    );
    addFiles(files);
  }

  /* ── submit ── */
  async function handleSubmit(e) {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateListing(
      fields,
      listingType,
      imageFiles,
      existingImages,
    );

    if (!isValid) {
      setErrors(validationErrors);
      showToast("error", "Please fix the highlighted fields.");
      // Scroll to first error
      const firstErrKey = Object.keys(validationErrors)[0];
      document
        .querySelector(`[data-field="${firstErrKey}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setIsSubmitting(true);

    try {
      // Build FormData for multipart upload
      const formData = new FormData();
      Object.entries(fields).forEach(([k, v]) => formData.append(k, v));
      formData.append("type", listingType);
      imageFiles.forEach((f) => formData.append("images", f));
      existingImages.forEach((url) => formData.append("existingImages", url));

      // Replace with real API call:
      // const endpoint = editId ? `/api/listings/${editId}` : "/api/listings";
      // const method = editId ? "PUT" : "POST";
      // const res = await fetch(endpoint, { method, body: formData });
      // const result = await res.json();

      // Simulate network delay
      const token = localStorage.getItem("token");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/listings${editId ? "/" + editId : ""}`,
        {
          method: editId ? "PUT" : "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        },
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Server error");
      }

      setSubmitSuccess(true);
      showToast(
        "success",
        editId ? "Listing updated successfully!" : "Listing published!",
      );

      setTimeout(() => {
        router.push("/marketplace"); // "/" ki jagah "/marketplace"
      }, 1800);
    } catch {
      showToast("error", "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ─────────────────────────────────────────────────────────
     Render
  ───────────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      {/* ── Toast ── */}
      {toast && (
        <div
          className={`fixed right-4 top-4 z-50 flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-xl text-sm font-medium transition-all ${
            toast.type === "success"
              ? "bg-emerald-500 text-white"
              : toast.type === "error"
                ? "bg-red-500 text-white"
                : "bg-amber-500 text-white"
          }`}
        >
          <span>
            {toast.type === "success"
              ? "✅"
              : toast.type === "error"
                ? "❌"
                : "⚠️"}
          </span>
          {toast.message}
        </div>
      )}

      {/* ── Header ── */}
      <div className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <h1 className="text-base font-extrabold text-gray-900">
            {editId ? "Edit Listing" : "📸 Sell Your Item"}
          </h1>
          <div className="w-16" />
        </div>
      </div>

      {/* ── Form ── */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto flex max-w-2xl flex-col gap-6 px-4 pt-6"
      >
        {/* ── 1. Photos ── */}
        <Section step="1" title="Photos">
          {/* Drop zone */}
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed py-10 text-center transition ${
              isDragging
                ? "border-orange-400 bg-orange-50"
                : errors.images
                  ? "border-red-300 bg-red-50"
                  : "border-gray-200 bg-gray-50 hover:border-orange-300 hover:bg-orange-50/40"
            }`}
            data-field="images"
          >
            <svg
              viewBox="0 0 24 24"
              width="40"
              height="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={isDragging ? "text-orange-400" : "text-gray-300"}
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-gray-600">
                Click to browse or drag &amp; drop
              </p>
              <p className="mt-0.5 text-xs text-gray-400">
                JPG, PNG, WebP · Max 5 MB each · Up to {MAX_IMAGES} images
              </p>
            </div>
            <span className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-bold text-white shadow-sm">
              {totalImages}/{MAX_IMAGES} uploaded
            </span>
          </div>
          {errors.images && (
            <p className="text-xs font-medium text-red-500">{errors.images}</p>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />

          {/* Previews */}
          {(existingImages.length > 0 || imageFiles.length > 0) && (
            <div className="flex flex-wrap gap-3">
              {existingImages.map((url, i) => (
                <ImagePreview
                  key={`existing-${i}`}
                  src={url}
                  label="Saved"
                  onRemove={() => removeExistingImage(i)}
                />
              ))}
              {imagePreviews.map((url, i) => (
                <ImagePreview
                  key={`new-${i}`}
                  src={url}
                  label={imageFiles[i]?.name}
                  onRemove={() => removeNewImage(i)}
                />
              ))}
            </div>
          )}
        </Section>

        {/* ── 2. Details ── */}
        <Section step="2" title="Details">
          <FormField label="Title" error={errors.title}>
            <input
              data-field="title"
              type="text"
              placeholder="e.g., Engineering Mathematics Textbook"
              value={fields.title}
              onChange={(e) => setField("title", e.target.value)}
              className={inputCls(errors.title)}
            />
          </FormField>

          <FormField label="Description" error={errors.description}>
            <textarea
              data-field="description"
              rows={4}
              placeholder="Describe your item in detail — condition, usage, why selling..."
              value={fields.description}
              onChange={(e) => setField("description", e.target.value)}
              className={`${inputCls(errors.description)} resize-none`}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category" error={errors.category}>
              <select
                data-field="category"
                value={fields.category}
                onChange={(e) => {
                  setField("category", e.target.value);
                  setField("subcategory", "");
                }}
                className={inputCls(errors.category)}
              >
                <option value="">Select Category</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Subcategory">
              <select
                value={fields.subcategory}
                onChange={(e) => setField("subcategory", e.target.value)}
                disabled={!subcategories.length}
                className={`${inputCls(false)} disabled:opacity-50`}
              >
                <option value="">Select Subcategory</option>
                {subcategories.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Condition" error={errors.condition}>
              <select
                data-field="condition"
                value={fields.condition}
                onChange={(e) => setField("condition", e.target.value)}
                className={inputCls(errors.condition)}
              >
                <option value="">Select Condition</option>
                {CONDITIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Location" error={errors.location}>
              <select
                data-field="location"
                value={fields.location}
                onChange={(e) => setField("location", e.target.value)}
                className={inputCls(errors.location)}
              >
                <option value="">Select Location</option>
                {CAMPUS_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </Section>

        {/* ── 3. Pricing & Type ── */}
        <Section step="3" title="Pricing & Type">
          {/* Type chips */}
          <div>
            <p className="mb-3 text-sm font-semibold text-gray-700">
              Listing Type
            </p>
            <div className="flex flex-wrap gap-2">
              {LISTING_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setListingType(t.id)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    listingType === t.id
                      ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-200"
                      : "border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          {listingType !== "exchange" && (
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Price (₹)" error={errors.price}>
                <input
                  data-field="price"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={fields.price}
                  onChange={(e) => setField("price", e.target.value)}
                  className={inputCls(errors.price)}
                />
              </FormField>
              <FormField
                label="Original Price (₹)"
                hint="Optional — shows strikethrough"
              >
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={fields.originalPrice}
                  onChange={(e) => setField("originalPrice", e.target.value)}
                  className={inputCls(false)}
                />
              </FormField>
            </div>
          )}

          {/* Exchange */}
          {listingType === "exchange" && (
            <FormField label="Exchange For" error={errors.exchangeFor}>
              <input
                data-field="exchangeFor"
                type="text"
                placeholder="What item would you like in return?"
                value={fields.exchangeFor}
                onChange={(e) => setField("exchangeFor", e.target.value)}
                className={inputCls(errors.exchangeFor)}
              />
            </FormField>
          )}

          {/* Rent */}
          {listingType === "rent" && (
            <FormField label="Rental Period">
              <select
                value={fields.rentalPeriod}
                onChange={(e) => setField("rentalPeriod", e.target.value)}
                className={inputCls(false)}
              >
                {RENTAL_PERIODS.map((p) => (
                  <option key={p} value={p}>
                    Per {p}
                  </option>
                ))}
              </select>
            </FormField>
          )}
        </Section>

        {/* ── Actions ── */}
        <div className="flex gap-3 pb-8">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || submitSuccess}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition active:scale-95 ${
              submitSuccess
                ? "bg-emerald-500 shadow-emerald-200"
                : "bg-orange-500 shadow-orange-200 hover:bg-orange-600 disabled:opacity-60"
            }`}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                {editId ? "Updating..." : "Publishing..."}
              </>
            ) : submitSuccess ? (
              <>✅ {editId ? "Updated!" : "Published!"}</>
            ) : editId ? (
              "Update Listing"
            ) : (
              "🚀 Publish Listing"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
export default function SellPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-400">Loading...</p>
      </div>
    }>
      <SellPageContent />
    </Suspense>
  );
}

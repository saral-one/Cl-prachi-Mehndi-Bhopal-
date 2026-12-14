"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HeroSlide,
  CelebrationCard,
  DesignCategory,
  DesignCard,
  SiteContent,
} from "@/lib/types";

// =========================================================================
// MAIN ADMIN PAGE CONTROLLER
// =========================================================================
export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  // Check auth state on mount
  useEffect(() => {
    let isMounted = true;
    fetch("/api/admin/check")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setIsAuthenticated(data.authenticated === true);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setIsAuthenticated(false);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFDFC] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#F04438] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-wider font-semibold text-gray-500">
            Checking Administrator Access...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={() => setIsAuthenticated(false)} />;
}

// =========================================================================
// 1. ADMIN LOGIN COMPONENT
// =========================================================================
function AdminLoginScreen({ onLoginSuccess }: { onLoginSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed. Please check your credentials.");
      } else {
        onLoginSuccess();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF5F5] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-[rgba(228,54,54,0.18)] shadow-xl shadow-red-950/5 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF1F1] text-[11px] font-bold uppercase tracking-wider text-[#F04438]">
            Prachi Mehndi Bhopal
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#111827] font-serif-heading">
            Admin Portal
          </h1>
          <p className="text-xs text-gray-500">
            Sign in to manage hero slides, celebration cards, and design gallery.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {submitting ? "Signing in..." : "Access Admin Panel"}
          </button>
        </form>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <Link href="/" className="hover:text-[#F04438] transition-colors">
            ← Return to Live Website
          </Link>
          <span className="text-[11px] text-gray-400">Secure Session</span>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. ADMIN DASHBOARD & TAB CONTROLLER
// =========================================================================
function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"hero" | "services" | "gallery" | "settings">("hero");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Fetch content from server
  useEffect(() => {
    let isMounted = true;
    fetch("/api/admin/content")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load content.");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setContent(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setErrorMessage("Could not load content from server.");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Show auto-dismiss toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Save full content payload to server
  const saveContentToServer = async (updated: SiteContent) => {
    setSaving(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save changes.");
      }

      setContent(data.content || updated);
      showToast("Changes saved successfully! Public website updated.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error saving changes.";
      setErrorMessage(message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      onLogout();
    }
  };

  if (loading || !content) {
    return (
      <div className="min-h-screen bg-[#FFFDFC] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#F04438] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-wider font-semibold text-gray-500">
            Loading Admin Content...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#111827] flex flex-col">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[rgba(228,54,54,0.18)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <Link href="/" className="relative w-40 h-10 block">
                <Image
                  src="/images/logo.svg"
                  alt="Prachi Mehndi Bhopal"
                  fill
                  className="object-contain object-left"
                />
              </Link>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#111827] text-white text-[10px] uppercase font-bold tracking-wider">
                Admin Panel
              </span>
            </div>

            <div className="flex items-center gap-3">
              {saving && (
                <span className="text-xs text-[#F04438] font-semibold flex items-center gap-1.5 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-[#F04438]" />
                  Saving...
                </span>
              )}

              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <span>View Live Site</span>
                <span className="text-[10px]">↗</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#F04438] bg-[#FFF1F1] hover:bg-[#F04438] hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Notifications */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="fixed top-24 right-4 z-50 p-4 rounded-2xl bg-red-600 text-white shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in">
          <span>⚠️</span>
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="ml-2 text-white/80 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Sub-Navigation Tabs */}
      <div className="bg-white border-b border-[rgba(228,54,54,0.12)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto py-3 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab("hero")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "hero"
                  ? "bg-[#111827] text-white"
                  : "text-gray-600 hover:text-[#F04438] hover:bg-[#FFF1F1]"
              }`}
            >
              🖼️ Hero Slider ({content.heroSlides.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("services")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "services"
                  ? "bg-[#111827] text-white"
                  : "text-gray-600 hover:text-[#F04438] hover:bg-[#FFF1F1]"
              }`}
            >
              🌸 Celebration Cards ({content.celebrationCards.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("gallery")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "gallery"
                  ? "bg-[#111827] text-white"
                  : "text-gray-600 hover:text-[#F04438] hover:bg-[#FFF1F1]"
              }`}
            >
              🎨 Design Portfolio ({content.designCards.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#111827] text-white"
                  : "text-gray-600 hover:text-[#F04438] hover:bg-[#FFF1F1]"
              }`}
            >
              ⚙️ System Info
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin Tab Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === "hero" && (
          <HeroSliderManager
            slides={content.heroSlides}
            onUpdate={(updatedSlides) => {
              saveContentToServer({ ...content, heroSlides: updatedSlides });
            }}
          />
        )}

        {activeTab === "services" && (
          <CelebrationCardsManager
            cards={content.celebrationCards}
            onUpdate={(updatedCards) => {
              saveContentToServer({ ...content, celebrationCards: updatedCards });
            }}
          />
        )}

        {activeTab === "gallery" && (
          <DesignPortfolioManager
            categories={content.designCategories}
            cards={content.designCards}
            onUpdateCategories={(updatedCats) => {
              saveContentToServer({ ...content, designCategories: updatedCats });
            }}
            onUpdateCards={(updatedCards) => {
              saveContentToServer({ ...content, designCards: updatedCards });
            }}
          />
        )}

        {activeTab === "settings" && <AdminSettingsPanel />}
      </main>
    </div>
  );
}

// =========================================================================
// 3. HERO SLIDER MANAGER
// =========================================================================
function HeroSliderManager({
  slides,
  onUpdate,
}: {
  slides: HeroSlide[];
  onUpdate: (slides: HeroSlide[]) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Move slide up / down
  const moveSlide = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= slides.length) return;

    const copy = [...slides];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    // Reassign order numbers
    copy.forEach((s, idx) => (s.order = idx + 1));
    onUpdate(copy);
  };

  // Toggle enabled/disabled
  const toggleSlide = (id: string) => {
    const copy = slides.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    onUpdate(copy);
  };

  // Delete slide with confirmation
  const handleDelete = (id: string) => {
    const copy = slides.filter((s) => s.id !== id);
    copy.forEach((s, idx) => (s.order = idx + 1));
    onUpdate(copy);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#111827] font-serif-heading">
            Hero Frame Slider
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage images displayed in the right-side hero showcase frame on the homepage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingSlide(null);
            setModalOpen(true);
          }}
          className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm cursor-pointer"
        >
          <span>+ Add New Slide</span>
        </button>
      </div>

      {/* Empty State */}
      {slides.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-300 p-8">
          <p className="text-sm font-semibold text-gray-700">No slides configured yet.</p>
          <p className="text-xs text-gray-400 mt-1">
            The public website is currently showing the default hero artwork fallback.
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-4 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#F04438] bg-[#FFF1F1]"
          >
            Upload First Slide
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`rounded-3xl bg-white border p-5 flex flex-col justify-between space-y-4 transition-all shadow-xs ${
                slide.enabled
                  ? "border-[rgba(228,54,54,0.18)]"
                  : "border-gray-200 opacity-60 bg-gray-50"
              }`}
            >
              {/* Thumbnail Frame */}
              <div className="relative aspect-[4/3] w-full bg-[#FFF9F9] rounded-2xl overflow-hidden border border-gray-100">
                <Image
                  src={slide.image}
                  alt={slide.altText || "Slide preview"}
                  fill
                  className="object-contain p-2"
                />
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold tracking-wider uppercase text-[#111827] shadow-xs">
                  Slide {index + 1}
                </div>
                <div className="absolute top-2 right-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      slide.enabled
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {slide.enabled ? "Active" : "Disabled"}
                  </span>
                </div>
              </div>

              {/* Slide Meta */}
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#111827] truncate">
                  {slide.title || "Untitled Slide"}
                </p>
                <p className="text-[11px] text-gray-500 line-clamp-2">
                  <strong>Alt:</strong> {slide.altText || "(No alt text specified)"}
                </p>
              </div>

              {/* Action Toolbar */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveSlide(index, "up")}
                    aria-label="Move slide up"
                    className="p-1.5 rounded-lg text-gray-500 hover:text-[#111827] hover:bg-gray-100 disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={index === slides.length - 1}
                    onClick={() => moveSlide(index, "down")}
                    aria-label="Move slide down"
                    className="p-1.5 rounded-lg text-gray-500 hover:text-[#111827] hover:bg-gray-100 disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSlide(slide.id)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
                  >
                    {slide.enabled ? "Disable" : "Enable"}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingSlide(slide);
                      setModalOpen(true);
                    }}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold text-[#111827] bg-gray-100 hover:bg-gray-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(slide.id)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide Add/Edit Modal */}
      {modalOpen && (
        <SlideEditModal
          slide={editingSlide}
          onClose={() => setModalOpen(false)}
          onSave={(saved) => {
            if (editingSlide) {
              const updated = slides.map((s) => (s.id === saved.id ? saved : s));
              onUpdate(updated);
            } else {
              saved.order = slides.length + 1;
              onUpdate([...slides, saved]);
            }
            setModalOpen(false);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <ConfirmDeleteModal
          title="Delete Hero Slide?"
          message="Are you sure you want to delete this hero slide? If this image was uploaded, it will be safely removed from server storage."
          onConfirm={() => handleDelete(confirmDeleteId)}
          onCancel={() => setConfirmDeleteId(null)}
        />
      )}
    </div>
  );
}

// Slide Add/Edit Dialog
function SlideEditModal({
  slide,
  onClose,
  onSave,
}: {
  slide: HeroSlide | null;
  onClose: () => void;
  onSave: (slide: HeroSlide) => void;
}) {
  const [image, setImage] = useState(slide?.image || "");
  const [altText, setAltText] = useState(slide?.altText || "");
  const [title, setTitle] = useState(slide?.title || "");
  const [enabled, setEnabled] = useState(slide ? slide.enabled : true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "File upload failed.");
      }

      setImage(data.url);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload error.";
      setError(message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image.trim()) {
      setError("Please upload an image or provide an image path.");
      return;
    }

    onSave({
      id: slide?.id || `slide-${Date.now()}`,
      image: image.trim(),
      altText: altText.trim(),
      title: title.trim(),
      enabled,
      order: slide?.order || 999,
      createdAt: slide?.createdAt || new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.2)] shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-[#111827] font-serif-heading">
            {slide ? "Edit Hero Slide" : "Add Hero Slide"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-black p-1 text-sm"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-xs text-red-600 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Uploader & Preview */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Slide Image <span className="text-[#F04438]">*</span>
            </label>

            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 rounded-2xl bg-[#FFF9F9] border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
                {image ? (
                  <Image src={image} alt="Preview" fill className="object-contain p-1" />
                ) : (
                  <span className="text-[10px] text-gray-400">No Image</span>
                )}
              </div>

              <div className="flex-1 space-y-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileUpload(f);
                  }}
                />

                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#111827] border border-gray-300 hover:border-[#F04438] hover:text-[#F04438] transition-colors"
                >
                  {uploading ? "Uploading..." : "Upload New Image"}
                </button>

                <p className="text-[11px] text-gray-400">
                  Accepts JPG, PNG, WEBP, SVG (Max 5MB).
                </p>
              </div>
            </div>

            {/* Direct URL input fallback */}
            <div className="mt-2">
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/images/hero-mehndi.svg or /uploads/..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-700 bg-gray-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Title / Caption (Optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Royal Bridal Artistry"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Accessibility Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe this mehndi design for screen readers"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#111827]"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="slide-enabled"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="w-4 h-4 text-[#F04438] rounded border-gray-300 focus:ring-[#F04438]"
            />
            <label htmlFor="slide-enabled" className="text-xs font-medium text-gray-700 cursor-pointer">
              Enable this slide on the public homepage
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors"
            >
              Save Slide
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// =========================================================================
// 4. CELEBRATION CARDS (SERVICES) MANAGER
// =========================================================================
function CelebrationCardsManager({
  cards,
  onUpdate,
}: {
  cards: CelebrationCard[];
  onUpdate: (cards: CelebrationCard[]) => void;
}) {
  const [editingCard, setEditingCard] = useState<CelebrationCard | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const moveCard = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= cards.length) return;

    const copy = [...cards];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    copy.forEach((c, idx) => (c.order = idx + 1));
    onUpdate(copy);
  };

  const toggleCard = (id: string) => {
    const copy = cards.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c));
    onUpdate(copy);
  };

  const handleDelete = (id: string) => {
    const copy = cards.filter((c) => c.id !== id);
    copy.forEach((c, idx) => (c.order = idx + 1));
    onUpdate(copy);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#111827] font-serif-heading">
            Celebration Mehndi Cards
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage the cards in &ldquo;Artistry Tailored to Every Celebration&rdquo;. Supports multiple photos per card.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingCard(null);
            setModalOpen(true);
          }}
          className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm cursor-pointer"
        >
          <span>+ Add Celebration Card</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => {
          const images = Array.isArray(card.images) ? card.images : [];
          return (
            <div
              key={card.id}
              className={`rounded-3xl bg-white border p-6 flex flex-col justify-between space-y-4 shadow-xs transition-all ${
                card.enabled
                  ? "border-[rgba(228,54,54,0.18)]"
                  : "border-gray-200 opacity-60 bg-gray-50"
              }`}
            >
              {/* Card Images Reel */}
              <div className="space-y-2">
                <div className="relative aspect-[16/10] w-full bg-[#FFF9F9] rounded-2xl overflow-hidden border border-gray-100">
                  <Image
                    src={images[0] || "/images/bridal-mehndi.svg"}
                    alt={card.title}
                    fill
                    className="object-contain p-2"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-white/90 text-[10px] font-bold uppercase tracking-wider text-[#F04438] border border-[rgba(228,54,54,0.15)] shadow-xs">
                    {card.category}
                  </div>
                  <div className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-medium">
                    {images.length} {images.length === 1 ? "Image" : "Images"}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#111827] line-clamp-1">
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p className="text-xs text-[#F04438] font-medium truncate mt-0.5">
                      {card.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                    {card.description}
                  </p>
                </div>

                <div className="pt-2 text-[11px] text-gray-600 space-y-1">
                  {card.coverage && (
                    <p className="truncate">
                      <strong>Coverage:</strong> {card.coverage}
                    </p>
                  )}
                  {card.estimatedTime && (
                    <p className="truncate">
                      <strong>Duration:</strong> {card.estimatedTime}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveCard(index, "up")}
                    aria-label="Move card up"
                    className="p-1.5 rounded-lg text-gray-500 hover:text-[#111827] hover:bg-gray-100 disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={index === cards.length - 1}
                    onClick={() => moveCard(index, "down")}
                    aria-label="Move card down"
                    className="p-1.5 rounded-lg text-gray-500 hover:text-[#111827] hover:bg-gray-100 disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-gray-600 hover:bg-gray-100"
                  >
                    {card.enabled ? "Disable" : "Enable"}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCard(card);
                      setModalOpen(true);
                    }}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold text-[#111827] bg-gray-100 hover:bg-gray-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(card.id)}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <CelebrationCardEditModal
          card={editingCard}
          onClose={() => setModalOpen(false)}
          onSave={(saved) => {
            if (editingCard) {
              const updated = cards.map((c) => (c.id === saved.id ? saved : c));
              onUpdate(updated);
            } else {
              saved.order = cards.length + 1;
              onUpdate([...cards, saved]);
            }
            setModalOpen(false);
          }}
        />
      )}

      {confirmDeleteId && (
        <ConfirmDeleteModal
          title="Delete Celebration Card?"
          message="Are you sure you want to delete this service card? Any uploaded images unique to this card will be cleaned up from storage."
          onConfirm={() => handleDelete(confirmDeleteId)}
          onCancel={() => setConfirmDeleteId(null)}
        />
      )}
    </div>
  );
}

// Celebration Card Edit Dialog with Multi-image manager
function CelebrationCardEditModal({
  card,
  onClose,
  onSave,
}: {
  card: CelebrationCard | null;
  onClose: () => void;
  onSave: (card: CelebrationCard) => void;
}) {
  const [title, setTitle] = useState(card?.title || "");
  const [subtitle, setSubtitle] = useState(card?.subtitle || "");
  const [description, setDescription] = useState(card?.description || "");
  const [coverage, setCoverage] = useState(card?.coverage || "");
  const [estimatedTime, setEstimatedTime] = useState(card?.estimatedTime || "");
  const [category, setCategory] = useState(card?.category || "bridal");
  const [featuresText, setFeaturesText] = useState(card?.features?.join("\n") || "");
  const [images, setImages] = useState<string[]>(card?.images || []);
  const [enabled, setEnabled] = useState(card ? card.enabled : true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File upload failed.");

      setImages((prev) => [...prev, data.url]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload error.";
      setError(message);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (idxToRemove: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== idxToRemove));
  };

  const moveImage = (index: number, direction: "left" | "right") => {
    const target = direction === "left" ? index - 1 : index + 1;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    setImages(copy);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please specify a card title.");
      return;
    }
    if (images.length === 0) {
      setError("Please upload at least one image for this celebration card.");
      return;
    }

    const features = featuresText
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    onSave({
      id: card?.id || `card-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim(),
      description: description.trim(),
      coverage: coverage.trim(),
      estimatedTime: estimatedTime.trim(),
      idealFor: card?.idealFor || "Weddings & Celebrations",
      features,
      images,
      category,
      enabled,
      order: card?.order || 999,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.2)] shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-[#111827] font-serif-heading">
            {card ? "Edit Celebration Card" : "Add Celebration Card"}
          </h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-black">
            ✕
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-xs text-red-600 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Multi-Image Manager */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                Card Images ({images.length}) <span className="text-[#F04438]">*</span>
              </label>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileUpload(f);
                }}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1 rounded-full text-xs font-semibold text-[#F04438] bg-[#FFF1F1] hover:bg-[#F04438] hover:text-white transition-colors"
              >
                {uploading ? "Uploading..." : "+ Add Image"}
              </button>
            </div>

            {/* Images Grid */}
            <div className="flex items-center gap-3 overflow-x-auto p-2 bg-gray-50 rounded-2xl min-h-[90px]">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 rounded-xl bg-white border border-gray-200 overflow-hidden shrink-0 group"
                >
                  <Image src={img} alt={`Thumb ${idx + 1}`} fill className="object-contain p-1" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveImage(idx, "left")}
                      className="p-1 text-white hover:text-amber-300 disabled:opacity-20 text-xs"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="p-1 text-red-400 hover:text-red-200 text-xs"
                    >
                      ✕
                    </button>
                    <button
                      type="button"
                      disabled={idx === images.length - 1}
                      onClick={() => moveImage(idx, "right")}
                      className="p-1 text-white hover:text-amber-300 disabled:opacity-20 text-xs"
                    >
                      →
                    </button>
                  </div>
                </div>
              ))}
              {images.length === 0 && (
                <p className="text-xs text-gray-400 p-2">
                  No images attached yet. Click &quot;+ Add Image&quot; to upload photos.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Title <span className="text-[#F04438]">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Royal Bridal Mehndi"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Category Slug
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. bridal, arabic, festive"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Intricate, bespoke royal artistry for your wedding day"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the service and motifs..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Coverage
              </label>
              <input
                type="text"
                value={coverage}
                onChange={(e) => setCoverage(e.target.value)}
                placeholder="e.g. Both arms up to elbows + Feet"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Estimated Duration
              </label>
              <input
                type="text"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                placeholder="e.g. 4.5 to 6 hours"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Key Features (One feature per line)
            </label>
            <textarea
              rows={3}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder="Personalized couple portraits&#10;Dense Rajasthani/Marwari jaali&#10;Complimentary sealant spray"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="card-enabled"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="w-4 h-4 text-[#F04438] rounded border-gray-300"
            />
            <label htmlFor="card-enabled" className="text-xs font-medium text-gray-700 cursor-pointer">
              Enable this celebration card on the public website
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors"
            >
              Save Celebration Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// =========================================================================
// 5. DESIGN PORTFOLIO (GALLERY & CATEGORIES) MANAGER
// =========================================================================
function DesignPortfolioManager({
  categories,
  cards,
  onUpdateCategories,
  onUpdateCards,
}: {
  categories: DesignCategory[];
  cards: DesignCard[];
  onUpdateCategories: (categories: DesignCategory[]) => void;
  onUpdateCards: (cards: DesignCard[]) => void;
}) {
  const [subSection, setSubSection] = useState<"cards" | "categories">("cards");
  const [editingCard, setEditingCard] = useState<DesignCard | null>(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [confirmDeleteCardId, setConfirmDeleteCardId] = useState<string | null>(null);

  // Category State
  const [newCategoryName, setNewCategoryName] = useState("");
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);

  // Card reordering
  const moveCard = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= cards.length) return;
    const copy = [...cards];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    copy.forEach((c, idx) => (c.order = idx + 1));
    onUpdateCards(copy);
  };

  const toggleCard = (id: string) => {
    const copy = cards.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c));
    onUpdateCards(copy);
  };

  const deleteCard = (id: string) => {
    const copy = cards.filter((c) => c.id !== id);
    copy.forEach((c, idx) => (c.order = idx + 1));
    onUpdateCards(copy);
    setConfirmDeleteCardId(null);
  };

  // Category Actions
  const addCategory = () => {
    if (!newCategoryName.trim()) return;
    const slug = newCategoryName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newCat: DesignCategory = {
      id: slug || `cat-${Date.now()}`,
      name: newCategoryName.trim(),
      enabled: true,
      order: categories.length + 1,
    };
    onUpdateCategories([...categories, newCat]);
    setNewCategoryName("");
  };

  const toggleCategory = (id: string) => {
    const copy = categories.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c));
    onUpdateCategories(copy);
  };

  const deleteCategory = (id: string) => {
    const copy = categories.filter((c) => c.id !== id);
    copy.forEach((c, idx) => (c.order = idx + 1));
    onUpdateCategories(copy);
    setConfirmDeleteCatId(null);
  };

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#111827] font-serif-heading">
            Curated Mehndi Designs
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage the portfolio categories and design cards shown on the public site.
          </p>
        </div>

        {/* View Switcher & Actions */}
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <div className="p-1 rounded-full bg-gray-100 flex items-center">
            <button
              type="button"
              onClick={() => setSubSection("cards")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                subSection === "cards" ? "bg-white text-[#111827] shadow-xs" : "text-gray-500"
              }`}
            >
              Design Cards ({cards.length})
            </button>
            <button
              type="button"
              onClick={() => setSubSection("categories")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                subSection === "categories" ? "bg-white text-[#111827] shadow-xs" : "text-gray-500"
              }`}
            >
              Categories ({categories.length})
            </button>
          </div>

          {subSection === "cards" && (
            <button
              type="button"
              onClick={() => {
                setEditingCard(null);
                setCardModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm"
            >
              + Add Design Card
            </button>
          )}
        </div>
      </div>

      {/* SECTION A: DESIGN CARDS */}
      {subSection === "cards" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const cat = categories.find((c) => c.id === card.category);
            return (
              <div
                key={card.id}
                className={`rounded-3xl bg-white border p-4 flex flex-col justify-between space-y-3 shadow-xs transition-all ${
                  card.enabled ? "border-[rgba(228,54,54,0.18)]" : "border-gray-200 opacity-60 bg-gray-50"
                }`}
              >
                <div className="relative aspect-[4/5] w-full bg-[#FFF7F7] rounded-2xl overflow-hidden border border-gray-100">
                  <Image src={card.image} alt={card.title} fill className="object-contain p-2" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-bold uppercase tracking-wider text-[#F04438] shadow-xs">
                    {cat?.name || card.category}
                  </div>
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        card.enabled ? "bg-emerald-100 text-emerald-800" : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {card.enabled ? "Active" : "Disabled"}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#111827] truncate">{card.title}</h4>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{card.description}</p>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveCard(index, "up")}
                      className="p-1 rounded text-gray-500 hover:text-black disabled:opacity-30 text-xs"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={index === cards.length - 1}
                      onClick={() => moveCard(index, "down")}
                      className="p-1 rounded text-gray-500 hover:text-black disabled:opacity-30 text-xs"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      className="px-2 py-0.5 rounded text-[10px] font-semibold text-gray-600 hover:bg-gray-100"
                    >
                      {card.enabled ? "Off" : "On"}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCard(card);
                        setCardModalOpen(true);
                      }}
                      className="px-2.5 py-1 rounded-full text-[10px] font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteCardId(card.id)}
                      className="px-2.5 py-1 rounded-full text-[10px] font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SECTION B: CATEGORIES */}
      {subSection === "categories" && (
        <div className="max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.18)] space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-[#111827]">Design Categories</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              These categories appear as filter pills on the public website.
            </p>
          </div>

          {/* Add Category Form */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="New Category Name (e.g. Modern Rajasthani)"
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
            <button
              type="button"
              onClick={addCategory}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors"
            >
              Add Category
            </button>
          </div>

          {/* Categories List */}
          <div className="divide-y divide-gray-100">
            {categories.map((cat, index) => {
              const assignedCount = cards.filter((c) => c.category === cat.id).length;
              return (
                <div key={cat.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 w-5">{index + 1}.</span>
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">{cat.name}</p>
                      <p className="text-[11px] text-gray-400">
                        Slug: <code>{cat.id}</code> • {assignedCount} {assignedCount === 1 ? "design" : "designs"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        cat.enabled ? "bg-emerald-100 text-emerald-800" : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {cat.enabled ? "Active" : "Disabled"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteCatId(cat.id)}
                      className="px-3 py-1 rounded-full text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Card Modal */}
      {cardModalOpen && (
        <DesignCardEditModal
          card={editingCard}
          categories={categories}
          onClose={() => setCardModalOpen(false)}
          onSave={(saved) => {
            if (editingCard) {
              const updated = cards.map((c) => (c.id === saved.id ? saved : c));
              onUpdateCards(updated);
            } else {
              saved.order = cards.length + 1;
              onUpdateCards([...cards, saved]);
            }
            setCardModalOpen(false);
          }}
        />
      )}

      {/* Delete Card Confirmation */}
      {confirmDeleteCardId && (
        <ConfirmDeleteModal
          title="Delete Design Card?"
          message="Are you sure you want to delete this design? If its image was uploaded, it will be deleted from storage."
          onConfirm={() => deleteCard(confirmDeleteCardId)}
          onCancel={() => setConfirmDeleteCardId(null)}
        />
      )}

      {/* Delete Category Confirmation */}
      {confirmDeleteCatId && (
        <ConfirmDeleteModal
          title="Delete Category?"
          message="Are you sure you want to delete this category filter? Cards using this category will still remain."
          onConfirm={() => deleteCategory(confirmDeleteCatId)}
          onCancel={() => setConfirmDeleteCatId(null)}
        />
      )}
    </div>
  );
}

// Design Card Add/Edit Modal
function DesignCardEditModal({
  card,
  categories,
  onClose,
  onSave,
}: {
  card: DesignCard | null;
  categories: DesignCategory[];
  onClose: () => void;
  onSave: (card: DesignCard) => void;
}) {
  const [title, setTitle] = useState(card?.title || "");
  const [category, setCategory] = useState(card?.category || categories[0]?.id || "bridal");
  const [description, setDescription] = useState(card?.description || "");
  const [image, setImage] = useState(card?.image || "");
  const [enabled, setEnabled] = useState(card ? card.enabled : true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File upload failed.");

      setImage(data.url);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload error.";
      setError(message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please specify a design title.");
      return;
    }
    if (!image.trim()) {
      setError("Please upload an image.");
      return;
    }

    onSave({
      id: card?.id || `design-${Date.now()}`,
      title: title.trim(),
      category,
      description: description.trim(),
      image: image.trim(),
      enabled,
      order: card?.order || 999,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.2)] shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-[#111827] font-serif-heading">
            {card ? "Edit Design Card" : "Add Design Card"}
          </h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-black">
            ✕
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-xs text-red-600 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Uploader & Preview */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Design Image <span className="text-[#F04438]">*</span>
            </label>

            <div className="flex items-center gap-4">
              <div className="relative w-20 h-24 rounded-2xl bg-[#FFF9F9] border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
                {image ? (
                  <Image src={image} alt="Preview" fill className="object-contain p-1" />
                ) : (
                  <span className="text-[10px] text-gray-400">No Image</span>
                )}
              </div>

              <div className="flex-1 space-y-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileUpload(f);
                  }}
                />

                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#111827] border border-gray-300 hover:border-[#F04438] hover:text-[#F04438] transition-colors"
                >
                  {uploading ? "Uploading..." : "Upload Photo"}
                </button>

                <p className="text-[11px] text-gray-400">
                  Accepts JPG, PNG, WEBP, SVG (Max 5MB).
                </p>
              </div>
            </div>

            <div className="mt-2">
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/images/gallery-1.svg or /uploads/..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-700 bg-gray-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Title <span className="text-[#F04438]">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Royal Bridal Portrait & Jaali"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of motifs and coverage..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="card-status-enabled"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="w-4 h-4 text-[#F04438] rounded border-gray-300"
            />
            <label htmlFor="card-status-enabled" className="text-xs font-medium text-gray-700 cursor-pointer">
              Enable in public gallery
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors"
            >
              Save Design Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// =========================================================================
// 6. SYSTEM SETTINGS & CONTACT INFO
// =========================================================================
function AdminSettingsPanel() {
  return (
    <div className="max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.18)] space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-[#111827] font-serif-heading">
          System & Business Settings
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          Review verified business contact information and storage status.
        </p>
      </div>

      <div className="p-5 rounded-2xl bg-[#FFF7F7] border border-[rgba(228,54,54,0.18)] space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#F04438]">
          Verified Contact Phone & WhatsApp
        </h4>
        <div className="text-sm font-semibold text-[#111827] space-y-1">
          <p>📞 Phone Call Number: <strong>+91 88713 35431</strong></p>
          <p>💬 WhatsApp Number: <strong>+91 88713 35431</strong> (918871335431)</p>
          <p>📍 Service Area: Bhopal, Madhya Pradesh</p>
        </div>
        <p className="text-xs text-gray-500">
          This number is unified across all header links, CTAs, service enquiry buttons, and WhatsApp floating triggers.
        </p>
      </div>

      <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Persistence Architecture
        </h4>
        <div className="text-xs text-gray-600 space-y-1.5">
          <p>• Data Store: <code>data/content.json</code> (atomic writes with automatic revalidation)</p>
          <p>• Uploads Directory: <code>public/uploads/</code> (file validation, mime-check, 5MB limit, automated cleanup)</p>
          <p>• Session: HTTP-Only, SameSite=Lax signed cryptotoken</p>
        </div>
      </div>
    </div>
  );
}

// Generic Confirm Delete Modal
function ConfirmDeleteModal({
  title,
  message,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-red-200 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h4 className="text-lg font-semibold text-red-600">{title}</h4>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{message}</p>
        <div className="pt-3 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 transition-colors shadow-sm"
          >
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}

import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { SiteContent, HeroSlide, CelebrationCard, DesignCategory, DesignCard } from "./types";
import { siteConfig } from "../app/data/siteConfig";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Default initial seed data generated from current siteConfig
function getInitialSeedData(): SiteContent {
  const initialHeroSlides: HeroSlide[] = [
    {
      id: "hero-slide-1",
      image: "/images/hero-mehndi.svg",
      altText: "Bespoke bridal palm and intricate mandala art by Prachi Mehndi Bhopal",
      title: "Royal Bridal Artistry",
      subtitle: "Bhopal's Dedicated Mehndi Artist",
      enabled: true,
      order: 1,
      createdAt: new Date().toISOString(),
    },
    {
      id: "hero-slide-2",
      image: "/images/bridal-mehndi.svg",
      altText: "Custom couple silhouettes and jaali lattice henna for weddings",
      title: "Bespoke Couple Motifs",
      subtitle: "Intricate Wedding Craftsmanship",
      enabled: true,
      order: 2,
      createdAt: new Date().toISOString(),
    },
    {
      id: "hero-slide-3",
      image: "/images/traditional-rajasthani.svg",
      altText: "Traditional Marwari peacock and royal kalash henna pattern",
      title: "Heritage Marwari Traditions",
      subtitle: "Rich, Deep Mahogany Stains",
      enabled: true,
      order: 3,
      createdAt: new Date().toISOString(),
    },
  ];

  const initialCelebrationCards: CelebrationCard[] = siteConfig.services.map((service, index) => ({
    id: service.id,
    title: service.title,
    subtitle: service.subtitle,
    description: service.description,
    coverage: service.coverage,
    estimatedTime: service.estimatedTime,
    idealFor: service.idealFor,
    features: [...service.features],
    images: [service.image], // Array of images
    category: service.category,
    enabled: true,
    order: index + 1,
  }));

  const initialCategories: DesignCategory[] = [
    { id: "bridal", name: "Bridal", enabled: true, order: 1 },
    { id: "arabic", name: "Arabic Fusion", enabled: true, order: 2 },
    { id: "traditional", name: "Traditional Marwari", enabled: true, order: 3 },
    { id: "floral", name: "Floral & Mandala", enabled: true, order: 4 },
    { id: "minimal", name: "Minimalist Cuffs", enabled: true, order: 5 },
  ];

  const initialDesignCards: DesignCard[] = siteConfig.gallery.map((item, index) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    image: item.image,
    enabled: true,
    order: index + 1,
  }));

  return {
    heroSlides: initialHeroSlides,
    celebrationCards: initialCelebrationCards,
    designCategories: initialCategories,
    designCards: initialDesignCards,
    updatedAt: new Date().toISOString(),
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.mkdir(UPLOADS_DIR, { recursive: true });

    try {
      const data = await fs.readFile(CONTENT_FILE, "utf-8");
      const parsed: SiteContent = JSON.parse(data);

      // Defensive validation for all arrays
      if (
        !Array.isArray(parsed.heroSlides) ||
        !Array.isArray(parsed.celebrationCards) ||
        !Array.isArray(parsed.designCategories) ||
        !Array.isArray(parsed.designCards)
      ) {
        throw new Error("Invalid content structure, re-seeding");
      }

      return parsed;
    } catch {
      // File does not exist or is corrupted, write initial seed
      const seed = getInitialSeedData();
      await fs.writeFile(CONTENT_FILE, JSON.stringify(seed, null, 2), "utf-8");
      return seed;
    }
  } catch (error) {
    console.error("Error reading site content:", error);
    return getInitialSeedData();
  }
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });

  content.updatedAt = new Date().toISOString();

  // Sort orders defensively
  content.heroSlides.sort((a, b) => a.order - b.order);
  content.celebrationCards.sort((a, b) => a.order - b.order);
  content.designCategories.sort((a, b) => a.order - b.order);
  content.designCards.sort((a, b) => a.order - b.order);

  // Write atomically
  const tempFile = `${CONTENT_FILE}.tmp.${Date.now()}`;
  await fs.writeFile(tempFile, JSON.stringify(content, null, 2), "utf-8");
  await fs.rename(tempFile, CONTENT_FILE);

  // Invalidate Next.js cache so the public page shows fresh data immediately
  try {
    revalidatePath("/");
  } catch (err) {
    console.warn("revalidatePath warning:", err);
  }
}

// Safely delete an uploaded file if stored in public/uploads/
export async function deleteUploadedFile(imagePath: string): Promise<boolean> {
  if (!imagePath || !imagePath.startsWith("/uploads/")) {
    return false; // Do not delete default system assets or SVG icons
  }

  const filename = path.basename(imagePath);
  const filePath = path.join(UPLOADS_DIR, filename);

  try {
    await fs.unlink(filePath);
    return true;
  } catch (err) {
    console.warn(`Could not unlink uploaded file at ${filePath}:`, err);
    return false;
  }
}


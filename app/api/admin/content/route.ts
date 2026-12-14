import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSiteContent, saveSiteContent, deleteUploadedFile } from "@/lib/content";
import { SiteContent } from "@/lib/types";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { error: "Failed to fetch content." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const isAuth = await isAuthenticated();
    if (!isAuth) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in as an administrator." },
        { status: 401 }
      );
    }

    const body = (await req.json()) as SiteContent;

    // Validate payload
    if (
      !body ||
      !Array.isArray(body.heroSlides) ||
      !Array.isArray(body.celebrationCards) ||
      !Array.isArray(body.designCategories) ||
      !Array.isArray(body.designCards)
    ) {
      return NextResponse.json(
        { error: "Invalid content payload structure." },
        { status: 400 }
      );
    }

    // Media Cleanup: Compare old content images against new content images
    const oldContent = await getSiteContent();

    // Collect all image URLs currently in the new content
    const newImages = new Set<string>();
    body.heroSlides.forEach((s) => s.image && newImages.add(s.image));
    body.celebrationCards.forEach((c) => {
      if (Array.isArray(c.images)) {
        c.images.forEach((img) => img && newImages.add(img));
      }
    });
    body.designCards.forEach((d) => d.image && newImages.add(d.image));

    // Collect all image URLs from old content and delete unreferenced uploads
    const oldImages = new Set<string>();
    oldContent.heroSlides.forEach((s) => s.image && oldImages.add(s.image));
    oldContent.celebrationCards.forEach((c) => {
      if (Array.isArray(c.images)) {
        c.images.forEach((img) => img && oldImages.add(img));
      }
    });
    oldContent.designCards.forEach((d) => d.image && oldImages.add(d.image));

    for (const oldImg of oldImages) {
      if (!newImages.has(oldImg) && oldImg.startsWith("/uploads/")) {
        await deleteUploadedFile(oldImg);
      }
    }

    await saveSiteContent(body);

    return NextResponse.json({
      success: true,
      message: "Content updated successfully.",
      content: body,
    });
  } catch (error) {
    console.error("Error saving content:", error);
    return NextResponse.json(
      { error: "Failed to save content." },
      { status: 500 }
    );
  }
}


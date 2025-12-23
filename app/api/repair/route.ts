import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// CSRF Token validation (simplified - in production, use a proper CSRF library)
const csrfTokenSchema = z.string().min(1);

// Rate limiting (simplified - in production, use a proper rate limiting solution)
const submissions = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_SUBMISSIONS = 5;

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const record = submissions.get(identifier);

  if (!record || now > record.resetAt) {
    submissions.set(identifier, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= MAX_SUBMISSIONS) {
    return false;
  }

  record.count++;
  return true;
}

const repairFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  repairType: z.enum([
    "nettoyage",
    "sertissage",
    "mise-a-taille",
    "restauration",
    "autre",
  ]),
  description: z.string().min(10),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for") || request.ip || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Trop de demandes. Veuillez réessayer plus tard." },
        { status: 429 }
      );
    }

    // Parse form data
    const formData = await request.formData();
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      repairType: formData.get("repairType"),
      description: formData.get("description"),
    };

    // Validate data
    const validatedData = repairFormSchema.parse(data);

    // Handle file upload if present
    const imageFile = formData.get("image") as File | null;
    if (imageFile && imageFile.size > 0) {
      // Validate file size (5MB max)
      if (imageFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Le fichier est trop volumineux (max 5MB)" },
          { status: 400 }
        );
      }

      // Validate file type
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(imageFile.type)) {
        return NextResponse.json(
          { error: "Type de fichier non autorisé" },
          { status: 400 }
        );
      }
    }

    // Here you would:
    // 1. Save the form data to your database
    // 2. Send an email notification
    // 3. Store the uploaded image if present

    // For now, we'll just log it
    console.log("Repair form submission:", validatedData);

    return NextResponse.json(
      { message: "Votre demande a été envoyée avec succès." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error processing repair form:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'envoi." },
      { status: 500 }
    );
  }
}


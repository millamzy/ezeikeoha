"use server";

import { contactFormSchema, ContactFormData } from "@/lib/validations/contact";
import { prisma } from "@/lib/db";

export type ContactActionResult = {
  success: boolean;
  message: string;
  isDemonstration?: boolean;
  inquiryId?: string;
  errors?: Record<string, string[]>;
};

export async function submitContactInquiry(
  formData: ContactFormData
): Promise<ContactActionResult> {
  // 1. Validate on the server with Zod
  const validationResult = contactFormSchema.safeParse(formData);

  if (!validationResult.success) {
    return {
      success: false,
      message: "Please correct the highlighted errors in the form.",
      errors: validationResult.error.flatten().fieldErrors,
    };
  }

  const { fullName, email, phone, subject, message } = validationResult.data;

  // 2. Attempt persistence to PostgreSQL via Prisma
  try {
    const inquiry = await prisma.contactInquiry.create({
      data: {
        fullName,
        email,
        phone: phone || null,
        subject,
        message,
        status: "UNREAD",
      },
    });

    return {
      success: true,
      isDemonstration: false,
      inquiryId: inquiry.id,
      message:
        "Official message received. Your inquiry has been logged in the Secretariat Registry and our administrative liaison will respond to your provided email.",
    };
  } catch (error) {
    // If PostgreSQL database is not reachable (e.g. local preview before production Postgres setup)
    console.warn(
      "[Database Notice]: Contact inquiry could not be saved to live PostgreSQL database. Operating in demonstration mode.",
      error
    );

    return {
      success: true,
      isDemonstration: true,
      message:
        "Demonstration Notice: Your message was successfully validated using Zod schema. A live database connection is not currently configured, so the record was not permanently stored to PostgreSQL. In production, this will be saved to the ContactInquiry table.",
    };
  }
}

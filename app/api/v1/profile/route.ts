import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { z } from "zod";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";

const IMAGE_DATA_URL_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/;

function isValidImageUrl(val: string): boolean {
  if (val === "") return true;
  if (IMAGE_DATA_URL_RE.test(val)) {
    return val.length <= 2_800_000;
  }
  if (val.length > 2048) return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const updateProfileSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(80, "Name is too long").optional(),
    bio: z.string().trim().max(280, "Bio must be 280 characters or fewer").optional(),
    avatarUrl: z
      .string()
      .trim()
      .refine(isValidImageUrl, "Avatar must be an http(s) image URL or uploaded image under 2MB")
      .optional(),
    coverUrl: z
      .string()
      .trim()
      .refine(isValidImageUrl, "Cover must be an http(s) image URL or uploaded image under 2MB")
      .optional(),
  })
  .strict()
  .refine(
    (data) =>
      data.name !== undefined ||
      data.bio !== undefined ||
      data.avatarUrl !== undefined ||
      data.coverUrl !== undefined,
    {
      message: "Provide name, bio, avatarUrl, or coverUrl to update",
    }
  );

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!Types.ObjectId.isValid(session.user.id)) {
    return NextResponse.json({ error: "Invalid user id" }, { status: 400 });
  }

  const rawBody = await request.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile data" },
      { status: 400 }
    );
  }

  const updateSet: Record<string, unknown> = {};
  if (parsed.data.name !== undefined) {
    updateSet.name = parsed.data.name;
  }
  if (parsed.data.bio !== undefined) {
    updateSet.bio = parsed.data.bio;
    updateSet.bioCustomized = true;
  }
  if (parsed.data.avatarUrl !== undefined) {
    updateSet.avatarUrl = parsed.data.avatarUrl;
  }
  if (parsed.data.coverUrl !== undefined) {
    updateSet.coverUrl = parsed.data.coverUrl;
  }

  await connectDB();
  const updated = await User.findByIdAndUpdate(
    new Types.ObjectId(session.user.id),
    { $set: updateSet },
    { returnDocument: "after", strict: false }
  ).lean();

  if (!updated) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    name: updated.name ?? updated.username,
    username: updated.username,
    bio: updated.bio ?? "",
    avatarUrl: updated.avatarUrl ?? "",
    coverUrl: updated.coverUrl ?? "",
  });
}

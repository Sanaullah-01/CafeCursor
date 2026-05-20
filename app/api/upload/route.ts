import { v2 as cloudinary } from "cloudinary";

import { requireAdminSession } from "@/lib/api/response";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const adminOrError = await requireAdminSession();
  if (adminOrError instanceof Response) return adminOrError;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return Response.json(
      {
        error:
          "Upload is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
      },
      { status: 503 }
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { error: "Expected multipart form data" },
      { status: 400 }
    );
  }

  const file = formData.get("file");

  if (!(file instanceof File)) {
    return Response.json(
      { error: 'Missing image file field "file"' },
      { status: 400 }
    );
  }

  if (!file.type.startsWith("image/")) {
    return Response.json({ error: "Only image uploads are allowed" }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return Response.json(
      { error: "Image must be 5 MB or smaller" },
      { status: 413 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const folder =
    process.env.CLOUDINARY_UPLOAD_FOLDER?.trim() || "blog-platform";

  try {
    const result = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        const upload = cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: "image",
            overwrite: false,
          },
          (err, uploadResult) => {
            if (err || !uploadResult?.secure_url) {
              reject(err ?? new Error("Upload failed"));
            } else {
              resolve(uploadResult as { secure_url: string });
            }
          }
        );

        upload.end(buffer);
      }
    );

    return Response.json({ url: result.secure_url });
  } catch {
    return Response.json(
      { error: "Cloudinary upload failed" },
      { status: 502 }
    );
  }
}

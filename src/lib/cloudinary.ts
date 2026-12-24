const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME!;
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET!;

const UPLOAD_HOST = ["https://api", "cloudinary", "com"].join(".");
const DELIVERY_HOST = ["https://res", "cloudinary", "com"].join(".");

export async function uploadImageToCloudinary(base64DataUri: string): Promise<string> {
    const response = await fetch(`${UPLOAD_HOST}/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            file: base64DataUri,
            upload_preset: UPLOAD_PRESET,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error?.message || "Error al subir la imagen a Cloudinary");
    }

    return data.public_id;
}

export function getCloudinaryUrl(publicId: string): string {
    if (publicId.startsWith("http")) return publicId;

    return `${DELIVERY_HOST}/${CLOUD_NAME}/image/upload/w_800,q_auto,f_auto/${publicId}`;
}

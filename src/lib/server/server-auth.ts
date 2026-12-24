import { verifyToken } from '@clerk/backend';

export async function getAuthUserId(request: Request): Promise<string | null> {
    const authHeader = request.headers.get('Authorization');

    // Si no viene el header o no empieza con "Bearer ", rechazamos
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }

    const token = authHeader.replace('Bearer ', '').trim();

    try {
        const payload = await verifyToken(token, {
            secretKey: process.env.CLERK_SECRET_KEY,
        });

        // payload.sub contiene el user.id real e infalsificable de Clerk
        return payload.sub;
    } catch (error) {
        console.error('Token de Clerk inválido o expirado:', error);
        return null;
    }
}

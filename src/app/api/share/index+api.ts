import {
    followUserMap,
    listFollowedUsers,
    unfollowUserMap,
} from "@/lib/server/db-actions";
import { getAuthUserId } from "../../../lib/server/server-auth";

// Ver a quiénes sigues (GET /api/share)
export async function GET(request: Request) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const connections = await listFollowedUsers(userId);
        return Response.json({ connections });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al cargar conexiones";
        return Response.json({ error: message }, { status: 500 });
    }
}

// Agregar el mapa de un amigo (POST /api/share)
export async function POST(request: Request) {
    try {
        const myUserId = await getAuthUserId(request);
        if (!myUserId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const body = await request.json();
        const { friendUserId } = body;

        if (typeof friendUserId !== "string" || !friendUserId.trim().startsWith("user_")) {
            return Response.json({ error: "Código de amigo inválido" }, { status: 400 });
        }

        const cleanFriendId = friendUserId.trim();

        if (myUserId === cleanFriendId) {
            return Response.json({ error: "No puedes agregar tu propio mapa" }, { status: 400 });
        }

        const connection = await followUserMap(myUserId, cleanFriendId);
        return Response.json({ connection }, { status: 201 });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al conectar mapa";
        return Response.json({ error: message }, { status: 400 });
    }
}

// Quitar el mapa de un amigo (DELETE /api/share)
export async function DELETE(request: Request) {
    try {
        const myUserId = await getAuthUserId(request);
        if (!myUserId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const body = await request.json();
        const { friendUserId } = body;

        if (typeof friendUserId !== "string" || !friendUserId.trim()) {
            return Response.json({ error: "friendUserId es requerido" }, { status: 400 });
        }

        const removed = await unfollowUserMap(myUserId, friendUserId.trim());
        return Response.json({ removed });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al desconectar mapa";
        return Response.json({ error: message }, { status: 500 });
    }
}

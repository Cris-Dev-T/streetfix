import { createMapPlace, listVisibleMapPlaces } from "@/lib/server/db-actions";
import { getAuthUserId } from "../../../lib/server/server-auth";

export async function GET(request: Request) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const reports = await listVisibleMapPlaces(userId);
        return Response.json({ reports });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to fetch reports";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const body = await request.json();

        if (typeof body.title !== "string" || body.title.trim().length < 2) {
            return Response.json({ error: "El título es requerido" }, { status: 400 });
        }

        if (typeof body.latitud !== "number" || typeof body.longitud !== "number") {
            return Response.json({ error: "Coordenadas inválidas" }, { status: 400 });
        }

        const report = await createMapPlace({
            id: crypto.randomUUID(),
            userId,
            title: body.title.trim(),
            description: typeof body.description === "string" ? body.description.trim() : "",
            latitud: body.latitud,
            longitud: body.longitud,
            imageUrl: typeof body.imageUrl === "string" ? body.imageUrl : null,
            createdAt: Date.now(),
        });

        return Response.json({ report }, { status: 201 });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to create report";
        return Response.json({ error: message }, { status: 500 });
    }
}

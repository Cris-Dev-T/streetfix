import {
    deleteMapPlace,
    getMapPlaceById,
    listFollowedUsers,
    updateMapPlace,
} from "@/lib/server/db-actions";
import { PlaceStatus } from "@/lib/server/db/schema";
import { getAuthUserId } from "@/lib/server/server-auth";

const VALID_STATUSES: PlaceStatus[] = ["pending", "in_review", "resolved"];

async function extractId(context: any): Promise<string> {
    const resolved = await context;
    return resolved?.params?.id ?? resolved?.id;
}

export async function GET(
    request: Request,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const id = await extractId(context);
        const report = await getMapPlaceById(id);

        if (!report) {
            return Response.json({ error: "Reporte no encontrado" }, { status: 404 });
        }

        // Permitir ver solo si eres el dueño o si sigues el mapa del dueño
        if (report.userId !== userId) {
            const connections = await listFollowedUsers(userId);
            const canView = connections.some((c) => c.ownerId === report.userId);
            if (!canView) {
                return Response.json({ error: "No tienes permiso para ver este reporte" }, { status: 403 });
            }
        }

        return Response.json({ report });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al obtener reporte";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const id = await extractId(context);
        const existing = await getMapPlaceById(id);

        if (!existing) {
            return Response.json({ error: "Reporte no encontrado" }, { status: 404 });
        }

        // Solo el dueño puede editar su reporte
        if (existing.userId !== userId) {
            return Response.json({ error: "No puedes editar reportes de otros usuarios" }, { status: 403 });
        }

        const body = await request.json();
        const updates: {
            title?: string;
            description?: string;
            status?: PlaceStatus;
        } = {};

        if (body.title !== undefined) {
            if (typeof body.title !== "string" || body.title.trim().length < 2) {
                return Response.json({ error: "Título inválido" }, { status: 400 });
            }
            updates.title = body.title.trim();
        }

        if (body.description !== undefined) {
            if (typeof body.description !== "string") {
                return Response.json({ error: "Descripción inválida" }, { status: 400 });
            }
            updates.description = body.description.trim();
        }

        if (body.status !== undefined) {
            if (!VALID_STATUSES.includes(body.status)) {
                return Response.json({ error: "Estado inválido" }, { status: 400 });
            }
            updates.status = body.status;
        }

        const updated = await updateMapPlace(id, updates);
        return Response.json({ report: updated });
    } catch (error) {
        console.error("Error PATCH /api/reports/[id]:", error);
        const message = error instanceof Error ? error.message : "Error al actualizar reporte";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const userId = await getAuthUserId(request);
        if (!userId) {
            return Response.json({ error: "No autorizado" }, { status: 401 });
        }

        const id = await extractId(context);
        const existing = await getMapPlaceById(id);

        if (!existing) {
            return Response.json({ error: "Reporte no encontrado" }, { status: 404 });
        }

        // Solo el dueño puede eliminar su reporte
        if (existing.userId !== userId) {
            return Response.json({ error: "No puedes eliminar reportes de otros usuarios" }, { status: 403 });
        }

        const deleted = await deleteMapPlace(id);
        return Response.json({ report: deleted });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error al eliminar reporte";
        return Response.json({ error: message }, { status: 500 });
    }
}

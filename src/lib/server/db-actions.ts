import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "./db/client";
import { mapPlaces, NewMapPlace, PlaceStatus, sharedMaps } from "./db/schema";

// ==========================================
// REPORTES DE BACHES (mapPlaces)
// ==========================================

// 1. Trae TUS baches + los de los amigos que agregaste
export const listVisibleMapPlaces = async (myUserId: string) => {
    const connections = await db
        .select({ ownerId: sharedMaps.ownerId })
        .from(sharedMaps)
        .where(eq(sharedMaps.viewerId, myUserId));

    const allowedUserIds = [
        myUserId,
        ...connections.map((c) => c.ownerId),
    ];

    const rows = await db
        .select()
        .from(mapPlaces)
        .where(inArray(mapPlaces.userId, allowedUserIds))
        .orderBy(desc(mapPlaces.createdAt));

    return rows;
};

// 2. Crear un bache nuevo
export const createMapPlace = async (data: NewMapPlace) => {
    const [created] = await db
        .insert(mapPlaces)
        .values(data)
        .returning();

    return created;
};

// 3. Traer un bache por su ID (para detalle)
export const getMapPlaceById = async (id: string) => {
    const [place] = await db
        .select()
        .from(mapPlaces)
        .where(eq(mapPlaces.id, id));

    return place;
};

// 4. Actualizar un bache
export const updateMapPlace = async (
    id: string,
    data: {
        title?: string;
        description?: string;
        status?: PlaceStatus;
    }
) => {
    const [updated] = await db
        .update(mapPlaces)
        .set(data)
        .where(eq(mapPlaces.id, id))
        .returning();

    return updated;
};

// 5. Eliminar un bache
export const deleteMapPlace = async (id: string) => {
    const [deleted] = await db
        .delete(mapPlaces)
        .where(eq(mapPlaces.id, id))
        .returning();

    return deleted;
};

// ==========================================
// MAPAS COMPARTIDOS (sharedMaps)
// ==========================================

// 6. Listar a qué amigos estás siguiendo
export const listFollowedUsers = async (myUserId: string) => {
    return await db
        .select()
        .from(sharedMaps)
        .where(eq(sharedMaps.viewerId, myUserId));
};

// 7. Agregar el mapa de un amigo (con validación)
export const followUserMap = async (myUserId: string, friendUserId: string) => {
    if (myUserId === friendUserId) {
        throw new Error("No puedes agregar tu propio código");
    }

    // Revisamos si ya lo tienes agregado
    const [existing] = await db
        .select()
        .from(sharedMaps)
        .where(
            and(
                eq(sharedMaps.viewerId, myUserId),
                eq(sharedMaps.ownerId, friendUserId)
            )
        );

    if (existing) {
        return existing; // Ya estaba conectado, no lo duplicamos
    }

    const [connection] = await db
        .insert(sharedMaps)
        .values({
            id: crypto.randomUUID(),
            ownerId: friendUserId,
            viewerId: myUserId,
            createdAt: Date.now(),
        })
        .returning();

    return connection;
};

// 8. Quitar el mapa de un amigo
export const unfollowUserMap = async (myUserId: string, friendUserId: string) => {
    const [removed] = await db
        .delete(sharedMaps)
        .where(
            and(
                eq(sharedMaps.viewerId, myUserId),
                eq(sharedMaps.ownerId, friendUserId)
            )
        )
        .returning();

    return removed;
};

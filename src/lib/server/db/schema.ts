import { bigint, doublePrecision, pgTable, text } from "drizzle-orm/pg-core";

export type PlaceStatus = "pending" | "in_review" | "resolved";

export const mapPlaces = pgTable("map_places", {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    latitud: doublePrecision("latitud").notNull().default(0),
    longitud: doublePrecision("longitud").notNull().default(0),
    imageUrl: text("image_url").notNull(),
    status: text("status").$type<PlaceStatus>().notNull().default("pending"),
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

export const sharedMaps = pgTable("shared_maps", {
    id: text("id").primaryKey(),
    ownerId: text("owner_id").notNull(),   // ID del amigo que comparte sus puntos
    viewerId: text("viewer_id").notNull(), // Tu ID (quien los ve en su mapa)
    createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

export type MapPlace = typeof mapPlaces.$inferSelect;
export type NewMapPlace = typeof mapPlaces.$inferInsert;
export type SharedMap = typeof sharedMaps.$inferSelect;

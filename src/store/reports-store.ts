import { MapPlace, PlaceStatus } from "@/lib/server/db/schema";
import { create } from "zustand";

interface ReportsState {
    reports: MapPlace[];
    isLoading: boolean;
    error: string | null;

    // Ahora reciben el token de Clerk en lugar de confiar en el userId
    fetchReports: (token: string | null) => Promise<void>;
    addReport: (
        newReport: {
            title: string;
            description: string;
            latitud: number;
            longitud: number;
            imageUrl: string;
        },
        token: string | null
    ) => Promise<boolean>;
    updateReport: (
        id: string,
        data: { title?: string; description?: string; status?: PlaceStatus },
        token: string | null
    ) => Promise<boolean>;
    deleteReport: (id: string, token: string | null) => Promise<boolean>;
}

export const useReportsStore = create<ReportsState>((set) => ({
    reports: [],
    isLoading: false,
    error: null,

    // 1. TRAER REPORTES (Tuyos + amigos)
    fetchReports: async (token) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch("/api/reports", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();

            if (!response.ok) throw new Error(data.error || "Error al cargar reportes");

            set({ reports: data.reports, isLoading: false });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Error de red";
            set({ error: message, isLoading: false });
        }
    },

    // 2. CREAR UN REPORTE NUEVO
    addReport: async (newReport, token) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch("/api/reports", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(newReport),
            });
            const data = await response.json();

            if (!response.ok) throw new Error(data.error || "Error al guardar");

            set((state) => ({
                reports: [data.report, ...state.reports],
                isLoading: false,
            }));
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Error de red";
            set({ error: message, isLoading: false });
            return false;
        }
    },

    // 3. ACTUALIZAR UN REPORTE
    updateReport: async (id, updates, token) => {
        try {
            const response = await fetch(`/api/reports/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(updates),
            });
            const data = await response.json();

            if (!response.ok) throw new Error(data.error || "Error al actualizar");

            set((state) => ({
                reports: state.reports.map((r) => (r.id === id ? data.report : r)),
            }));
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Error de red";
            set({ error: message });
            return false;
        }
    },

    // 4. BORRAR UN REPORTE
    deleteReport: async (id, token) => {
        try {
            const response = await fetch(`/api/reports/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) throw new Error("Error al eliminar");

            set((state) => ({
                reports: state.reports.filter((r) => r.id !== id),
            }));
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Error de red";
            set({ error: message });
            return false;
        }
    },
}));

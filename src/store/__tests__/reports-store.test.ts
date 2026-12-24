import { useReportsStore } from "@/store/reports-store";

const fetchMock = jest.fn() as jest.MockedFunction<typeof fetch>;
globalThis.fetch = fetchMock;

const mockReport = {
    id: "rep-1",
    userId: "user_123",
    title: "Bache profundo en Av. Gustavo Baz",
    description: "Frente al semáforo",
    latitud: 19.539,
    longitud: -99.195,
    imageUrl: "cloudinary_id_1",
    status: "pending" as const,
    createdAt: Date.now(),
};

describe("useReportsStore", () => {
    beforeEach(() => {
        useReportsStore.setState({ reports: [], isLoading: false, error: null });
        jest.clearAllMocks();
    });

    it("debe iniciar con la lista de reportes vacía", () => {
        const state = useReportsStore.getState();
        expect(state.reports).toEqual([]);
        expect(state.isLoading).toBe(false);
    });

    it("fetchReports debe cargar reportes y enviar el token Bearer", async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ reports: [mockReport] }),
        } as Response);

        await useReportsStore.getState().fetchReports("mi-token-secreto");

        expect(fetchMock).toHaveBeenCalledWith("/api/reports", {
            headers: { Authorization: "Bearer mi-token-secreto" },
        });

        expect(useReportsStore.getState().reports).toHaveLength(1);
        expect(useReportsStore.getState().reports[0].title).toBe(mockReport.title);
    });

    it("addReport debe agregar el nuevo reporte al inicio de la lista", async () => {
        useReportsStore.setState({ reports: [mockReport] });

        const nuevoReporte = { ...mockReport, id: "rep-2", title: "Coladera sin tapa" };
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ report: nuevoReporte }),
        } as Response);

        const ok = await useReportsStore.getState().addReport(
            {
                title: "Coladera sin tapa",
                description: "Peligroso de noche",
                latitud: 19.54,
                longitud: -99.19,
                imageUrl: "cloudinary_id_2",
            },
            "mi-token-secreto"
        );

        expect(ok).toBe(true);
        expect(useReportsStore.getState().reports).toHaveLength(2);
        expect(useReportsStore.getState().reports[0].id).toBe("rep-2");
    });

    it("deleteReport debe eliminar el reporte de la lista", async () => {
        useReportsStore.setState({ reports: [mockReport] });

        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ report: mockReport }),
        } as Response);

        const ok = await useReportsStore.getState().deleteReport("rep-1", "mi-token-secreto");

        expect(ok).toBe(true);
        expect(useReportsStore.getState().reports).toHaveLength(0);
    });
});

import type { Shipment } from '../types/shipment';
import { useShipmentStore } from '../store/shipmentStore';

// Mock API layer — thin async wrappers around the store
// Ready to swap with real REST calls

export const api = {
    async createShipment(
        data: Omit<Shipment, 'id' | 'status' | 'timestamps' | 'totalEggs' | 'title'>
    ): Promise<Shipment> {
        // POST /shipment/create
        await delay(300);
        return useShipmentStore.getState().createShipment(data);
    },

    async getShipment(id: string): Promise<Shipment | undefined> {
        // GET /shipment/:id
        await delay(150);
        return useShipmentStore.getState().getShipment(id);
    },

    async receiveShipment(id: string): Promise<void> {
        // POST /shipment/receive
        await delay(300);
        useShipmentStore.getState().receiveShipment(id);
    },

    async listShipments(): Promise<Shipment[]> {
        // GET /shipment/list
        await delay(200);
        return useShipmentStore.getState().listShipments();
    },

    async exportExcel(): Promise<Shipment[]> {
        // GET /shipment/export-excel
        await delay(200);
        return useShipmentStore.getState().listShipments();
    },
};

function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

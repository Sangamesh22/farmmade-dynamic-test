import { create } from 'zustand';
import type { Shipment, ShipmentStatus, EggQuantities } from '../types/shipment';

function generateShipmentId(): string {
    const now = new Date();
    const date = now.toISOString().slice(0, 10).replace(/-/g, '');
    const seq = String(Math.floor(Math.random() * 9999)).padStart(4, '0');
    return `SHP-${date}-${seq}`;
}

function calcTotal(eggs: EggQuantities): number {
    return Object.values(eggs).reduce((sum, v) => sum + (v || 0), 0);
}

interface ShipmentStore {
    shipments: Shipment[];
    createShipment: (data: Omit<Shipment, 'id' | 'status' | 'timestamps' | 'totalEggs' | 'title'>) => Shipment;
    receiveShipment: (id: string) => void;
    scanShipment: (id: string) => void;
    getShipment: (id: string) => Shipment | undefined;
    listShipments: () => Shipment[];
}

// Seed some demo data
const seedData: Shipment[] = [
    {
        id: 'SHP-20260217-0001',
        title: 'DP Unit – Egg Transfer',
        date: '2026-02-17',
        farmName: 'Farm 1',
        flockName: 'Flock A-12',
        toUnitName: 'Cold Storage Unit 1',
        eggs: { goodEgg: 1200, tableEgg: 300, secondTable: 80, jumboEgg: 50, crackEgg: 20, dirtyEgg: 15, pulletEgg: 100 },
        manualDcNo: 'DC-0451',
        vehicleNumber: 'KA-01-AB-1234',
        driverName: 'Raju K.',
        supervisorName: 'Mohan S.',
        status: 'received',
        timestamps: {
            createdAt: '2026-02-17T06:30:00Z',
            qrGeneratedAt: '2026-02-17T06:32:00Z',
            scannedAt: '2026-02-17T08:15:00Z',
            receivedAt: '2026-02-17T08:20:00Z',
        },
        totalEggs: 1765,
    },
    {
        id: 'SHP-20260217-0002',
        title: 'DP Unit – Egg Transfer',
        date: '2026-02-17',
        farmName: 'Farm 3',
        flockName: 'Flock C-05',
        toUnitName: 'Processing Unit 2',
        eggs: { goodEgg: 900, tableEgg: 450, secondTable: 120, jumboEgg: 30, crackEgg: 40, dirtyEgg: 25, pulletEgg: 60 },
        manualDcNo: 'DC-0452',
        vehicleNumber: 'KA-02-CD-5678',
        driverName: 'Suresh P.',
        supervisorName: 'Anil R.',
        status: 'dispatched',
        timestamps: {
            createdAt: '2026-02-17T07:00:00Z',
            qrGeneratedAt: '2026-02-17T07:05:00Z',
        },
        totalEggs: 1625,
    },
    {
        id: 'SHP-20260217-0003',
        title: 'DP Unit – Egg Transfer',
        date: '2026-02-17',
        farmName: 'Farm 5',
        flockName: 'Flock E-08',
        toUnitName: 'Cold Storage Unit 1',
        eggs: { goodEgg: 2000, tableEgg: 600, secondTable: 200, jumboEgg: 80, crackEgg: 30, dirtyEgg: 10, pulletEgg: 150 },
        manualDcNo: 'DC-0453',
        vehicleNumber: 'KA-03-EF-9012',
        driverName: 'Venkat M.',
        supervisorName: 'Prasad K.',
        status: 'scanned',
        timestamps: {
            createdAt: '2026-02-17T09:00:00Z',
            qrGeneratedAt: '2026-02-17T09:03:00Z',
            scannedAt: '2026-02-17T11:30:00Z',
        },
        totalEggs: 3070,
    },
    {
        id: 'SHP-20260216-0010',
        title: 'DP Unit – Egg Transfer',
        date: '2026-02-16',
        farmName: 'Farm 7',
        flockName: 'Flock G-02',
        toUnitName: 'Processing Unit 1',
        eggs: { goodEgg: 800, tableEgg: 200, secondTable: 50, jumboEgg: 40, crackEgg: 10, dirtyEgg: 5, pulletEgg: 30 },
        manualDcNo: 'DC-0440',
        vehicleNumber: 'KA-04-GH-3456',
        driverName: 'Kumar D.',
        supervisorName: 'Srinivas B.',
        status: 'received',
        timestamps: {
            createdAt: '2026-02-16T06:00:00Z',
            qrGeneratedAt: '2026-02-16T06:02:00Z',
            scannedAt: '2026-02-16T08:00:00Z',
            receivedAt: '2026-02-16T08:10:00Z',
        },
        totalEggs: 1135,
    },
];

export const useShipmentStore = create<ShipmentStore>((set, get) => ({
    shipments: seedData,

    createShipment: (data) => {
        const newShipment: Shipment = {
            ...data,
            id: generateShipmentId(),
            title: 'DP Unit – Egg Transfer',
            status: 'dispatched',
            totalEggs: calcTotal(data.eggs),
            timestamps: {
                createdAt: new Date().toISOString(),
                qrGeneratedAt: new Date().toISOString(),
            },
        };
        set((state) => ({ shipments: [newShipment, ...state.shipments] }));
        return newShipment;
    },

    scanShipment: (id) => {
        set((state) => ({
            shipments: state.shipments.map((s) =>
                s.id === id
                    ? {
                        ...s,
                        status: 'scanned' as ShipmentStatus,
                        timestamps: { ...s.timestamps, scannedAt: new Date().toISOString() },
                    }
                    : s
            ),
        }));
    },

    receiveShipment: (id) => {
        set((state) => ({
            shipments: state.shipments.map((s) =>
                s.id === id
                    ? {
                        ...s,
                        status: 'received' as ShipmentStatus,
                        timestamps: { ...s.timestamps, receivedAt: new Date().toISOString() },
                    }
                    : s
            ),
        }));
    },

    getShipment: (id) => get().shipments.find((s) => s.id === id),

    listShipments: () => get().shipments,
}));

export type ShipmentStatus = 'draft' | 'dispatched' | 'scanned' | 'received';

export interface EggQuantities {
    goodEgg: number;
    tableEgg: number;
    secondTable: number;
    jumboEgg: number;
    crackEgg: number;
    dirtyEgg: number;
    pulletEgg: number;
}

export interface ShipmentTimestamp {
    createdAt: string;
    qrGeneratedAt?: string;
    scannedAt?: string;
    receivedAt?: string;
}

export interface Shipment {
    id: string;
    title: string;
    date: string;
    farmName: string;
    flockName: string;
    toUnitName: string;
    eggs: EggQuantities;
    manualDcNo: string;
    vehicleNumber: string;
    driverName: string;
    supervisorName: string;
    status: ShipmentStatus;
    timestamps: ShipmentTimestamp;
    totalEggs: number;
}

export const FARM_NAMES = [
    'Farm 1', 'Farm 2', 'Farm 3', 'Farm 4', 'Farm 5',
    'Farm 6', 'Farm 7', 'Farm 8', 'Farm 9',
] as const;

export const EGG_CATEGORIES: { key: keyof EggQuantities; label: string }[] = [
    { key: 'goodEgg', label: 'Good Egg' },
    { key: 'tableEgg', label: 'Table Egg' },
    { key: 'secondTable', label: '2nd Table' },
    { key: 'jumboEgg', label: 'Jumbo Egg' },
    { key: 'crackEgg', label: 'Crack Egg' },
    { key: 'dirtyEgg', label: 'Dirty Egg' },
    { key: 'pulletEgg', label: 'Pullet Egg' },
];

export const STATUS_LABELS: Record<ShipmentStatus, string> = {
    draft: 'Draft',
    dispatched: 'Ready for Dispatch',
    scanned: 'Scanned',
    received: 'Received',
};

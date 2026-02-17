import * as XLSX from 'xlsx';
import { useShipmentStore } from '../store/shipmentStore';
import { STATUS_LABELS } from '../types/shipment';

export default function ExcelExportButton() {
    const shipments = useShipmentStore((s) => s.shipments);

    function handleExport() {
        const data = shipments.map((s) => ({
            'Shipment ID': s.id,
            'Date': s.date,
            'Farm Name': s.farmName,
            'Flock Name': s.flockName,
            'Good Egg': s.eggs.goodEgg,
            'Table Egg': s.eggs.tableEgg,
            '2nd Table': s.eggs.secondTable,
            'Jumbo Egg': s.eggs.jumboEgg,
            'Crack Egg': s.eggs.crackEgg,
            'Dirty Egg': s.eggs.dirtyEgg,
            'Pullet Egg': s.eggs.pulletEgg,
            'DC Number': s.manualDcNo,
            'Vehicle Number': s.vehicleNumber,
            'Driver Name': s.driverName,
            'Supervisor Name': s.supervisorName,
            'Status': STATUS_LABELS[s.status],
        }));

        const ws = XLSX.utils.json_to_sheet(data);

        // Column widths
        ws['!cols'] = [
            { wch: 20 }, // Shipment ID
            { wch: 12 }, // Date
            { wch: 12 }, // Farm Name
            { wch: 14 }, // Flock Name
            { wch: 10 }, // Good Egg
            { wch: 10 }, // Table Egg
            { wch: 10 }, // 2nd Table
            { wch: 10 }, // Jumbo Egg
            { wch: 10 }, // Crack Egg
            { wch: 10 }, // Dirty Egg
            { wch: 10 }, // Pullet Egg
            { wch: 12 }, // DC Number
            { wch: 16 }, // Vehicle Number
            { wch: 14 }, // Driver Name
            { wch: 16 }, // Supervisor Name
            { wch: 12 }, // Status
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Shipments');

        const dateStr = new Date().toISOString().slice(0, 10);
        XLSX.writeFile(wb, `Shipments_Export_${dateStr}.xlsx`);
    }

    return (
        <button
            onClick={handleExport}
            className="btn-secondary text-xs flex items-center gap-1.5"
        >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 9v2.5a1 1 0 001 1h8a1 1 0 001-1V9" />
                <path d="M7 1.5v8" />
                <path d="M4 7l3 3 3-3" />
            </svg>
            Export to Excel
        </button>
    );
}

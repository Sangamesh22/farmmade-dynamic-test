import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import type { Shipment } from '../types/shipment';

interface QRModalProps {
    shipment: Shipment;
    onClose: () => void;
}

export default function QRModal({ shipment, onClose }: QRModalProps) {
    const printRef = useRef<HTMLDivElement>(null);

    const qrPayload = JSON.stringify({
        id: shipment.id,
        farm: shipment.farmName,
        date: shipment.date,
        totalEggs: shipment.totalEggs,
        dc: shipment.manualDcNo,
        vehicle: shipment.vehicleNumber,
        driver: shipment.driverName,
    });

    function handleDownload() {
        const svgEl = printRef.current?.querySelector('svg');
        if (!svgEl) return;

        const svgData = new XMLSerializer().serializeToString(svgEl);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.onload = () => {
            canvas.width = 600;
            canvas.height = 800;
            if (!ctx) return;

            // White background
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, 600, 800);

            // Title
            ctx.fillStyle = '#111';
            ctx.font = 'bold 20px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('DP Unit — Dispatch Slip', 300, 40);

            // QR
            ctx.drawImage(img, 150, 60, 300, 300);

            // Details
            ctx.font = '14px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillStyle = '#333';
            const details = [
                `Shipment ID: ${shipment.id}`,
                `Farm: ${shipment.farmName}`,
                `Date: ${shipment.date}`,
                `Flock: ${shipment.flockName}`,
                `Total Eggs: ${shipment.totalEggs.toLocaleString()}`,
                `DC No: ${shipment.manualDcNo || 'N/A'}`,
                `Vehicle: ${shipment.vehicleNumber}`,
                `Driver: ${shipment.driverName}`,
                `Supervisor: ${shipment.supervisorName}`,
            ];
            details.forEach((line, i) => {
                ctx.fillText(line, 50, 400 + i * 28);
            });

            // Status
            ctx.font = 'bold 16px Inter, sans-serif';
            ctx.fillStyle = '#3BA55D';
            ctx.textAlign = 'center';
            ctx.fillText('Status: Ready for Dispatch', 300, 770);

            canvas.toBlob((blob) => {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${shipment.id}-dispatch-slip.png`;
                a.click();
                URL.revokeObjectURL(url);
            });
        };
        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />
            <div className="relative bg-bg-panel border border-border rounded w-full max-w-md p-6 z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-sm font-semibold text-text-primary">Dispatch QR Code</h3>
                    <button
                        onClick={onClose}
                        className="p-1 text-text-muted hover:text-text-primary transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <line x1="4" y1="4" x2="12" y2="12" />
                            <line x1="12" y1="4" x2="4" y2="12" />
                        </svg>
                    </button>
                </div>

                {/* QR Code */}
                <div className="flex justify-center mb-5" ref={printRef}>
                    <div className="bg-white p-4 rounded">
                        <QRCodeSVG
                            value={qrPayload}
                            size={200}
                            level="M"
                            includeMargin={false}
                        />
                    </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-5">
                    <DetailRow label="Shipment ID" value={shipment.id} mono />
                    <DetailRow label="Farm" value={shipment.farmName} />
                    <DetailRow label="Total Eggs" value={shipment.totalEggs.toLocaleString()} />
                    <DetailRow label="Date" value={shipment.date} />
                    <div className="flex items-center gap-2 pt-2">
                        <span className="inline-block w-2 h-2 rounded-full bg-accent" />
                        <span className="text-xs font-medium text-accent">Ready for Dispatch</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <button onClick={handleDownload} className="btn-primary flex-1 text-xs">
                        Download QR Slip
                    </button>
                    <button onClick={onClose} className="btn-secondary flex-1 text-xs">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function DetailRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
    return (
        <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted">{label}</span>
            <span className={`text-text-primary ${mono ? 'font-mono text-[11px]' : ''}`}>{value}</span>
        </div>
    );
}

import { useState, useEffect, useRef } from 'react';
import { useShipmentStore } from '../store/shipmentStore';
import { EGG_CATEGORIES } from '../types/shipment';
import type { Shipment } from '../types/shipment';

export default function ReceiveScanner() {
    const [mode, setMode] = useState<'scan' | 'manual'>('manual');
    const [manualId, setManualId] = useState('');
    const [scannedShipment, setScannedShipment] = useState<Shipment | null>(null);
    const [error, setError] = useState('');
    const [confirmed, setConfirmed] = useState(false);
    const scannerRef = useRef<HTMLDivElement>(null);
    const html5QrRef = useRef<any>(null);

    const getShipment = useShipmentStore((s) => s.getShipment);
    const scanShipment = useShipmentStore((s) => s.scanShipment);
    const receiveShipment = useShipmentStore((s) => s.receiveShipment);

    function handleLookup(idOrPayload: string) {
        setError('');
        setConfirmed(false);

        // Try parsing as QR JSON payload
        let shipmentId = idOrPayload.trim();
        try {
            const parsed = JSON.parse(idOrPayload);
            if (parsed.id) shipmentId = parsed.id;
        } catch {
            // Not JSON, treat as direct ID
        }

        const shipment = getShipment(shipmentId);
        if (!shipment) {
            setError(`Shipment "${shipmentId}" not found.`);
            setScannedShipment(null);
            return;
        }

        if (shipment.status === 'dispatched') {
            scanShipment(shipmentId);
        }

        // Re-fetch after scan update
        setScannedShipment(getShipment(shipmentId) || shipment);
    }

    function handleConfirmReceipt() {
        if (!scannedShipment) return;
        receiveShipment(scannedShipment.id);
        setScannedShipment(getShipment(scannedShipment.id) || null);
        setConfirmed(true);
    }

    // Camera scanner
    useEffect(() => {
        if (mode !== 'scan' || !scannerRef.current) return;

        let scanner: any = null;

        async function startScanner() {
            try {
                const { Html5Qrcode } = await import('html5-qrcode');
                scanner = new Html5Qrcode('qr-reader');
                html5QrRef.current = scanner;
                await scanner.start(
                    { facingMode: 'environment' },
                    { fps: 10, qrbox: { width: 250, height: 250 } },
                    (decodedText: string) => {
                        handleLookup(decodedText);
                        scanner?.stop().catch(() => { });
                        setMode('manual');
                    },
                    () => { }
                );
            } catch (err) {
                setError('Camera access denied or not available. Use manual input.');
                setMode('manual');
            }
        }

        startScanner();

        return () => {
            if (html5QrRef.current) {
                html5QrRef.current.stop().catch(() => { });
                html5QrRef.current = null;
            }
        };
    }, [mode]);

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Receiving Unit — Inward Scan</h2>
                <p className="text-xs text-text-muted mt-1">Scan a dispatch QR code or enter shipment ID manually</p>
            </div>

            {/* Mode toggle */}
            <div className="flex gap-2 mb-4">
                <button
                    onClick={() => setMode('scan')}
                    className={`px-4 py-2 text-xs rounded border transition-colors ${mode === 'scan'
                            ? 'bg-accent/12 border-accent text-accent'
                            : 'bg-bg-panel border-border text-text-secondary hover:text-text-primary'
                        }`}
                >
                    Camera Scan
                </button>
                <button
                    onClick={() => setMode('manual')}
                    className={`px-4 py-2 text-xs rounded border transition-colors ${mode === 'manual'
                            ? 'bg-accent/12 border-accent text-accent'
                            : 'bg-bg-panel border-border text-text-secondary hover:text-text-primary'
                        }`}
                >
                    Manual Entry
                </button>
            </div>

            {/* Scanner area */}
            {mode === 'scan' && (
                <div className="bg-bg-panel border border-border rounded p-4 mb-4">
                    <div id="qr-reader" ref={scannerRef} className="w-full max-w-sm mx-auto" />
                    <p className="text-[11px] text-text-muted text-center mt-2">
                        Point camera at the dispatch QR code
                    </p>
                </div>
            )}

            {/* Manual input */}
            {mode === 'manual' && (
                <div className="bg-bg-panel border border-border rounded p-4 mb-4">
                    <label className="block text-[11px] font-medium text-text-secondary mb-1">
                        Shipment ID
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={manualId}
                            onChange={(e) => setManualId(e.target.value)}
                            placeholder="e.g. SHP-20260217-0001"
                            className="form-input flex-1"
                            onKeyDown={(e) => e.key === 'Enter' && handleLookup(manualId)}
                        />
                        <button
                            onClick={() => handleLookup(manualId)}
                            className="btn-primary text-xs"
                        >
                            Lookup
                        </button>
                    </div>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="bg-danger/10 border border-danger/30 rounded p-3 mb-4">
                    <p className="text-xs text-danger">{error}</p>
                </div>
            )}

            {/* Confirmed banner */}
            {confirmed && (
                <div className="bg-accent/10 border border-accent/30 rounded p-3 mb-4">
                    <p className="text-xs text-accent font-medium">Receipt confirmed successfully.</p>
                </div>
            )}

            {/* Scanned shipment details */}
            {scannedShipment && (
                <div className="bg-bg-panel border border-border rounded">
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                            Shipment Details
                        </h3>
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${scannedShipment.status === 'received'
                                ? 'bg-accent/15 text-accent'
                                : 'bg-warning/15 text-warning'
                            }`}>
                            {scannedShipment.status === 'received' ? 'Received' : 'Pending'}
                        </span>
                    </div>

                    <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                            <DetailItem label="Shipment ID" value={scannedShipment.id} mono />
                            <DetailItem label="Farm" value={scannedShipment.farmName} />
                            <DetailItem label="Date" value={scannedShipment.date} />
                            <DetailItem label="Flock" value={scannedShipment.flockName} />
                            <DetailItem label="To Unit" value={scannedShipment.toUnitName} />
                            <DetailItem label="Total Eggs" value={scannedShipment.totalEggs.toLocaleString()} />
                        </div>

                        {/* Egg breakdown */}
                        <div className="border-t border-border pt-3">
                            <h4 className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Egg Breakdown</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {EGG_CATEGORIES.map(({ key, label }) => (
                                    <div key={key} className="text-xs">
                                        <span className="text-text-muted">{label}: </span>
                                        <span className="text-text-primary font-medium">
                                            {scannedShipment.eggs[key].toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Driver details */}
                        <div className="border-t border-border pt-3">
                            <h4 className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Logistics</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <DetailItem label="DC No" value={scannedShipment.manualDcNo || 'N/A'} />
                                <DetailItem label="Vehicle" value={scannedShipment.vehicleNumber} />
                                <DetailItem label="Driver" value={scannedShipment.driverName} />
                                <DetailItem label="Supervisor" value={scannedShipment.supervisorName} />
                            </div>
                        </div>

                        {/* Confirm button */}
                        {scannedShipment.status !== 'received' && (
                            <div className="border-t border-border pt-3">
                                <button onClick={handleConfirmReceipt} className="btn-primary w-full text-xs">
                                    Confirm Receipt
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function DetailItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
    return (
        <div>
            <div className="text-[10px] text-text-muted uppercase tracking-wider">{label}</div>
            <div className={`text-xs text-text-primary mt-0.5 ${mono ? 'font-mono' : ''}`}>{value}</div>
        </div>
    );
}

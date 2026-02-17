import { useParams, useNavigate } from 'react-router-dom';
import { useShipmentStore } from '../store/shipmentStore';
import { EGG_CATEGORIES, STATUS_LABELS } from '../types/shipment';

const TIMELINE_STEPS = [
    { key: 'createdAt', label: 'Created at Farm', description: 'Shipment data entered by farm operator' },
    { key: 'qrGeneratedAt', label: 'QR Code Generated', description: 'Dispatch QR code created and ready' },
    { key: 'scannedAt', label: 'Inward Scanned', description: 'QR code scanned at receiving unit' },
    { key: 'receivedAt', label: 'Receipt Confirmed', description: 'Shipment confirmed and recorded' },
] as const;

export default function ShipmentTimeline() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const shipment = useShipmentStore((s) => s.getShipment(id || ''));

    if (!shipment) {
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-bg-panel border border-border rounded p-8 text-center">
                    <p className="text-sm text-text-muted mb-3">Shipment not found.</p>
                    <button onClick={() => navigate('/')} className="btn-secondary text-xs">
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            {/* Back button */}
            <button
                onClick={() => navigate('/')}
                className="flex items-center gap-1 text-xs text-text-muted hover:text-text-primary transition-colors mb-4"
            >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 3L5 7l4 4" />
                </svg>
                Back
            </button>

            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-text-primary">{shipment.id}</h2>
                    <p className="text-xs text-text-muted mt-0.5">{shipment.farmName} — {shipment.date}</p>
                </div>
                <span className={`inline-block px-2.5 py-1 rounded text-[11px] font-medium ${shipment.status === 'received'
                        ? 'bg-accent/15 text-accent'
                        : shipment.status === 'scanned'
                            ? 'bg-warning/15 text-warning'
                            : 'bg-info/15 text-info'
                    }`}>
                    {STATUS_LABELS[shipment.status]}
                </span>
            </div>

            {/* Shipment details */}
            <div className="bg-bg-panel border border-border rounded p-4 mb-6">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                    Shipment Details
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                    <DetailItem label="Flock" value={shipment.flockName} />
                    <DetailItem label="To Unit" value={shipment.toUnitName} />
                    <DetailItem label="Total Eggs" value={shipment.totalEggs.toLocaleString()} />
                    <DetailItem label="DC No" value={shipment.manualDcNo || 'N/A'} />
                    <DetailItem label="Vehicle" value={shipment.vehicleNumber} />
                    <DetailItem label="Driver" value={shipment.driverName} />
                    <DetailItem label="Supervisor" value={shipment.supervisorName} />
                </div>

                {/* Egg breakdown */}
                <div className="border-t border-border pt-3">
                    <h4 className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Egg Breakdown</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {EGG_CATEGORIES.map(({ key, label }) => (
                            <div key={key} className="text-xs">
                                <span className="text-text-muted">{label}: </span>
                                <span className="text-text-primary font-medium">
                                    {shipment.eggs[key].toLocaleString()}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="bg-bg-panel border border-border rounded p-4">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4">
                    Shipment Timeline
                </h3>
                <div className="relative ml-3">
                    {/* Vertical line */}
                    <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />

                    {TIMELINE_STEPS.map((step, index) => {
                        const timestamp = shipment.timestamps[step.key];
                        const isCompleted = !!timestamp;
                        const isLast = index === TIMELINE_STEPS.length - 1;

                        return (
                            <div key={step.key} className={`relative pl-6 ${isLast ? '' : 'pb-6'}`}>
                                {/* Dot */}
                                <div
                                    className={`absolute left-0 top-1 w-2 h-2 rounded-full -translate-x-1/2 ${isCompleted ? 'bg-accent' : 'bg-border'
                                        }`}
                                />

                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <span className={`text-xs font-medium ${isCompleted ? 'text-text-primary' : 'text-text-muted'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-text-muted mt-0.5">{step.description}</p>
                                    {timestamp && (
                                        <p className="text-[10px] text-text-secondary mt-1 font-mono">
                                            {new Date(timestamp).toLocaleString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div className="text-[10px] text-text-muted uppercase tracking-wider">{label}</div>
            <div className="text-xs text-text-primary mt-0.5">{value}</div>
        </div>
    );
}

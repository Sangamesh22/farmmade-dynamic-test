import { useShipmentStore } from '../store/shipmentStore';
import { useNavigate } from 'react-router-dom';
import ShipmentTable from './ShipmentTable';
import ExcelExportButton from './ExcelExportButton';

export default function Dashboard() {
    const shipments = useShipmentStore((s) => s.shipments);
    const navigate = useNavigate();

    const today = new Date().toISOString().slice(0, 10);
    const todayShipments = shipments.filter((s) => s.date === today);
    const pending = shipments.filter((s) => s.status === 'dispatched' || s.status === 'scanned');
    const totalEggsToday = todayShipments.reduce((sum, s) => sum + s.totalEggs, 0);
    const totalEggsAll = shipments.reduce((sum, s) => sum + s.totalEggs, 0);
    const activeFarms = new Set(todayShipments.map((s) => s.farmName)).size;
    const receivedToday = todayShipments.filter((s) => s.status === 'received').length;

    const cards = [
        {
            label: 'Shipments Today',
            value: todayShipments.length,
            sub: `${shipments.length} total`,
            color: 'text-text-primary',
            iconBg: 'bg-info/10',
            iconColor: 'text-info',
            icon: TruckIcon,
        },
        {
            label: 'Pending Receipts',
            value: pending.length,
            sub: `${receivedToday} received today`,
            color: pending.length > 0 ? 'text-warning' : 'text-text-primary',
            iconBg: 'bg-warning/10',
            iconColor: 'text-warning',
            icon: ClockIcon,
        },
        {
            label: 'Eggs Dispatched',
            value: totalEggsToday.toLocaleString(),
            sub: `${totalEggsAll.toLocaleString()} all time`,
            color: 'text-text-primary',
            iconBg: 'bg-accent/10',
            iconColor: 'text-accent',
            icon: BoxIcon,
        },
        {
            label: 'Farms Active',
            value: activeFarms,
            sub: '9 registered',
            color: 'text-text-primary',
            iconBg: 'bg-info/10',
            iconColor: 'text-info',
            icon: FarmIcon,
        },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* Header row */}
            <div className="flex items-center justify-between mb-5 shrink-0">
                <div>
                    <p className="text-[11px] text-text-muted uppercase tracking-widest">Overview</p>
                </div>
                <div className="flex items-center gap-2">
                    <ExcelExportButton />
                    <button
                        onClick={() => navigate('/shipment/new')}
                        className="btn-primary text-xs"
                    >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1.5">
                            <line x1="7" y1="2" x2="7" y2="12" />
                            <line x1="2" y1="7" x2="12" y2="7" />
                        </svg>
                        New Shipment
                    </button>
                </div>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5 shrink-0">
                {cards.map((c) => {
                    const Icon = c.icon;
                    return (
                        <div
                            key={c.label}
                            className="bg-bg-panel border border-border rounded-sm p-5 flex items-start justify-between"
                        >
                            <div>
                                <div className="text-[11px] text-text-muted uppercase tracking-wider font-medium mb-2">
                                    {c.label}
                                </div>
                                <div className={`text-2xl font-bold ${c.color} leading-none`}>
                                    {c.value}
                                </div>
                                <div className="text-[10px] text-text-muted mt-1.5">{c.sub}</div>
                            </div>
                            <div className={`w-9 h-9 rounded-sm ${c.iconBg} flex items-center justify-center shrink-0`}>
                                <Icon className={c.iconColor} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Shipment table — fills remaining space */}
            <div className="bg-bg-panel border border-border rounded-sm flex flex-col flex-1 min-h-0">
                <div className="flex items-center justify-between px-5 py-3 border-b border-border shrink-0">
                    <div className="flex items-center gap-3">
                        <h3 className="text-[12px] font-semibold text-text-primary uppercase tracking-wider">
                            Shipment Records
                        </h3>
                        <span className="text-[10px] text-text-muted bg-bg-primary px-2 py-0.5 rounded-sm">
                            {shipments.length} entries
                        </span>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <ShipmentTable shipments={shipments} />
                </div>
            </div>
        </div>
    );
}

/* Card icons */
function TruckIcon({ className }: { className?: string }) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <path d="M1.5 3h10v8.5h-10z" />
            <path d="M11.5 6.5H14l2.5 3v2h-5z" />
            <circle cx="4.5" cy="13" r="1.5" />
            <circle cx="14" cy="13" r="1.5" />
        </svg>
    );
}

function ClockIcon({ className }: { className?: string }) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <circle cx="9" cy="9" r="7" />
            <path d="M9 5v4l2.5 1.5" />
        </svg>
    );
}

function BoxIcon({ className }: { className?: string }) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <path d="M2.5 5.5L9 2l6.5 3.5V12.5L9 16l-6.5-3.5z" />
            <path d="M2.5 5.5L9 9m0 0v7m0-7l6.5-3.5" />
        </svg>
    );
}

function FarmIcon({ className }: { className?: string }) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <path d="M2 16V8l7-6 7 6v8H2z" />
            <rect x="7" y="11" width="4" height="5" />
        </svg>
    );
}

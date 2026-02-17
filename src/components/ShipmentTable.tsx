import { useNavigate } from 'react-router-dom';
import type { Shipment, ShipmentStatus } from '../types/shipment';

interface ShipmentTableProps {
    shipments: Shipment[];
}

const STATUS_STYLES: Record<ShipmentStatus, { bg: string; text: string; dot: string }> = {
    draft: { bg: 'bg-text-muted/8', text: 'text-text-muted', dot: 'bg-text-muted' },
    dispatched: { bg: 'bg-info/8', text: 'text-info', dot: 'bg-info' },
    scanned: { bg: 'bg-warning/8', text: 'text-warning', dot: 'bg-warning' },
    received: { bg: 'bg-accent/8', text: 'text-accent', dot: 'bg-accent' },
};

const STATUS_LABELS: Record<ShipmentStatus, string> = {
    draft: 'Draft',
    dispatched: 'Dispatched',
    scanned: 'Scanned',
    received: 'Received',
};

export default function ShipmentTable({ shipments }: ShipmentTableProps) {
    const navigate = useNavigate();

    if (shipments.length === 0) {
        return (
            <div className="p-12 text-center">
                <div className="text-text-muted text-sm">No shipments recorded yet.</div>
                <div className="text-text-muted text-[11px] mt-1">Create your first shipment to get started.</div>
            </div>
        );
    }

    return (
        <table className="w-full text-[13px]">
            <thead className="sticky top-0 z-10">
                <tr className="bg-bg-panel border-b border-border">
                    <th className="text-left pl-5 pr-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px] w-[200px]">
                        Shipment ID
                    </th>
                    <th className="text-left px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px]">
                        Farm
                    </th>
                    <th className="text-left px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px]">
                        Flock
                    </th>
                    <th className="text-left px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px] hidden md:table-cell">
                        Date
                    </th>
                    <th className="text-left px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px] hidden lg:table-cell">
                        Vehicle
                    </th>
                    <th className="text-right px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px]">
                        Total Eggs
                    </th>
                    <th className="text-left px-3 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px] w-[120px]">
                        Status
                    </th>
                    <th className="text-right pl-3 pr-5 py-3 text-text-muted font-medium uppercase tracking-wider text-[10px] w-[80px]">
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody>
                {shipments.map((s, i) => {
                    const st = STATUS_STYLES[s.status];
                    return (
                        <tr
                            key={s.id}
                            className={`border-b border-border/40 hover:bg-bg-panel-hover transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-bg-panel' : 'bg-bg-primary/30'
                                }`}
                            onClick={() => navigate(`/shipment/${s.id}`)}
                        >
                            <td className="pl-5 pr-3 py-3.5 font-mono text-[12px] text-accent font-medium">{s.id}</td>
                            <td className="px-3 py-3.5 text-text-primary font-medium">{s.farmName}</td>
                            <td className="px-3 py-3.5 text-text-secondary">{s.flockName}</td>
                            <td className="px-3 py-3.5 text-text-secondary hidden md:table-cell">{s.date}</td>
                            <td className="px-3 py-3.5 text-text-secondary hidden lg:table-cell font-mono text-[12px]">{s.vehicleNumber}</td>
                            <td className="px-3 py-3.5 text-right text-text-primary font-semibold tabular-nums">
                                {s.totalEggs.toLocaleString()}
                            </td>
                            <td className="px-3 py-3.5">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-medium ${st.bg} ${st.text}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                    {STATUS_LABELS[s.status]}
                                </span>
                            </td>
                            <td className="pl-3 pr-5 py-3.5 text-right">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/shipment/${s.id}`);
                                    }}
                                    className="text-[11px] text-accent hover:text-accent-hover font-medium transition-colors px-2 py-1 rounded-sm hover:bg-accent/8"
                                >
                                    View
                                </button>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}

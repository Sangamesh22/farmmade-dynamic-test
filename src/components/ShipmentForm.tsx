import { useState } from 'react';
import { useShipmentStore } from '../store/shipmentStore';
import { FARM_NAMES, EGG_CATEGORIES } from '../types/shipment';
import type { EggQuantities } from '../types/shipment';
import QRModal from './QRModal';

const INITIAL_EGGS: EggQuantities = {
    goodEgg: 0,
    tableEgg: 0,
    secondTable: 0,
    jumboEgg: 0,
    crackEgg: 0,
    dirtyEgg: 0,
    pulletEgg: 0,
};

export default function ShipmentForm() {
    const createShipment = useShipmentStore((s) => s.createShipment);

    const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
    const [farmName, setFarmName] = useState('');
    const [flockName, setFlockName] = useState('');
    const [toUnitName, setToUnitName] = useState('');
    const [eggs, setEggs] = useState<EggQuantities>({ ...INITIAL_EGGS });
    const [manualDcNo, setManualDcNo] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [driverName, setDriverName] = useState('');
    const [supervisorName, setSupervisorName] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [modalShipment, setModalShipment] = useState<ReturnType<typeof createShipment> | null>(null);

    function validate(): boolean {
        const e: Record<string, string> = {};
        if (!farmName) e.farmName = 'Required';
        if (!flockName.trim()) e.flockName = 'Required';
        if (!toUnitName.trim()) e.toUnitName = 'Required';
        if (!driverName.trim()) e.driverName = 'Required';
        if (!supervisorName.trim()) e.supervisorName = 'Required';
        if (!vehicleNumber.trim()) e.vehicleNumber = 'Required';
        const totalEggs = Object.values(eggs).reduce((a, b) => a + b, 0);
        if (totalEggs <= 0) e.eggs = 'At least one egg quantity required';
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function handleSubmit() {
        if (!validate()) return;
        const shipment = createShipment({
            date,
            farmName,
            flockName,
            toUnitName,
            eggs,
            manualDcNo,
            vehicleNumber,
            driverName,
            supervisorName,
        });
        setModalShipment(shipment);
    }

    function handleReset() {
        setFarmName('');
        setFlockName('');
        setToUnitName('');
        setEggs({ ...INITIAL_EGGS });
        setManualDcNo('');
        setVehicleNumber('');
        setDriverName('');
        setSupervisorName('');
        setErrors({});
    }

    function updateEgg(key: keyof EggQuantities, value: string) {
        const num = parseInt(value) || 0;
        setEggs((prev) => ({ ...prev, [key]: Math.max(0, num) }));
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-text-primary">DP Unit – Egg Transfer</h2>
                <p className="text-xs text-text-muted mt-1">Create a new shipment and generate dispatch QR code</p>
            </div>

            <div className="space-y-6">
                {/* Shipment Metadata */}
                <FieldSection title="Shipment Metadata">
                    <FieldRow>
                        <Field label="Title" className="col-span-2">
                            <input
                                type="text"
                                value="DP Unit – Egg Transfer"
                                readOnly
                                className="form-input bg-bg-primary/50 text-text-muted cursor-not-allowed"
                            />
                        </Field>
                        <Field label="Date">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="form-input"
                            />
                        </Field>
                    </FieldRow>
                    <FieldRow>
                        <Field label="Farm Name" error={errors.farmName}>
                            <select
                                value={farmName}
                                onChange={(e) => setFarmName(e.target.value)}
                                className={`form-input ${!farmName ? 'text-text-muted' : ''}`}
                            >
                                <option value="">Select Farm</option>
                                {FARM_NAMES.map((f) => (
                                    <option key={f} value={f}>{f}</option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Flock Name" error={errors.flockName}>
                            <input
                                type="text"
                                value={flockName}
                                onChange={(e) => setFlockName(e.target.value)}
                                placeholder="e.g. Flock A-12"
                                className="form-input"
                            />
                        </Field>
                        <Field label="To Unit Name" error={errors.toUnitName}>
                            <input
                                type="text"
                                value={toUnitName}
                                onChange={(e) => setToUnitName(e.target.value)}
                                placeholder="e.g. Cold Storage Unit 1"
                                className="form-input"
                            />
                        </Field>
                    </FieldRow>
                </FieldSection>

                {/* Egg Quantities */}
                <FieldSection title="Egg Quantity Inputs">
                    {errors.eggs && (
                        <p className="text-danger text-xs mb-2">{errors.eggs}</p>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {EGG_CATEGORIES.map(({ key, label }) => (
                            <Field key={key} label={label}>
                                <input
                                    type="number"
                                    min="0"
                                    value={eggs[key] || ''}
                                    onChange={(e) => updateEgg(key, e.target.value)}
                                    placeholder="0"
                                    className="form-input"
                                />
                            </Field>
                        ))}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <span className="text-xs text-text-muted">Total:</span>
                        <span className="text-sm font-semibold text-text-primary">
                            {Object.values(eggs).reduce((a, b) => a + b, 0).toLocaleString()}
                        </span>
                    </div>
                </FieldSection>

                {/* Logistics */}
                <FieldSection title="Logistics">
                    <FieldRow>
                        <Field label="Manual DC No">
                            <input
                                type="text"
                                value={manualDcNo}
                                onChange={(e) => setManualDcNo(e.target.value)}
                                placeholder="e.g. DC-0451"
                                className="form-input"
                            />
                        </Field>
                        <Field label="Vehicle Number" error={errors.vehicleNumber}>
                            <input
                                type="text"
                                value={vehicleNumber}
                                onChange={(e) => setVehicleNumber(e.target.value)}
                                placeholder="e.g. KA-01-AB-1234"
                                className="form-input"
                            />
                        </Field>
                    </FieldRow>
                    <FieldRow>
                        <Field label="Driver Name" error={errors.driverName}>
                            <input
                                type="text"
                                value={driverName}
                                onChange={(e) => setDriverName(e.target.value)}
                                placeholder="Driver name"
                                className="form-input"
                            />
                        </Field>
                        <Field label="Supervisor Name" error={errors.supervisorName}>
                            <input
                                type="text"
                                value={supervisorName}
                                onChange={(e) => setSupervisorName(e.target.value)}
                                placeholder="Supervisor name"
                                className="form-input"
                            />
                        </Field>
                    </FieldRow>
                </FieldSection>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                    <button
                        onClick={handleSubmit}
                        className="btn-primary"
                    >
                        Generate Shipment QR
                    </button>
                    <button
                        onClick={handleReset}
                        className="btn-secondary"
                    >
                        Save Draft
                    </button>
                </div>
            </div>

            {/* QR Modal */}
            {modalShipment && (
                <QRModal
                    shipment={modalShipment}
                    onClose={() => {
                        setModalShipment(null);
                        handleReset();
                    }}
                />
            )}
        </div>
    );
}

/* Sub-components */

function FieldSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="bg-bg-panel border border-border rounded p-4">
            <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                {title}
            </h3>
            {children}
        </div>
    );
}

function FieldRow({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3 last:mb-0">
            {children}
        </div>
    );
}

function Field({
    label,
    error,
    children,
    className = '',
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={className}>
            <label className="block text-[11px] font-medium text-text-secondary mb-1">{label}</label>
            {children}
            {error && <p className="text-danger text-[10px] mt-0.5">{error}</p>}
        </div>
    );
}

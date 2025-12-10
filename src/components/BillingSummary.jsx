import React, { useEffect } from 'react';
import { Calculator } from 'lucide-react';

const BillingSummary = ({ packagePrice, discount, amountPaid, onUpdate }) => {
    const TAX_RATE = 0.18;

    useEffect(() => {
        const subtotal = packagePrice || 0;
        const tax = subtotal * TAX_RATE;
        const final = Math.max(0, subtotal + tax - (discount || 0));

        // Validation: Amount Paid cannot exceed Final Amount
        let paid = amountPaid || 0;
        if (paid > final) {
            paid = final;
        }

        const balance = Math.max(0, final - paid);

        onUpdate({
            subtotal,
            tax,
            finalAmount: final,
            balance,
            amountPaid: paid
        });
    }, [packagePrice, discount, amountPaid]);

    return (
        <div className="space-y-4 mt-6 bg-white/5 p-4 rounded-xl border border-white/10">
            <h2 className="text-xl font-semibold text-green-300 mb-4 border-b border-white/10 pb-2 flex items-center gap-2">
                <Calculator className="h-5 w-5" /> Billing Summary
            </h2>

            <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>₹{packagePrice || 0}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                    <span>Tax (18% GST)</span>
                    <span>₹{((packagePrice || 0) * TAX_RATE).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-300">
                    <span>Discount</span>
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500">- ₹</span>
                        <input
                            type="number"
                            value={discount}
                            onChange={(e) => onUpdate({ discount: parseFloat(e.target.value) || 0 })}
                            className="w-20 bg-black/20 border border-white/10 rounded px-2 py-1 text-right text-white focus:outline-none focus:ring-1 focus:ring-green-500"
                            placeholder="0"
                            min="0"
                        />
                    </div>
                </div>
                <div className="border-t border-white/10 pt-2 mt-2 flex justify-between text-lg font-bold text-white">
                    <span>Final Amount</span>
                    <span>₹{Math.max(0, ((packagePrice || 0) * 1.18) - (discount || 0)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-300 mt-2">
                    <span>Advance Amount</span>
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500">₹</span>
                        <input
                            type="number"
                            value={amountPaid}
                            onChange={(e) => {
                                let val = parseFloat(e.target.value) || 0;
                                const maxAllowed = Math.max(0, (packagePrice * 1.18) - discount);
                                if (val > maxAllowed) val = maxAllowed;
                                onUpdate({ amountPaid: val });
                            }}
                            className="w-20 bg-black/20 border border-white/10 rounded px-2 py-1 text-right text-white focus:outline-none focus:ring-1 focus:ring-green-500"
                            placeholder="0"
                            min="0"
                        />
                    </div>
                </div>
                <div className="flex justify-between items-center text-yellow-300 font-semibold mt-2 border-t border-white/10 pt-2">
                    <span>Balance Due</span>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-500/70">₹</span>
                        <input
                            type="number"
                            value={Math.max(0, (((packagePrice || 0) * 1.18) - (discount || 0)) - (amountPaid || 0)).toFixed(2)}
                            onChange={(e) => {
                                let newBalance = parseFloat(e.target.value) || 0;
                                const total = Math.max(0, (packagePrice * 1.18) - discount);
                                if (newBalance > total) newBalance = total;
                                const newPaid = Math.max(0, total - newBalance);
                                onUpdate({ amountPaid: newPaid });
                            }}
                            className="w-24 bg-black/20 border border-white/10 rounded px-2 py-1 text-right text-yellow-300 focus:outline-none focus:ring-1 focus:ring-yellow-500"
                            placeholder="0.00"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BillingSummary;

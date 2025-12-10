import React from 'react';
import { Package } from 'lucide-react';

const PACKAGES = [
    { id: 'basic', name: 'Basic Package', price: 1999 },
    { id: 'standard', name: 'Standard Package', price: 3999 },
    { id: 'premium', name: 'Premium Package', price: 6999 },
    { id: 'custom', name: 'Custom Package', price: 0 },
];

const PackageSelector = ({ selectedPackage, onSelect }) => {
    const handleChange = (e) => {
        const pkgId = e.target.value;
        const pkg = PACKAGES.find(p => p.id === pkgId);
        onSelect(pkg || null);
    };

    return (
        <div className="space-y-4 mt-6">
            <h2 className="text-xl font-semibold text-purple-300 mb-4 border-b border-white/10 pb-2">Package Selection</h2>

            <div className="relative">
                <label className="block text-sm text-gray-400 mb-1">Select Package</label>
                <div className="relative">
                    <Package className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                    <select
                        value={selectedPackage?.id || ''}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
                    >
                        <option value="" className="bg-gray-800 text-gray-400">-- Select a Package --</option>
                        {PACKAGES.map((pkg) => (
                            <option key={pkg.id} value={pkg.id} className="bg-gray-800 text-white">
                                {pkg.name} - {pkg.id === 'custom' ? 'Enter Amount' : `₹${pkg.price}`}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                </div>
            </div>

            {selectedPackage?.id === 'custom' && (
                <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description / Name</label>
                        <input
                            type="text"
                            value={selectedPackage.name === 'Custom Package' ? '' : selectedPackage.name}
                            onChange={(e) => onSelect({ ...selectedPackage, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Enter description (e.g. Wedding Photography)"
                            autoFocus
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-gray-500">₹</span>
                            <input
                                type="number"
                                value={selectedPackage.price === 0 ? '' : selectedPackage.price}
                                onChange={(e) => onSelect({ ...selectedPackage, price: parseFloat(e.target.value) || 0 })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-8 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PackageSelector;

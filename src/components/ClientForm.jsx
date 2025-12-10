import React from 'react';
import { User, Phone, Mail, MapPin } from 'lucide-react';

const ClientForm = ({ data, onChange }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Validation Logic
        if (name === 'phone') {
            // Allow only numbers, spaces, +, -
            if (!/^[0-9+\-\s]*$/.test(value)) return;
        }

        onChange(name, value);
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold text-blue-300 mb-4 border-b border-white/10 pb-2">Client Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <label className="block text-sm text-gray-400 mb-1">Client Name *</label>
                    <div className="relative">
                        <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                        <input
                            type="text"
                            name="name"
                            maxLength={20}
                            value={data.name}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                </div>

                <div className="relative">
                    <label className="block text-sm text-gray-400 mb-1">Phone Number *</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                        <input
                            type="tel"
                            name="phone"
                            maxLength={15}
                            value={data.phone}

                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="+91 98765 43210"
                            required
                        />
                    </div>
                </div>

                <div className="relative">
                    <label className="block text-sm text-gray-400 mb-1">Email (Optional)</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                        <input
                            type="email"
                            maxLength={30}
                            name="email"
                            value={data.email}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="john@example.com"
                        />
                    </div>
                </div>

                <div className="relative md:col-span-2">
                    <label className="block text-sm text-gray-400 mb-1">Address (Optional)</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                        <textarea
                            name="address"
                            maxLength={300}
                            value={data.address}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="123, Main Street, City"
                            rows="2"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientForm;

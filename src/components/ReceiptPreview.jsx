import React, { forwardRef } from 'react';

const ReceiptPreview = forwardRef(({ data, packageDetails, billing, invoiceNum }, ref) => {
    const date = new Date().toLocaleDateString('en-GB', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });

    // Calculate due date (e.g., 1 month later)
    const dueDateObj = new Date();
    dueDateObj.setMonth(dueDateObj.getMonth() + 1);
    const dueDate = dueDateObj.toLocaleDateString('en-GB', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });

    return (
        <div className="mt-8 w-full flex justify-center">
            <div className="w-full max-w-[800px]">
                <h3 className="text-lg font-semibold text-white mb-4">Receipt Preview</h3>

                <div
                    ref={ref}
                    className="w-full relative flex flex-col shadow-2xl font-sans text-black bg-white"
                    style={{
                        aspectRatio: '210/297', // A4 Ratio
                        padding: '0',
                    }}
                >
                    {/* Header Section */}
                    <div className="p-8 pb-2">
                        <div className="flex items-start gap-4">
                            <h1 className="text-6xl font-bold text-[#d10a82] tracking-tighter leading-none">
                                MS
                            </h1>
                            <div className="mt-1">
                                <h2 className="text-2xl font-bold text-[#d10a82] uppercase mb-1">
                                    DIGITAL & PRINTING
                                </h2>
                                <div className="text-xs font-bold text-black leading-snug">
                                    <p>Sannathi St, Natchiyar Kovil, Kumbakonam, Tamil Nadu, 612 602</p>
                                    <p>Mobile: 8300773710, 6381758008</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pink Separator */}
                    <div className="h-2 bg-[#d10a82] w-full mb-0"></div>

                    {/* Meta Bar */}
                    <div className="bg-gray-300 py-2 px-8 flex justify-between items-center text-xs font-bold uppercase border-b border-gray-400">
                        <div>BILL NO: {invoiceNum}</div>
                        <div>INVOICE DATE: {date}</div>
                        <div>DUE DATE: {dueDate}</div>
                    </div>

                    {/* Bill To Section */}
                    <div className="p-8 py-6">
                        <h3 className="text-sm font-normal text-gray-600 uppercase mb-1">BILL TO</h3>
                        <h2 className="text-xl font-bold uppercase">{data.name || 'CLIENT NAME'}</h2>
                        <p className="text-sm font-bold">Mobile: {data.phone || ''}</p>
                        {data.address && <p className="text-xs mt-1 max-w-xs">{data.address}</p>}
                    </div>

                    {/* Items Table */}
                    <div className="mx-8 mb-4">
                        {/* Table Header */}
                        <div className="flex justify-between border-y-2 border-black py-2 mb-2 text-sm font-bold uppercase">
                            <div className="w-[40%]">ITEMS</div>
                            <div className="w-[20%] text-center">QTY</div>
                            <div className="w-[20%] text-center">RATE</div>
                            <div className="w-[20%] text-right">AMOUNT</div>
                        </div>

                        {/* Table Row */}
                        <div className="flex justify-between text-xs font-bold uppercase mb-8">
                            <div className="w-[40%]">
                                <p>{packageDetails?.name || 'SERVICE NAME'}</p>
                                <p className="text-[10px] mt-1 text-gray-600">Professional Service</p>
                            </div>
                            <div className="w-[20%] text-center">1 NUMBERS</div>
                            <div className="w-[20%] text-center">
                                {/* Rate logic: If discount exists, maybe show original price? For now just price */}
                                {packageDetails?.price || 0}
                            </div>
                            <div className="w-[20%] text-right">{packageDetails?.price || 0}</div>
                        </div>
                    </div>

                    {/* Spacer */}
                    <div className="flex-grow"></div>

                    {/* Footer / Totals Section */}
                    <div className="mx-8 mb-12">
                        {/* Full Width Separator Line */}
                        <div className="h-0.5 bg-[#d10a82] w-full mb-6"></div>

                        <div className="flex items-start justify-between">
                            {/* Left Side: Terms */}
                            <div className="w-[55%] pr-8">
                                <h4 className="text-[10px] font-bold uppercase mb-2 text-gray-500 tracking-wider">Terms and Conditions</h4>
                                <ol className="list-decimal list-inside text-[9px] font-bold leading-relaxed text-gray-800 space-y-1">
                                    <li>Goods once sold will not be taken back or exchanged.</li>
                                    <li>All disputes are subject to Kumbakonam jurisdiction only.</li>
                                    <li>Payment is due upon receipt of invoice.</li>
                                </ol>
                            </div>

                            {/* Right Side: Calculations */}
                            <div className="w-[40%]">
                                <div className="space-y-2 pb-4 mb-2">
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-gray-600">SUBTOTAL</span>
                                        <span>Rs {(billing.subtotal || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-gray-600">GST (18%)</span>
                                        <span>Rs {(billing.tax || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-gray-600">Advance Paid</span>
                                        <span>Rs 0</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-gray-600">Received Amount</span>
                                        <span>Rs {(billing.amountPaid || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                </div>

                                {/* Balance Amount (Highlighted) instead of Grand Total */}
                                <div className="border-y-2 border-[#d10a82] py-2 mb-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-bold uppercase text-[#d10a82]">Balance Amount</span>
                                        <span className="text-xl font-bold text-[#d10a82]">Rs {(billing.balance || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Signature Area */}
                    <div className="mx-8 mb-8 flex justify-end">
                        <div className="text-center">
                            {/* Placeholder for Signature Image */}
                            <div className="h-12 w-32 mx-auto mb-2 relative">
                                {/* We can use a simple SVG path to fake a signature or leave blank */}
                                <svg viewBox="0 0 100 50" className="w-full h-full opacity-60">
                                    <path d="M10,40 Q30,10 50,30 T90,20" fill="none" stroke="black" strokeWidth="2" />
                                </svg>
                            </div>
                            <p className="text-[10px] font-bold uppercase">AUTHORISED SIGNATORY FOR</p>
                            <p className="text-[10px] font-bold uppercase">MS DIGITAL & PRINTING</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

ReceiptPreview.displayName = 'ReceiptPreview';

export default ReceiptPreview;

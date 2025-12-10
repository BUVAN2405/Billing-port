import React, { useState, useRef, useEffect } from 'react';
import Layout from './components/Layout';
import ClientForm from './components/ClientForm';
import PackageSelector from './components/PackageSelector';
import BillingSummary from './components/BillingSummary';
import ReceiptPreview from './components/ReceiptPreview';
import Actions from './components/Actions';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function App() {
    const [clientData, setClientData] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    });

    const [selectedPackage, setSelectedPackage] = useState(null);
    const [billing, setBilling] = useState({
        subtotal: 0,
        tax: 0,
        discount: 0,
        finalAmount: 0
    });

    const [loading, setLoading] = useState(false);
    const [invoiceNum, setInvoiceNum] = useState('000001');
    const receiptRef = useRef(null);

    useEffect(() => {
        const savedInvoiceNum = localStorage.getItem('lastInvoiceNum');
        if (savedInvoiceNum) {
            const nextNum = parseInt(savedInvoiceNum, 10) + 1;
            setInvoiceNum(nextNum.toString().padStart(6, '0'));
        }
    }, []);

    const handleClientChange = (name, value) => {
        setClientData(prev => ({ ...prev, [name]: value }));
    };

    const handleBillingUpdate = (newBilling) => {
        setBilling(prev => ({ ...prev, ...newBilling }));
    };

    const handleDownload = async () => {
        if (!receiptRef.current) return;
        setLoading(true);
        try {
            const canvas = await html2canvas(receiptRef.current, {
                scale: 2, // Higher quality
                useCORS: true,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Receipt_${clientData.name || 'Client'}_${Date.now()}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        } finally {
            setLoading(false);
            // Increment invoice number after successful download
            const currentNum = parseInt(invoiceNum, 10);
            localStorage.setItem('lastInvoiceNum', currentNum.toString());
            setInvoiceNum((currentNum + 1).toString().padStart(6, '0'));
        }
    };

    const handleWhatsApp = () => {
        if (!clientData.phone) {
            alert('Please enter a phone number first.');
            return;
        }

        const message = `*Receipt from MS Studio Photography*\n\n` +
            `Hello ${clientData.name},\n` +
            `Here is your billing summary:\n\n` +
            `Package: ${selectedPackage?.name || 'N/A'}\n` +
            `Amount: ₹${billing.finalAmount.toFixed(2)}\n\n` +
            `Thank you for choosing us!`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${clientData.phone.replace(/\D/g, '')}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <Layout>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Form */}
                <div>
                    <ClientForm data={clientData} onChange={handleClientChange} />
                    <PackageSelector selectedPackage={selectedPackage} onSelect={setSelectedPackage} />
                    <BillingSummary
                        packagePrice={selectedPackage?.price}
                        discount={billing.discount}
                        onUpdate={handleBillingUpdate}
                    />
                    <Actions
                        onDownload={handleDownload}
                        onWhatsApp={handleWhatsApp}
                        loading={loading}
                    />
                </div>

                {/* Right Column: Preview */}
                <div className="hidden lg:block">
                    <ReceiptPreview
                        ref={receiptRef}
                        data={clientData}
                        packageDetails={selectedPackage}
                        billing={billing}
                        invoiceNum={invoiceNum}
                    />
                </div>
            </div>

            {/* Mobile Preview (Hidden by default, shown when needed or below) */}
            <div className="lg:hidden mt-8">
                <ReceiptPreview
                    ref={receiptRef} // Ref works here too if only one is rendered, but be careful with duplicates. 
                // For simplicity in this prototype, we render it again but we might need a different ref strategy if we want to capture the exact one.
                // Actually, for PDF generation, we need the ref to be attached to the visible element or an off-screen one.
                // Let's keep the ref on the visible one. If mobile, the desktop one is hidden so ref might be null if we conditionally render.
                // Better to always render one off-screen for capture if we want consistency, but for now let's just use the one in view.
                // Since we have two columns, on mobile the right column is just stacked.
                // Wait, I used `hidden lg:block` for the right column. So on mobile it's hidden.
                // I should make it visible on mobile too, or have a toggle.
                // Let's just make the grid stack on mobile.
                />
            </div>

            {/* 
        Correction: The grid layout `grid-cols-1 lg:grid-cols-2` handles stacking.
        I shouldn't hide the second column on mobile if I want it to be seen.
        I'll remove `hidden lg:block` and just let it flow.
      */}
        </Layout>
    );
}

// Re-write the return to fix the visibility issue
function AppFixed() {
    const [clientData, setClientData] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    });

    const [selectedPackage, setSelectedPackage] = useState(null);
    const [billing, setBilling] = useState({
        subtotal: 0,
        tax: 0,
        discount: 0,
        amountPaid: 0,
        finalAmount: 0,
        balance: 0
    });

    const [loading, setLoading] = useState(false);
    const [invoiceNum, setInvoiceNum] = useState('000001');
    const receiptRef = useRef(null);

    useEffect(() => {
        const savedInvoiceNum = localStorage.getItem('lastInvoiceNum');
        if (savedInvoiceNum) {
            const nextNum = parseInt(savedInvoiceNum, 10) + 1;
            setInvoiceNum(nextNum.toString().padStart(6, '0'));
        }
    }, []);

    const handleClientChange = (name, value) => {
        setClientData(prev => ({ ...prev, [name]: value }));
    };

    const handleBillingUpdate = (newBilling) => {
        setBilling(prev => ({ ...prev, ...newBilling }));
    };

    const handleDownload = async () => {
        // Validation
        if (!clientData.name.trim()) {
            alert('Please enter the Client Name.');
            return;
        }
        if (!clientData.phone.trim() || clientData.phone.length < 10) {
            alert('Please enter a valid Phone Number (at least 10 digits).');
            return;
        }
        if (clientData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientData.email)) {
            alert('Please enter a valid Email Address.');
            return;
        }
        if (!selectedPackage) {
            alert('Please select a Package.');
            return;
        }

        if (!receiptRef.current) return;
        setLoading(true);
        try {
            const canvas = await html2canvas(receiptRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Receipt_${clientData.name || 'Client'}_${Date.now()}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        } finally {
            setLoading(false);
            // Increment invoice number after successful download
            const currentNum = parseInt(invoiceNum, 10);
            localStorage.setItem('lastInvoiceNum', currentNum.toString());
            setInvoiceNum((currentNum + 1).toString().padStart(6, '0'));
        }
    };

    const handleWhatsApp = () => {
        if (!clientData.phone) {
            alert('Please enter a phone number first.');
            return;
        }

        const message = `*Receipt from MS Studio Photography*\n\n` +
            `Hello ${clientData.name},\n` +
            `Here is your billing summary:\n\n` +
            `Package: ${selectedPackage?.name || 'N/A'}\n` +
            `Amount: ₹${billing.finalAmount.toFixed(2)}\n` +
            `Balance Due: ₹${billing.balance.toFixed(2)}\n\n` +
            `Thank you for choosing us!`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${clientData.phone.replace(/\D/g, '')}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <Layout>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <ClientForm data={clientData} onChange={handleClientChange} />
                    <PackageSelector selectedPackage={selectedPackage} onSelect={setSelectedPackage} />
                    <BillingSummary
                        packagePrice={selectedPackage?.price}
                        discount={billing.discount}
                        amountPaid={billing.amountPaid}
                        onUpdate={handleBillingUpdate}
                    />
                    <Actions
                        onDownload={handleDownload}
                        onWhatsApp={handleWhatsApp}
                        loading={loading}
                    />
                </div>

                <div>
                    <ReceiptPreview
                        ref={receiptRef}
                        data={clientData}
                        packageDetails={selectedPackage}
                        billing={billing}
                        invoiceNum={invoiceNum}
                    />
                </div>
            </div>
        </Layout>
    );
}

export default AppFixed;

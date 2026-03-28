import React, { useState } from 'react';
import { Camera, FileSpreadsheet, Upload, ScanLine, Table, ArrowRight, Download } from 'lucide-react';

const PaperDigitizer = () => {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 2000);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Camera className="text-indigo-600" size={32} />
            Paper-Digitizer
          </h1>
          <p className="text-gray-500 mt-1">Convert handwritten field logs to digital spreadsheets via Vision AI.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[600px]">
        {/* Upload / Image Area */}
        <div className="lg:w-1/2 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-8 relative overflow-hidden">
          {!scanned && !scanning ? (
            <div className="text-center">
              <Upload size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-700">Upload Clipboard Photo</h3>
              <p className="text-sm text-gray-500 mb-6">Supports JPG, PNG, and PDF</p>
              <button onClick={handleScan} className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-indigo-700">
                Simulate Upload & Scan
              </button>
            </div>
          ) : scanning ? (
             <div className="text-center text-indigo-600">
               <ScanLine size={48} className="mx-auto mb-4 animate-bounce" />
               <h3 className="text-lg font-bold">Extracting Handwriting...</h3>
             </div>
          ) : (
             <div className="w-full h-full flex flex-col items-center justify-center">
               <div className="w-full h-64 bg-white shadow-lg border border-gray-200 p-6 font-serif text-gray-600 italic relative" style={{backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '100% 2rem'}}>
                 <div className="absolute inset-0 border-2 border-green-400 opacity-50 bg-green-400/10"></div>
                 1. Tents needed at South Camp - Qty: 40 <br/><br/>
                 2. Cholera outbreak suspected Sector B <br/><br/>
                 3. Need generator fuel ASAP
               </div>
             </div>
          )}
        </div>

        {/* Extracted Data Table */}
        <div className="lg:w-1/2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <h2 className="font-semibold text-gray-800 flex items-center gap-2">
               <Table size={18} className="text-green-600" /> Extracted Data
             </h2>
             <button disabled={!scanned} className={`px-4 py-1.5 rounded text-sm font-bold flex items-center gap-2 ${scanned ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-400'}`}>
               <Download size={16} /> Export CSV
             </button>
          </div>
          <div className="flex-1 p-0 overflow-hidden">
             {scanned ? (
               <table className="w-full text-left text-sm text-gray-600">
                 <thead className="bg-gray-50 border-b border-gray-200 text-gray-700">
                   <tr>
                     <th className="p-4 font-semibold">Priority</th>
                     <th className="p-4 font-semibold">Resource/Issue</th>
                     <th className="p-4 font-semibold">Location</th>
                     <th className="p-4 font-semibold">Qty</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                   <tr className="hover:bg-gray-50">
                     <td className="p-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-bold">Medium</span></td>
                     <td className="p-4 font-medium text-gray-900">Tents</td>
                     <td className="p-4">South Camp</td>
                     <td className="p-4">40</td>
                   </tr>
                   <tr className="hover:bg-gray-50 bg-red-50/30">
                     <td className="p-4"><span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-bold">High</span></td>
                     <td className="p-4 font-medium text-red-600">Cholera Outbreak</td>
                     <td className="p-4">Sector B</td>
                     <td className="p-4">N/A</td>
                   </tr>
                   <tr className="hover:bg-gray-50">
                     <td className="p-4"><span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-bold">High</span></td>
                     <td className="p-4 font-medium text-gray-900">Generator Fuel</td>
                     <td className="p-4">Unknown</td>
                     <td className="p-4">ASAP</td>
                   </tr>
                 </tbody>
               </table>
             ) : (
               <div className="h-full flex items-center justify-center text-gray-400">
                 <FileSpreadsheet size={32} className="mr-2 opacity-50" /> Waiting for scan...
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaperDigitizer;
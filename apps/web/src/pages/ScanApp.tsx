import { useState } from "react";
import { ScanForm } from "../components/ScanForm";
import { ScanResults } from "../components/ScanResults";

export default function ScanApp() {
  const [scan, setScan] = useState(null);

  const handleScanUpdated = (scanData: any) => {
    setScan(scanData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Website Scanner</h1>

      <ScanForm />

      <div className="mt-6">
        {scan && <ScanResults scan={scan} onScanUpdated={handleScanUpdated} />}
      </div>
    </div>
  );
}

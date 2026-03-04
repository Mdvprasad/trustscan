import { ScanForm } from "../components/ScanForm";
import { ScanResults } from "../components/ScanResults";

export default function ScanPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Website Scanner</h1>

      <ScanForm />

      <div className="mt-6">
        <ScanResults />
      </div>
    </div>
  );
}

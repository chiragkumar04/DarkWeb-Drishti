import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

const PII_CATEGORIES = [
  { key: 'aadhaar_numbers', label: 'Aadhaar Numbers', severity: 'CRITICAL' },
  { key: 'pan_numbers', label: 'PAN Numbers', severity: 'CRITICAL' },
  { key: 'phone_numbers', label: 'Phone Numbers', severity: 'HIGH' },
  { key: 'bank_accounts', label: 'Bank Accounts', severity: 'CRITICAL' },
  { key: 'upi_ids', label: 'UPI IDs', severity: 'HIGH' },
  { key: 'email_addresses', label: 'Email Addresses', severity: 'MEDIUM' },
  { key: 'names', label: 'Names', severity: 'MEDIUM' },
  { key: 'addresses', label: 'Addresses', severity: 'HIGH' },
  { key: 'other', label: 'Other PII', severity: 'MEDIUM' }
];

function SeverityIcon({ severity }) {
  if (severity === 'CRITICAL') return <ShieldAlert className="w-4 h-4 text-red-400" />;
  if (severity === 'HIGH') return <AlertTriangle className="w-4 h-4 text-orange-400" />;
  return <ShieldCheck className="w-4 h-4 text-yellow-400" />;
}

export default function PiiTable({ piiFound }) {
  if (!piiFound) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-800/50">
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Category</th>
            <th className="text-center py-3 px-4 text-gray-400 font-medium">Count</th>
            <th className="text-center py-3 px-4 text-gray-400 font-medium">Risk</th>
          </tr>
        </thead>
        <tbody>
          {PII_CATEGORIES.map(cat => {
            const items = piiFound[cat.key] || [];
            if (items.length === 0) return null;
            return (
              <tr key={cat.key} className="border-t border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                <td className="py-3 px-4 text-gray-200 font-medium">{cat.label}</td>
                <td className="py-3 px-4 text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-800 text-gray-200 font-bold">
                    {items.length}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="inline-flex items-center gap-1.5">
                    <SeverityIcon severity={cat.severity} />
                    <span className={`text-xs font-semibold ${cat.severity === 'CRITICAL' ? 'text-red-400' : cat.severity === 'HIGH' ? 'text-orange-400' : 'text-yellow-400'}`}>
                      {cat.severity}
                    </span>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

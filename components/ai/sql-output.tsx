'use client';

interface SQLOutputProps {
  data: Record<string, unknown>[];
}

export function SQLOutput({ data }: SQLOutputProps) {
  if (!data || data.length === 0) {
    return <p className="text-slate-400 text-sm italic mt-2">No results found.</p>;
  }

  const headers = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 mt-3">
      <table className="min-w-full divide-y divide-slate-700 bg-slate-900 text-sm">
        <thead className="bg-slate-800">
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-400"
              >
                {h.replace(/_/g, ' ')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-slate-800/50 transition-colors">
              {headers.map((h) => (
                <td key={h} className="px-4 py-2 text-slate-300 max-w-xs truncate">
                  {row[h] === null ? (
                    <span className="text-slate-600 italic">—</span>
                  ) : typeof row[h] === 'object' ? (
                    JSON.stringify(row[h])
                  ) : (
                    String(row[h])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-4 py-2 bg-slate-800/50 text-xs text-slate-500 border-t border-slate-700">
        {data.length} row{data.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

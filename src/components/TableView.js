import React from 'react';

export default function TableView({ columns, rows }) {
  return (
    <div className="overflow-auto">
      <table className="min-w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-600">
            {columns.map((c, i) => <th key={i} className="px-3 py-2 text-left text-sm">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t dark:border-gray-600">
              {r.map((cell, j) => <td key={j} className="px-3 py-2 text-sm">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Table({ columns, data, emptyMessage = 'No data found' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-700">
            {columns.map(col => (
              <th key={col.key} className={`table-head px-4 py-3 text-left ${col.className || ''}`}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
          {data.length === 0 ? (
            <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-slate-400 text-sm">{emptyMessage}</td></tr>
          ) : data.map((row, i) => (
            <tr key={row.id || i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              {columns.map(col => (
                <td key={col.key} className={`px-4 py-3.5 text-sm text-slate-700 dark:text-slate-300 ${col.className || ''}`}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

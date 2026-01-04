import { useMemo } from 'react'
import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper()

export default function PixTable({ data = [] }) {
  const columns = useMemo(() => [
    columnHelper.accessor('createdAt', {
      header: 'Data',
      cell: info => {
        const date = new Date(info.getValue())
        return (
          <div className="flex flex-col min-w-[100px]">
            <span className="font-medium text-slate-800">{date.toLocaleDateString('pt-BR')}</span>
            <span className="text-xs text-slate-500">{date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        )
      }
    }),
    columnHelper.accessor('amount', {
      header: 'Valor',
      cell: info => (
        <span className="font-bold text-green-600 whitespace-nowrap">
          {Number(info.getValue()).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
        </span>
      )
    }),
    columnHelper.accessor('description', {
      header: 'Descrição',
      cell: info => <span className="text-slate-700">{info.getValue() || '-'}</span>
    }),
    columnHelper.accessor('pixKey', {
      header: 'Chave PIX',
      cell: info => (
        <div className="flex items-center gap-2">
          <code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono text-slate-700 truncate max-w-[150px] sm:max-w-none">
            {info.getValue()}
          </code>
          <button 
            onClick={() => navigator.clipboard.writeText(info.getValue())}
            className="text-slate-400 hover:text-sky-600 transition-colors flex-shrink-0"
            title="Copiar chave"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      )
    })
  ], [])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <div className="inline-block min-w-full align-middle">
        <table className="min-w-full table-auto">
          <thead className="bg-slate-50 border-b-2 border-slate-200">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} className="text-left p-3 sm:p-4 text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-wide whitespace-nowrap">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="p-3 sm:p-4 text-xs sm:text-sm">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

import { useMemo } from 'react'
import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper()

export default function PixTable({ data = [] }) {
  const columns = useMemo(() => [
    columnHelper.accessor('createdAt', {
      header: 'Data',
      cell: info => new Date(info.getValue()).toLocaleString()
    }),
    columnHelper.accessor('amount', {
      header: 'Valor',
      cell: info => `R$ ${Number(info.getValue()).toFixed(2)}`
    }),
    columnHelper.accessor('description', {
      header: 'Descrição'
    }),
    columnHelper.accessor('pixKey', {
      header: 'Chave PIX'
    })
  ], [])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className="overflow-auto">
      <table className="min-w-full table-auto">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} className="text-left p-2 text-sm text-slate-600">{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-t">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="p-2 text-sm">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

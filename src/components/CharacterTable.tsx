import React from "react";
import { useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { Character } from "../api/rickMortyApi";

type Props = {
  data: Character[];
  onRowClick: (id: number) => void;
};

const CharacterTable: React.FC<Props> = ({ data, onRowClick }) => {
  const columns = React.useMemo<ColumnDef<Character>[]>(
    () => [
      {
        accessorKey: "image",
        header: "Avatar",
        cell: (info) => <img src={info.getValue() as string} width={50} height={50} style={{ borderRadius: 6 }} />,
      },
      { accessorKey: "name", header: "Name" },
      { accessorKey: "species", header: "Species" },
      { accessorKey: "gender", header: "Gender" },
      { accessorKey: "status", header: "Status" },
    ],
    []
  );

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((header) => (
              <th key={header.id} style={{ padding: 8, borderBottom: "1px solid #ddd", textAlign: "left" }}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            onClick={() => onRowClick(row.original.id)}
            style={{ cursor: "pointer", borderBottom: "1px solid #eee" }}
          >
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} style={{ padding: 8 }}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CharacterTable;

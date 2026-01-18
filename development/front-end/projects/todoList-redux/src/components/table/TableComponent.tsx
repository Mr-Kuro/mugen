import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

export type TableHeaderProps = {
  gridDisposition: string;
  items: string[];
};

export type TableRowsProps = {
  ceil: (string | number | React.ReactNode)[];
}[];

export type TableProps = {
  title: string;
  tableHeaders: TableHeaderProps;
  tableRows: TableRowsProps;
  children?: React.ReactNode;
};

export const TableComponent = ({
  title,
  tableHeaders,
  tableRows,
  children,
}: TableProps) => {
  return (
    <>
      <Table className="order-collapse border border-slate-500 m-4 w-10/12 m-auto">
        <TableCaption className=" text-center	">
          <h2>{title}</h2>
        </TableCaption>
        <TableHeader>
          <TableRow
            className="grid"
            style={{
              gridTemplateColumns: tableHeaders.gridDisposition,
            }}
          >
            {tableHeaders.items.map((header, index) => (
              <TableHead className="p-0" key={index}>
                {header[0].toUpperCase() + header.slice(1)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableRows.map(({ ceil }, index) => (
            <TableRow
              style={{
                display: "grid",
                gridTemplateColumns: tableHeaders.gridDisposition,
              }}
              key={`row-${index}`}
            >
              {ceil.map((value, index) => (
                <TableCell
                  style={{
                    textAlign: "start",
                  }}
                  key={`cell-${index}`}
                >
                  {value}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {children}
    </>
  );
};

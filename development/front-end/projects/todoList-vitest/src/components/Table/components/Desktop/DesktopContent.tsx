import {
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { TableProps } from "../../types";

export const DesktopContent = ({
  tableHeaders,
  tableRows,
}: Pick<TableProps, "tableHeaders" | "tableRows">) => {
  return (
    <div
      aria-label="wrapper results content"
      data-testId="wrapper-desktop-content"
    >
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
    </div>
  );
};

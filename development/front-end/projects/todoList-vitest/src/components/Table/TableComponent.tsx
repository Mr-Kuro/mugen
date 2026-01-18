import { Table, TableCaption } from "../ui/table";

import { useIsMobile } from "@/utils";
import { DesktopContent, MobileContent } from "./components/";
import { TableProps } from "./types";

export const TableComponent = ({
  title,
  tableHeaders,
  tableRows,
  children,
}: TableProps) => {
  const isMobile = useIsMobile();

  const tableBorder = isMobile ? "" : "border border-slate-500";
  return (
    <>
      <Table className={`border-collapse ${tableBorder} w-11/12 m-auto`}>
        <TableCaption className=" text-center	mt-4 mb-8">
          <h2 className="text-">{title}</h2>
        </TableCaption>

        {isMobile ? (
          <MobileContent tableHeaders={tableHeaders} tableRows={tableRows} />
        ) : (
          <DesktopContent tableHeaders={tableHeaders} tableRows={tableRows} />
        )}
      </Table>
      {children}
    </>
  );
};

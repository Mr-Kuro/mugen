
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

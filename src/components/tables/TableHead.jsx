import { useContext } from "react";
import { TableContext } from "../../contexts";

/**
 * @breif Render a table head with columns values
 * @returns {thead}
 */
const TableHead = () => {
  const { columns } = useContext(TableContext);
  return (
    <thead className="border-b bg-gray-100">
      <tr>
        {columns.map((column) => (
          <th
            className="px-6 py-4 text-left text-sm font-semibold text-gray-600"
            key={column.path || column.key}
          >
            {column.label}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHead;

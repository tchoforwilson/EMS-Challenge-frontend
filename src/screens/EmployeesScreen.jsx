import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "../components/common/Spinner";
import { Table, TableHead, TableBody } from "../components/tables";
import { getEmployees } from "../services/employee.service";
import { TableContext } from "../contexts";

const headers = [
  { label: "Name", path: "name" },
  { label: "Email", path: "email" },
  { label: "Department", path: "department" },
  { label: "Job Title", path: "title" },
  { label: "Phone", path: "phone_number" },
];

const EmployeesScreen = () => {
  /**
   * States
   */
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] = useState("all");

  const [sortField, setSortField] = useState("name");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  /**
   * Fetch employees
   */
  useEffect(() => {
  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const data = await getEmployees();

      setEmployees(data.data.rows || []);
    } catch (err) {
      setError(err.message || "Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  fetchEmployees();
}, []);

  /**
   * Unique departments
   */
  const departments = useMemo(() => {
    return [...new Set(employees.map((employee) => employee.department))];
  }, [employees]);

  /**
   * Filter + search + sort
   */
  const filteredEmployees = useMemo(() => {
    let data = [...employees];

    // search
    if (search) {
      data = data.filter(
        (employee) =>
          employee.name?.toLowerCase().includes(search.toLowerCase()) ||
          employee.email?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // filter
    if (departmentFilter !== "all") {
      data = data.filter(
        (employee) => employee.department === departmentFilter,
      );
    }

    // sorting
    data.sort((a, b) =>
      String(a[sortField] || "")
        .toLowerCase()
        .localeCompare(String(b[sortField] || "").toLowerCase()),
    );

    return data;
  }, [employees, search, departmentFilter, sortField]);

  /**
   * Pagination
   */
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  /**
   * Loading State
   */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  /**
   * Error State
   */
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Employees</h1>

          <p className="text-sm text-gray-500">
            Manage employees and timesheets
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/employees/new"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            New Employee
          </Link>

          <Link
            to="/timesheets"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Timesheets
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {/* Search */}
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        {/* Sort */}
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="name" key="name">
            Sort by Name
          </option>

          <option value="email" key="email">Sort by Email</option>

          <option value="department" key="department">Sort by Department</option>
        </select>

        {/* Filter */}
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="all">All Departments</option>

          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
        <TableContext.Provider value={{ data: paginatedEmployees, columns: headers }}>
          <Table className="min-w-full">
          <TableHead columns={headers} />

          <TableBody data={paginatedEmployees} columns={headers} />
        </Table>
        </TableContext.Provider>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default EmployeesScreen;

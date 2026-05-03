import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import * as Yup from "yup";

import { getEmployees } from "../services/employee.service";
import {
  createTimesheet,
  getTimesheetById,
  updateTimesheet,
} from "../services/timesheet.service";

import {
  FormContainer,
  FormField,
  FormSelect,
  FormTextArea,
} from "../components/forms";
import { SubmitButton } from "../components/buttons";

const validationSchema = Yup.object({
  employeeId: Yup.string().required("Employee is required"),
  startTime: Yup.date().required("Start time is required"),
  endTime: Yup.date()
    .required("End time is required")
    .min(Yup.ref("startTime"), "End time must be after start time"),
  workDone: Yup.string().required("Work summary is required"),
});

const TimeSheetScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [timesheet, setTimesheet] = useState({
    employeeId: "",
    startTime: "",
    endTime: "",
    workDone: "",
  });

  /**
   * Submit
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // 🔁 Normalize to backend format
      const payload = {
        employeeId: values.employeeId,
        startTime: values.startTime,
        endTime: values.endTime,
        workDone: values.workDone,
      };

      if (isEdit) {
        await updateTimesheet(id, payload);
      } else {
        await createTimesheet(payload);
      }

      navigate("/timesheets");
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Fetch data
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const empData = await getEmployees();
        setEmployees(empData.data.employees || []);

        if (isEdit) {
          const tsData = await getTimesheetById(id);
          const ts = tsData.data;

          setTimesheet({
            employeeId: ts.employeeId || "",
            startTime: ts.startTime?.slice(0, 16) || "",
            endTime: ts.endTime?.slice(0, 16) || "",
            workDone: ts.workDone || "",
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, isEdit]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">
            {isEdit ? "Update Timesheet" : "Create Timesheet"}
          </h1>

          <div className="flex gap-2">
            <Link to="/employees" className="rounded-lg border px-3 py-1 text-sm">
              Employees
            </Link>
            <Link to="/timesheets" className="rounded-lg border px-3 py-1 text-sm">
              Timesheets
            </Link>
          </div>
        </div>

        {/* FORM */}
        <FormContainer
          initialValues={timesheet}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ isSubmitting }) => (
            <div className="space-y-5">
              <FormSelect
                label="Employee"
                name="employeeId"
                items={employees.map((emp) => ({
                  value: emp.id,
                  label: emp.name,
                }))}
              />

              <FormField
                label="Start Time"
                type="datetime-local"
                name="startTime"
              />

              <FormField
                label="End Time"
                type="datetime-local"
                name="endTime"
              />

              <FormTextArea
                label="Work Summary"
                name="workDone"
              />

              <SubmitButton
                name={isEdit ? "Update" : "Create"}
                isSubmitting={isSubmitting}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
              />
            </div>
          )}
        </FormContainer>
      </div>
    </div>
  );
};

export default TimeSheetScreen;
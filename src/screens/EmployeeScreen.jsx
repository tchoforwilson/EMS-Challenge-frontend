import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { FormContainer, FormField, FormSelect } from "../components/forms";
import { SubmitButton } from "../components/buttons";
import Spinner from "../components/common/Spinner";

/**
 * Validation Schema
 */
const validationSchema = Yup.object({
  // Personal
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: Yup.string().required("Phone number is required"),
  dateOfBirth: Yup.date()
    .required("Date of birth is required")
    .test("is-adult", "Employee must be at least 18 years old", (value) => {
      if (!value) return false;

      const today = new Date();

      const birthDate = new Date(value);

      let age = today.getFullYear() - birthDate.getFullYear();

      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }

      return age >= 18;
    }),

  // Professional
  title: Yup.string().required("Job title is required"),
  department: Yup.string().required("Department is required"),
  salary: Yup.number()
    .required("Salary is required")
    .min(50000, "Salary must be above minimum wage"),
  startDate: Yup.date().required("Start date is required"),

  // Document
  documentType: Yup.string().required("Document type is required"),
});

const EmployeeScreen = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  /**
   * Detect update mode
   */
  const isEditMode = Boolean(id);

  /**
   * States
   */
  const [loading, setLoading] = useState(false);

  const [initialValues, setInitialValues] = useState({
    // Personal
    name: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",

    // Professional
    title: "",
    department: "",
    salary: "",
    startDate: "",

    // Document
    documentType: "",

    // Files
    photo: null,
    document: null,
  });

  /**
   * Fetch employee when editing
   */
  useEffect(() => {
    const fetchEmployee = async () => {
      if (!isEditMode) return;

      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:9000/api/v1/employees/${id}`,
        );

        const data = await response.json();

        const employee = data.data.employee;

        setInitialValues({
          name: employee.name || "",
          email: employee.email || "",
          phoneNumber: employee.phoneNumber || "",
          dateOfBirth: employee.dateOfBirth?.split("T")[0] || "",

          title: employee.profession?.title || "",
          department: employee.profession?.department || "",
          salary: employee.profession?.salary || "",
          startDate: employee.profession?.startDate?.split("T")[0] || "",
          documentType: employee.document?.documentType || "",

          photo: null,
          document: null,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id, isEditMode]);

  /**
   * Submit Handler
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        formData.append(key, values[key]);
      });

      const url = isEditMode
        ? `http://localhost:9000/api/v1/employees/${id}`
        : "http://localhost:9000/api/v1/employees";

      const method = isEditMode ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to save employee");
      }

      navigate("/employees");
    } catch (error) {
      console.error(error);
      alert("Failed to save employee");
    } finally {
      setSubmitting(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isEditMode ? "Update Employee" : "Create Employee"}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage employee information
            </p>
          </div>

          <Link
            to="/employees"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Employees
          </Link>
        </div>

        <FormContainer
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <form className="grid gap-6">
            <FormField
              name="name"
              label="Name"
              placeholder="Enter employee name"
            />
            <FormField
              name="email"
              label="Email"
              type="email"
              placeholder="Enter employee email"
            />
            <FormField
              name="phoneNumber"
              label="Phone Number"
              placeholder="Enter phone number"
              type="tel"
            />
            <FormField name="dateOfBirth" label="Date of Birth" type="date" />
            <FormField
              name="title"
              label="Job Title"
              placeholder="Enter job title"
            />
            <FormField
              name="department"
              label="Department"
              placeholder="Enter department"
            />
            <FormField
              name="salary"
              label="Salary"
              type="number"
              placeholder="Enter salary"
            />
            <FormField name="startDate" label="Start Date" type="date" />
            <FormSelect
              name="documentType"
              label="Document Type"
              options={[
                { value: "passport", label: "Passport" },
                { value: "id", label: "National ID" },
                { value: "cv", label: "CV" },
                { value: "driverLicense", label: "Driver License" },
              ]}
            />
            <div className="mt-8 flex justify-end gap-4">
              <Link
                to="/employees"
                className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </Link>
              <SubmitButton
                name={
                  loading ? (
                    <Spinner />
                  ) : isEditMode ? (
                    "Update Employee"
                  ) : (
                    "Create Employee"
                  )
                }
                loading={loading}
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              />
            </div>
          </form>
        </FormContainer>
      </div>
    </div>
  );
};

export default EmployeeScreen;

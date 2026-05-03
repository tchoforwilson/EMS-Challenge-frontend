import { useEffect } from "react";
import { useFormikContext } from "formik";
import _ from "lodash";

import FormErrorMessage from "./FormErrorMessage";
import { AppSelect } from "../inputs";

const CONST_ZERO = 0;

const FormSelect = ({ label, name, items = [] }) => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();

  const fieldValue = _.get(values, name);

  const initialValue = items.length > CONST_ZERO ? items[CONST_ZERO] : "";

  const value = fieldValue || initialValue;

  const handleChange = (e) => {
    setFieldValue(name, e.target.value);
  };

  useEffect(() => {
    if (items.length > CONST_ZERO && !fieldValue) {
      setFieldValue(name, initialValue);
    }
  }, [fieldValue, items, name, setFieldValue, initialValue]);

  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <AppSelect
        name={name}
        items={items}
        value={value}
        onChange={handleChange}
        onBlur={() => setFieldTouched(name, true)}
        className="
          block
          w-full
          rounded-lg
          border
          border-gray-300
          bg-white
          px-4
          py-3
          text-sm
          text-gray-700
          shadow-sm
          outline-none
          transition
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-200
        "
      />

      <FormErrorMessage
        error={_.get(errors, name)}
        visible={_.get(touched, name)}
      />
    </div>
  );
};

export default FormSelect;

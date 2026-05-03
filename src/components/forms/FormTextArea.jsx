import { useFormikContext } from "formik";
import _ from "lodash";

import { AppTextArea } from "../inputs";
import FormErrorMessage from "./FormErrorMessage";

/**
 * @breif Render a form group text area field
 * @param {String} label Field label
 * @param {String} name  Field name
 * @param {String} placeholder Field placeholder
 * @returns {JSX}
 */
const FormTextArea = ({ label, name, placeholder }) => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();

  return (
    <div className="form-floating form__group">
      <AppTextArea
        name={name}
        value={_.get(values, name)}
        placeholder={placeholder}
        onChange={(e) => setFieldValue(name, e.target.value)}
        onBlur={() => setFieldTouched(name)}
        className="form-control form__input form__textarea"
      />
      <label className="form__label" htmlFor={name}>
        {label}
      </label>
      <FormErrorMessage
        error={_.get(errors, name)}
        visible={_.get(touched, name)}
      />
    </div>
  );
};

export default FormTextArea;

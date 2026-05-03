import { useFormikContext } from "formik";
import FormErrorMessage from "./FormErrorMessage";
import { AppInput } from "../inputs";

/**
 *@breif Display an input group form field
 * @param {String} label Form field label
 * @param {String} name Form field name
 * @param {String} placeholder Form field placeholder
 * @param {String} type Form field type
 * @returns {JSX}
 */
const FormField = ({ name, label, placeholder, type }) => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();
  return (
    <div className="form__group">
      <label htmlFor={name} className="form__label">
        {label}
      </label>
      <div className="form__input-group">
        <AppInput
          name={name}
          id={name}
          placeholder={placeholder}
          type={type}
          value={values[name]}
          onChange={(e) => setFieldValue(name, e.target.value)}
          onBlur={() => setFieldTouched(name)}
          className="form__input"
          autoComplete="off"
        />
      </div>
      <FormErrorMessage error={errors[name]} visible={touched[name]} />
    </div>
  );
};

export default FormField;

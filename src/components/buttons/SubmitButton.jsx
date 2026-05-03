import Spinner from "../common/Spinner";
import { useFormikContext } from "formik";

/**
 * @brief A simple submit button
 * @param {String} name -> Name of button
 * @param {Boolean} loading -> Loading spinner
 * @param {Any} otherProps -> Other properties
 * @return {JSX}
 */
const SubmitButton = ({ name, loading, ...otherProps }) => {
  const { handleSubmit } = useFormikContext();
  return (
    <button
      disabled={loading}
      type="submit"
      {...otherProps}
      onClick={handleSubmit}
    >
      {loading ? <Spinner /> : name}
    </button>
  );
};

export default SubmitButton;

const Spinner = () => {
  return (
    <span
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-solid border-current border-r-transparent text-orange-500"
      role="status"
      aria-hidden="true"
    ></span>
  );
};

export default Spinner;

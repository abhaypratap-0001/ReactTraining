import { useFormik } from "formik";
import { useEffect } from "react";
import * as Yup from "yup";
import type { SearchValues } from "../../types/SeacrhValues";
import "./jobForm.css";
import useDebounce from "../../hooks/useDebounce";
interface JobSearchFormProps {
  onSearch: (values: SearchValues) => void;
}
const validationSchema = Yup.object({
  role: Yup.string().matches(
    /^[a-zA-Z\s]+$/,
    "Role should contain only letters",
  ),

  location: Yup.string().matches(
    /^[a-zA-Z\s]+$/,
    "Location should contain only letters",
  ),

  exp: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .min(0, "Experience cannot be negative"),
  salary: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .min(0, "Salary cannot be negative"),
});

export function JobSearchForm({ onSearch }: JobSearchFormProps) {
  const formik = useFormik<SearchValues>({
    initialValues: {
      role: "",
      location: "",
      exp: "",
      salary: "",
    },
    validationSchema,
    onSubmit: () => {},
  });

  const debouncedValues = useDebounce(formik.values, 600);
  useEffect(() => {
    if (formik.isValid) {
      onSearch(debouncedValues);
    }
  }, [debouncedValues, formik.isValid, onSearch]);

  return (
    <form className="Form" onSubmit={formik.handleSubmit}>
      <div>
        <label>Job Role</label>

        <input
          name="role"
          value={formik.values.role}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.role && formik.errors.role && (
          <p>{formik.errors.role}</p>
        )}
      </div>

      <div>
        <label>Location</label>

        <input
          name="location"
          value={formik.values.location}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.location && formik.errors.location && (
          <p>{formik.errors.location}</p>
        )}
      </div>

      <div>
        <label>Experience</label>

        <input
          type="number"
          name="exp"
          value={formik.values.exp}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.exp && formik.errors.exp && <p>{formik.errors.exp}</p>}
      </div>

      <div>
        <label>Minimum Salary (LPA)</label>

        <input
          type="number"
          name="salary"
          value={formik.values.salary}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.salary && formik.errors.salary && (
          <p>{formik.errors.salary}</p>
        )}
      </div>

      <button type="submit">Search Jobs</button>
    </form>
  );
}

export default JobSearchForm;

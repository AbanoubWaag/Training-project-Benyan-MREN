import { useState, useEffect } from "react";
import { useDraft } from "../../../context/DraftContext";

function FormDashboard({ section = "users", title = "User" }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const { setDraft, setTyping } = useDraft();

  useEffect(() => {
    const hasValue = Object.values(form).some((v) => v.trim() !== "");
    setDraft(section, hasValue);
    setTyping(section, form.email.trim() !== "" || form.password.trim() !== "");
  }, [form, section]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="container">
      <form>
        <div className="form-group">
          <label htmlFor="exampleInputEmail1">Email address</label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="Enter email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <small id="emailHelp" className="form-text text-muted">
            We'll never share your email with anyone else.
          </small>
        </div>
        <div className="form-group">
          <label htmlFor="exampleInputPassword1">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            placeholder="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <div className="form-check">
          <input type="checkbox" className="form-check-input" id="exampleCheck1" />
          <label className="form-check-label" htmlFor="exampleCheck1">
            Check me out
          </label>
        </div>
        <button type="submit" className="btn btn-primary">Add New {title}</button>
      </form>
    </div>
  );
}

export default FormDashboard;

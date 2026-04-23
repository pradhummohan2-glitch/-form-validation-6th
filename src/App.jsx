import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Min 6 characters").required(),
});

export default function App() {
  const [step, setStep] = useState(1);
  const [fileName, setFileName] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    alert("Form Submitted Successfully!");
    console.log(data);
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Multi-Step Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <>
            <input {...register("name")} placeholder="Name" /><br/>
            <p>{errors.name?.message}</p>

            <input {...register("email")} placeholder="Email" /><br/>
            <p>{errors.email?.message}</p>

            <button type="button" onClick={() => setStep(2)}>Next</button>
          </>
        )}

        {step === 2 && (
          <>
            <input type="password" {...register("password")} placeholder="Password" /><br/>
            <p>{errors.password?.message}</p>

            <input type="file" onChange={(e) => setFileName(e.target.files[0]?.name)} />
            <p>{fileName}</p>

            <button type="button" onClick={() => setStep(1)}>Back</button>
            <button type="submit">Submit</button>
          </>
        )}
      </form>
    </div>
  );
}

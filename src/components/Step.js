import React, { useState } from "react";
// import "./Step.css";
import "./../styles/Step.css"

const Step = ({ step, formData, handleChange, nextStep, prevStep, handleSubmit }) => {
  const [errors, setErrors] = useState({ card: "", expiry: "" });

  // Validation for Step 3
  const validateCard = (e) => {
    const { value } = e.target;
    if (value.length !== 12 || isNaN(value)) {
      setErrors((prev) => ({ ...prev, card: "Card number must be 12 digits" }));
    } else {
      setErrors((prev) => ({ ...prev, card: "" }));
    }
    handleChange(e);
  };

  const validateExpiry = (e) => {
    const { value } = e.target;
    const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!regex.test(value)) {
      setErrors((prev) => ({ ...prev, expiry: "Expiry must be in MM/YY format" }));
    } else {
      setErrors((prev) => ({ ...prev, expiry: "" }));
    }
    handleChange(e);
  };

  const canSubmitStep3 = () => step === 3 && errors.card === "" && errors.expiry === "";

  return (
    <div className="step-container">
      {step === 1 && (
        <>
          <label htmlFor="first_name">First Name</label>
          <input id="first_name" value={formData.first_name} onChange={handleChange} />

          <label htmlFor="last_name">Last Name</label>
          <input id="last_name" value={formData.last_name} onChange={handleChange} />
        </>
      )}

      {step === 2 && (
        <>
          <label htmlFor="model">Car Model</label>
          <input id="model" value={formData.model} onChange={handleChange} />

          <label htmlFor="car_price">Car Price</label>
          <input id="car_price" value={formData.car_price} onChange={handleChange} />
        </>
      )}

      {step === 3 && (
        <>
          <label htmlFor="card_info">Card Number</label>
          <input
            id="card_info"
            value={formData.card_info}
            onChange={validateCard}
            placeholder="12 digits"
          />
          {errors.card && <span className="error">{errors.card}</span>}

          <label htmlFor="expiry_date">Expiry Date</label>
          <input
            id="expiry_date"
            value={formData.expiry_date}
            onChange={validateExpiry}
            placeholder="MM/YY"
          />
          {errors.expiry && <span className="error">{errors.expiry}</span>}
        </>
      )}

      <div className="buttons">
        {step > 1 && <button onClick={prevStep}>Previous</button>}
        {step < 3 && <button onClick={nextStep}>Next</button>}
        {step === 3 && (
          <button onClick={handleSubmit} disabled={!canSubmitStep3()}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default Step;

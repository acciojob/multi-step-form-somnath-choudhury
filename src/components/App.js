import React, { useState } from "react";
import "./../styles/App.css"
import Step from "./Step";

const App = () => {
  // State to hold current step
  const [currentStep, setCurrentStep] = useState(1);

  // State to hold form data
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    model: "",
    car_price: "",
    card_info: "",
    expiry_date: "",
  });

  // Handler to update form data
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Handlers to move steps
  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div id="main">
      <h1>Multi-Step Form</h1>
      <form onSubmit={handleSubmit}>
        <Step
          step={currentStep}
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      </form>
    </div>
  );
};

export default App;

import React, { useState } from "react";
import { toast } from "react-toastify";



const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!height || !weight || !gender) {
      toast.error("Please enter your height, weight, and gender to continue.");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    
    if (bmiValue < 18.5) {
      toast.warning(
        "You are underweight. Increasing protein intake and strength training can help you build a healthy weight. Consult a fitness trainer or nutritionist for a proper plan."
      );
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      toast.success(
        "Great job! You have a healthy BMI. Maintain it with balanced nutrition, regular workouts, and good recovery."
      );
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      toast.warning(
        "You are slightly overweight. A structured workout routine and cleaner diet can help you get back on track."
      );
    } else {
      toast.error(
        "Your BMI indicates obesity. Regular exercise, proper nutrition, and professional guidance are strongly recommended."
      );
    }
  };

  return (
    <section className="bmi">
      <h1>BMI CALCULATOR</h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={calculateBMI}>
            <div>
              <label>Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Enter your height"
                required
              />
            </div>

            <div>
              <label>Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Enter your weight"
                required
              />
            </div>

            <div>
              <label>Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <button type="submit">Calculate BMI</button>
          </form>

          {bmi && (
            <p className="bmi-result">
              Your BMI: <strong>{bmi}</strong>
            </p>
          )}
        </div>

        <div className="wrapper">
          <img src="/bmi.jpg" alt="bmiImage" />
        </div>
      </div>
    </section>
  );
};


export default BMICalculator;

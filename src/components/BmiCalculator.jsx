import { useState } from "react";

function BmiCalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault(); // stops the page from reloading

    // replace the comma with a dot, so "70,5" works too
    const w = Number(weight.replace(",", "."));
    const h = Number(height.replace(",", "."));

    // validation
    if (weight.trim() === "" || height.trim() === "") {
      setError("Fill in both fields.");
      setResult(null);
      return;
    }
    if (isNaN(w) || isNaN(h)) {
      setError("Enter valid numbers.");
      setResult(null);
      return;
    }
    if (w < 20 || w > 300) {
      setError("Weight must be between 20 and 300 kg.");
      setResult(null);
      return;
    }
    if (h < 100 || h > 250) {
      setError("Height must be between 100 and 250 cm.");
      setResult(null);
      return;
    }

    // everything is OK, calculate
    const bmi = w / ((h / 100) * (h / 100));

    let category = "";
    if (bmi < 18.5) category = "underweight";
    else if (bmi < 25) category = "normal weight";
    else if (bmi < 30) category = "overweight";
    else category = "obese";

    setError("");
    setResult({ bmi: bmi.toFixed(1), category: category });
  }

  return (
    <div className="bmi">
      <h2>BMI Calculator</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="text"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button type="submit">Calculate</button>
      </form>

      {error && <p className="bmi-error">{error}</p>}

      {result && (
        <p className="bmi-result">
          Your BMI: <strong>{result.bmi}</strong> ({result.category})
        </p>
      )}
    </div>
  );
}

export default BmiCalculator;

import { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [form, setForm] = useState({
    weight: "",
    height: "",
  });

  const [feedback, setFeedback] = useState({
    imc: "",
    classification: "",
    error: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function getClassification(imc) {
    if (imc < 18.5) return "Peso baixo";
    if (imc < 24.9) return "Peso normal";
    if (imc < 29.9) return "Excesso de peso";
    if (imc < 34.9) return "Obesidade Grau 1";
    if (imc < 39.9) return "Obesidade Grau 2";
    return "Obesidade Grau 3";
  }

  function calculateIMC() {
    const weightValue = parseFloat(form.weight.replace(",", "."));
    const heightValue = parseFloat(form.height.replace(",", "."));

    if (!weightValue || !heightValue || weightValue <= 0 || heightValue <= 0) {
      setFeedback({
        imc: "",
        classification: "",
        error: "Digite peso e altura válidos.",
      });
      return;
    }

    const imc = weightValue / (heightValue * heightValue);

    setFeedback({
      imc: imc.toFixed(2),
      classification: getClassification(imc),
      error: "",
    });
  }

  function clearFields() {
    setForm({
      weight: "",
      height: "",
    });

    setFeedback({
      imc: "",
      classification: "",
      error: "",
    });
  }

  return (
    <div className="container">
      <div className="calculator">
        <h1>Calcule seu IMC</h1>

        <input
          type="text"
          name="weight"
          className="input"
          placeholder="Insira seu peso, em kg"
          value={form.weight}
          onChange={handleChange}
        />

        <input
          type="text"
          name="height"
          className="input"
          placeholder="Insira sua altura, em metros"
          value={form.height}
          onChange={handleChange}
        />

        <button type="button" className="btn" onClick={calculateIMC}>
          Calcular
        </button>
      </div>

      <div className="result">
        {feedback.error ? (
          <span className="value">{feedback.error}</span>
        ) : (
          <>
            <span className="value">
              {feedback.imc ? `Seu IMC é ${feedback.imc}` : "Seu IMC aparecerá aqui"}
            </span>
            <span className="value">
              {feedback.classification
                ? `Você está com ${feedback.classification}`
                : "Sua classificação aparecerá aqui"}
            </span>
          </>
        )}

        <button type="button" className="btn" onClick={clearFields}>
          Limpar campos
        </button>
      </div>
    </div>
  );
}

export default Calculator;
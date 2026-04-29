import { useState } from 'react';
import './calculator.css';

function Calculator() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [result, setResult] = useState("");
    const [classification, setClassification] = useState("");

    function calculateIMC() {
        const w = parseFloat(weight.replace(",", "."));
        const h = parseFloat(height.replace(",", "."));

        if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
        setResult("Por favor, insira valores válidos.");
        return;
        }

        const imc = w / (h * h);
        setResult(imc.toFixed(2));

        if (imc < 18.5) {
            setClassification('Peso baixo');
        } else if (imc < 24.9) {
            setClassification('Peso normal');
        } else if (imc < 29.9) {
            setClassification('Excesso de peso');
        } else if (imc < 34.9) {
            setClassification('Obesidade');
        } else if (imc < 39.9) {
            setClassification('Obesidade Grau 2');
        } else {
            setClassification('Obesidade Mórbida');
        }
    }

    function clearFields() {
        setWeight("");
        setHeight("");
        setResult("");
        setClassification("");
    }

    return (
        <div className="container">
            <div className="calculator">
                <h1>Calcule seu IMC</h1>
                <input
                    type="text"
                    id="weight"
                    className="input"
                    placeholder="Insira seu peso, em Kg"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                />
                <input
                    type="text"
                    id="height"
                    className="input"
                    placeholder="Insira sua altura, em metros"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                />
                <button type="button" id="calculate" className="btn" onClick={calculateIMC}>
                    Calcular
                </button>
            </div>

            <div className="result">
                <span id="result" className="value">Seu IMC é {result}</span>
                <span id="classification" className="value">Você está com {classification}</span>
                <button type="button" id="clear" className="btn" onClick={clearFields}>
                    Limpar campos
                </button>
            </div>
        </div>
    );
}

export default Calculator;

"use client"
import { useState } from "react";
import Resultado from "./resultado";

export default function Home() {
  const [conta, setConta] = useState('');
  const [pessoas, setPessoas] = useState('');
  const [gorjeta, setGorjeta] = useState('');

  const [resultGorjeta, setResultGorjeta] = useState(0);
  const [resultConta, setResultConta] = useState(0);
  const [ResultPessoa, setResultPessoa] = useState(0);

  const calcular = () =>{
    const valorConta = parseFloat(conta);
    const numPessoas = parseInt(pessoas); 
    const percGorjeta = parseFloat(gorjeta);

    const valorGorjeta = (valorConta / 100) * percGorjeta;
    setResultGorjeta(valorGorjeta);

    const valorTotalConta = valorConta + valorGorjeta;
    setResultConta(valorTotalConta);

    const valorPorPessoa = valorTotalConta / numPessoas;
    setResultPessoa(valorPorPessoa);
  }

  const zerar = () =>{
    setConta('');
    setPessoas('');
    setGorjeta('');

    setResultGorjeta(0);
    setResultConta(0);
    setResultPessoa(0);
  }

  return (
    <div>
      <h2>BUTECO DA FIPP</h2>
      <form>
        
        <div>
          <label>Conta: </label>
          <input type="number" value={conta} onChange={(e) => setConta(e.target.value)}/>
        </div>

        <div>
          <label>Pessoas: </label>
          <input type="number" value={pessoas} onChange={(e) => setPessoas(e.target.value)}/>
        </div>

        <div>
          <label>Gorjeta (%): </label>
          <input type="number" value={gorjeta} onChange={(e) => setGorjeta(e.target.value)}/>
        </div>

        <button type="button" onClick={calcular}>Calcular</button>
        <button type="button" onClick={zerar}>Zerar</button>
        <Resultado gorjeta={resultGorjeta} conta={resultConta} por_pessoa ={ResultPessoa} />

      </form>

    </div>
    
  );
}

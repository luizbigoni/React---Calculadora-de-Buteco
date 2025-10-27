function formatarMoeda(valor) {
  return `R$ ${Number(valor).toFixed(2).replace('.', ',')}`;
}

export default function Resultado({gorjeta, conta, por_pessoa }){

    return(
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
            <form>
                <h4>Resultado:</h4>
                <div>
                    <label>Gojeta: {formatarMoeda(gorjeta)}</label>
                </div>

                <div>
                    <label>Conta: {formatarMoeda(conta)}</label>
                </div>

                <div>
                    <label>Por pessoa: {formatarMoeda(por_pessoa)}</label>
                </div>

            </form>
        </div>

        
    )
}
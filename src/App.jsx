
function ComponenteRecebeFilhos(props) {
  // console.log(props)
  return (
    <div>
      {props.children}
    </div>
  )
}

function PrimeiroComponente(props) {
    const texto = props.texto;
    const textoCaixaAlta = texto.toUpperCase()

    return (
      <div>
        <p>{textoCaixaAlta}</p>
      </div>
    )
}


function App() {
  return (
    <div>
      <h1 id="titulo">Olá, JornadaDEV!</h1>
      <PrimeiroComponente texto="Texto padrão" />
      <PrimeiroComponente texto="Texto padrão 2" />
      <PrimeiroComponente texto="Texto padrão 3" />
      <PrimeiroComponente texto="Texto padrão 4" />
      <PrimeiroComponente texto="Texto padrão 5" />
      <PrimeiroComponente texto="Texto padrão 6" />

      <hr />
      <strong>Componente com filhos</strong>
      <ComponenteRecebeFilhos>
        <span>Props children</span>
      </ComponenteRecebeFilhos>
    </div>
  )
}
/** <PrimeiroComponente texto="Texto padrão" outro="15" total={250} obj={{ ok: true }} />
 * exportação nomeada => export function => export { App }
 * exportação padrão => export default ...
 * 
 * import { App } from "..."
 * import BananasPijama from ".."
 */
export default App

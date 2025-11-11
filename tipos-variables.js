// variables en contexto Global
console.log("variables en contexto global");

var variableGlobalVar = "variable global con var";
let variableGlobalLet = "variable global con let";
const variableGlobalConst = "variable global con const";

console.log(variableGlobalVar); // Accesible
console.log(variableGlobalLet); // Accesible
console.log(variableGlobalConst); // Accesible

// variables en contexto Funcion
function contextoFuncion() {
  console.log("variables en contexto Funcion");

  var variableFuncionVar = "variable funcion con var";
  let variableFuncionLet = "variable funcion con let";
  const variableFuncionConst = "variable funcion con const";

  console.log(variableFuncionVar); // Accesible
  console.log(variableFuncionLet); // Accesible
  console.log(variableFuncionConst); // Accesible
}
contextoFuncion();
// console.log(variableFuncionVar); // Inaccesible ReferenceError
// console.log(variableFuncionLet); // Inaccesible ReferenceError
// console.log(variableFuncionConst); // Inaccesible ReferenceError

// variables en contexto de Bloque
if (true) {
  console.log("variables en contexto Bloque");

  var variableBloqueVar = "variable bloque con var";
  let variableBloqueLet = "variable bloque con let";
  const variableBloqueConst = "variable bloque con const";

  console.log(variableBloqueVar); // Accesible
  console.log(variableBloqueLet); // Accesible
  console.log(variableBloqueConst); // Accesible
}
console.log(variableBloqueVar); // Accesible
// console.log(variableBloqueLet); // Inaccesible ReferenceError
// console.log(variableBloqueConst); // Inaccesible ReferenceError

// Hoisting con var
console.log(hoistingVar); // Devuelve undefined (aplica hoisting)
var hoistingVar = "hola mundo con var";

// Hoisting con let
// console.log(hoistingLet); // Devuelve ReferenceError (no aplica hoisting) TDZ
let hoistingLet = "hola mundo con let";

// Hoisting con const
// console.log(hoistingConst); // Devuelve ReferenceError (no aplica hoisting) TDZ
const hoistingConst = "hola mundo con const";

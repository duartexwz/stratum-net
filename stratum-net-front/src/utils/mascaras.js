export function mascaraTelefone(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);

  if (numeros.length === 0) return "";

  if (numeros.length <= 2) {
    return numeros.replace(/^(\d{0,2})/, "($1");
  }
  if (numeros.length <= 6) {
    return numeros.replace(/^(\d{2})(\d{0,4})/, "($1) $2");
  }
  if (numeros.length <= 10) {
    return numeros.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  }
  return numeros.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
}

export function mascaraNome(valor) {
  const preposicoes = ["da", "de", "do", "dos", "das", "e"];

  return valor
    .replace(/[^a-zA-ZÀ-ÿ\s'-]/g, "")
    .replace(/\s{2,}/g, " ")
    .split(" ")
    .map((palavra, index) => {
      if (!palavra) return "";
      const minuscula = palavra.toLowerCase();
      if (index > 0 && preposicoes.includes(minuscula)) {
        return minuscula;
      }
      return minuscula.charAt(0).toUpperCase() + minuscula.slice(1);
    })
    .join(" ");
}

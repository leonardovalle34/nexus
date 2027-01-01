// As datas dos posts são "AAAA-MM-DD" (UTC); sem o fuso fixo, voltam um dia no Brasil.
export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

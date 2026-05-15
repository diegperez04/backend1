const cardData = {
  imagen: null,
  cita: "hola hola hola hola hola",
  autor: "Anonimo",
};

export const getCard = (req, res) => {
  res.json(cardData);
};

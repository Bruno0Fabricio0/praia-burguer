const products = {
  burgers: [
    {
      id: 1,
      name: "Praia de Outeiro",
      price: 24,
      description: "Pão brioche selado, blend de carne 180g (costela com fraldinha), queijo mussarela, molho especial da casa, alface americano, tomate e barbecue.",
      image: "assets/img/burgers/praia-outeiro.jpg",
      badge: null
    },
    {
      id: 2,
      name: "Praia de Mosqueiro",
      price: 26,
      description: "Pão brioche selado, blend de carne 180g (costela com fraldinha), fatias de calabresa, queijo mussarela, molho especial da casa, alface americano, tomate e barbecue.",
      image: "assets/img/burgers/praia-mosqueiro.jpg",
      badge: "Mais vendido"
    },
    {
      id: 3,
      name: "Praia de Cotijuba",
      price: 26,
      description: "Pão brioche selado, blend de carne 180g (costela com fraldinha), bacon, queijo mussarela, molho especial da casa, alface americano, tomate e barbecue.",
      image: "assets/img/burgers/praia-cotijuba.jpg",
      badge: null
    },
    {
      id: 4,
      name: "Praia de Algodoal",
      price: 36,
      description: "Pão brioche selado, duas carnes 180g (costela com fraldinha), bacon, calabresa, queijo mussarela, molho especial da casa, alface americano, tomate e barbecue.",
      image: "assets/img/burgers/praia-algodoal.jpg",
      badge: null
    },
    {
      id: 5,
      name: "Praia de Ajuruteua",
      price: 36,
      description: "Pão brioche, blend de carne 180g (costela com fraldinha), queijo coalho, geleia de pimenta ou geleia de cupuaçu, carne seca, molho especial da casa e barbecue.",
      image: "assets/img/burgers/praia-ajuruteua.jpg",
      badge: null
    },
    {
      id: 6,
      name: "Praia de Salinas",
      price: 41,
      description: "Pão brioche especial 15cm, blend de carne 350g (costela com fraldinha), calabresa fina, cream cheese, onion rings, queijo mussarela, molho especial da casa, alface americano, tomate e barbecue.",
      image: "assets/img/burgers/praia-salinas.jpg",
      badge: "Premium"
    }
  ],
  combos: [
    {
      id: 101,
      name: "Combo Outeiro",
      price: 33,
      description: "Hambúrguer Outeiro + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-outeiro.jpg",
      badge: null
    },
    {
      id: 102,
      name: "Combo Mosqueiro",
      price: 34,
      description: "Hambúrguer Mosqueiro + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-mosqueiro.jpg",
      badge: null
    },
    {
      id: 103,
      name: "Combo Cotijuba",
      price: 34,
      description: "Hambúrguer Cotijuba + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-cotijuba.jpg",
      badge: null
    },
    {
      id: 104,
      name: "Combo Algodoal",
      price: 45,
      description: "Hambúrguer Algodoal + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-algodoal.jpg",
      badge: null
    },
    {
      id: 105,
      name: "Combo Ajuruteua",
      price: 45,
      description: "Hambúrguer Ajuruteua + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-ajuruteua.jpg",
      badge: null
    },
    {
      id: 106,
      name: "Combo Salinas",
      price: 50,
      description: "Hambúrguer Salinas + refrigerante 350ml + batata simples",
      image: "assets/img/combos/combo-salinas.jpg",
      badge: null
    }
  ],
  doubleCombos: [
    {
      id: 201,
      name: "Combo 1",
      price: 71,
      description: "Hambúrgueres: Outeiro + Algodoal | 2 batatas simples ou 1 com bacon e cheddar | 1 refrigerante 1L",
      image: "assets/img/combos/combo-duplo-1.jpg",
      badge: null
    },
    {
      id: 202,
      name: "Combo 2",
      price: 65,
      description: "Hambúrgueres: Mosqueiro + Cotijuba | 2 batatas simples ou 1 com bacon e cheddar | 1 refrigerante 1L",
      image: "assets/img/combos/combo-duplo-2.jpg",
      badge: null
    },
    {
      id: 203,
      name: "Combo 3",
      price: 92,
      description: "Hambúrgueres: Salinas + Algodoal | 2 batatas simples ou 1 com bacon e cheddar | 1 refrigerante 1L",
      image: "assets/img/combos/combo-duplo-3.jpg",
      badge: null
    },
    {
      id: 204,
      name: "Combo Caixa",
      price: 120,
      description: "Hambúrgueres: Cotijuba + Mosqueiro + Outeiro | 1 batata com bacon e cheddar | 8 onion rings | 1 refrigerante 1,5L",
      image: "assets/img/combos/combo-caixa.jpg",
      badge: "Promoção"
    }
  ],
  extras: [
    {
      id: 301,
      name: "Batata simples",
      price: 8,
      description: "",
      image: "assets/img/adicionais/batata-simples.jpg",
      badge: null
    },
    {
      id: 302,
      name: "Batata com bacon e cheddar",
      price: 16,
      description: "",
      image: "assets/img/adicionais/batata-bacon-cheddar.jpg",
      badge: null
    },
    {
      id: 303,
      name: "Bacon",
      price: 4.5,
      description: "",
      image: "assets/img/adicionais/bacon.jpg",
      badge: null
    },
    {
      id: 304,
      name: "Blend de carne 180g",
      price: 10,
      description: "",
      image: "assets/img/adicionais/blend-carne.jpg",
      badge: null
    },
    {
      id: 305,
      name: "Calabresa",
      price: 4.5,
      description: "",
      image: "assets/img/adicionais/calabresa.jpg",
      badge: null
    },
    {
      id: 306,
      name: "Cream cheese",
      price: 4.5,
      description: "",
      image: "assets/img/adicionais/cream-cheese.jpg",
      badge: null
    },
    {
      id: 307,
      name: "Queijo mussarela",
      price: 3.5,
      description: "",
      image: "assets/img/adicionais/queijo-mussarela.jpg",
      badge: null
    },
    {
      id: 308,
      name: "Maionese da casa",
      price: 3.5,
      description: "",
      image: "assets/img/adicionais/maionese.jpg",
      badge: null
    },
    {
      id: 309,
      name: "Molho cheddar",
      price: 4.5,
      description: "",
      image: "assets/img/adicionais/molho-cheddar.jpg",
      badge: null
    },
    {
      id: 310,
      name: "Onion rings (3 unidades)",
      price: 6,
      description: "",
      image: "assets/img/adicionais/onion-rings.jpg",
      badge: null
    }
  ],
  drinks: [
    {
      id: 401,
      name: "Refrigerante lata 350ml",
      price: 6,
      description: "",
      image: "assets/img/bebidas/refrigerante-lata.jpg",
      badge: null
    },
    {
      id: 402,
      name: "Refrigerante 1L",
      price: 8,
      description: "",
      image: "assets/img/bebidas/refrigerante-1l.jpg",
      badge: null
    },
    {
      id: 403,
      name: "Refrigerante 1,5L",
      price: 12,
      description: "",
      image: "assets/img/bebidas/refrigerante-15l.jpg",
      badge: null
    }
  ]
};

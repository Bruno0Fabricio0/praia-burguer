const WHATSAPP_NUMBER = '5591983894988';

function generateWhatsAppMessage(orderData) {
  let message = ' PRAIA BURGUER - NOVO PEDIDO\n';
  message += '--------------------------------\n\n';

  message += '=== DADOS DO CLIENTE\n';
  message += '--------------------------------\n';
  message += 'Nome: ' + orderData.customerName + '\n';
  if (orderData.phone) {
    message += 'Telefone: ' + orderData.phone + '\n';
  }
  message += '\n';

  message += '=== TIPO DE ENTREGA\n';
  message += '--------------------------------\n';
  const deliveryTypeText = orderData.deliveryType === 'retirada' ? 'Retirar no local' : 'Entrega';
  message += deliveryTypeText + '\n';
  if (orderData.deliveryType === 'entrega') {
    message += 'Endereco: ' + orderData.address + '\n';
    if (orderData.neighborhood) {
      message += 'Bairro: ' + orderData.neighborhood + '\n';
    }
    if (orderData.reference) {
      message += 'Referencia: ' + orderData.reference + '\n';
    }
  }
  message += '\n';

  message += '=== FORMA DE PAGAMENTO\n';
  message += '--------------------------------\n';
  message += orderData.paymentMethod + '\n';
  if (orderData.paymentMethod === 'Dinheiro' && orderData.change) {
    const changeValue = orderData.change.includes('.') 
      ? orderData.change.replace('.', ',') 
      : orderData.change;
    message += 'Troco para: R$ ' + changeValue + '\n';
  }
  message += '\n';

  message += '=== ITENS DO PEDIDO\n';
  message += '--------------------------------\n';

  orderData.items.forEach((item, index) => {
    const itemTotal = (item.price * item.quantity).toFixed(2);
    message += (index + 1) + '. ' + item.quantity + 'x ' + item.name + '\n';
    message += '   Preco: R$ ' + itemTotal.replace('.', ',') + '\n';
  });

  message += '--------------------------------\n';
  const totalValue = orderData.total.toFixed(2).replace('.', ',');
  message += 'VALOR TOTAL: R$ ' + totalValue + '\n';
  message += '--------------------------------\n\n';

  if (orderData.observations) {
    message += '=== OBSERVACOES\n';
    message += '--------------------------------\n';
    message += orderData.observations + '\n\n';
  }

  message += '--------------------------------\n';
  message += 'Pedido recebido em: ' + new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) + '\n';
  message += '--------------------------------\n';
  message += 'Obrigado pela preferencia!\n';
  message += 'Praia Burguer';

  return message;
}

function sendToWhatsApp(orderData) {
  const message = generateWhatsAppMessage(orderData);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedMessage;
  window.open(whatsappUrl, '_blank');
}

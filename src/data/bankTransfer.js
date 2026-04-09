/** Datos para transferencia bancaria (mostrar en checkout y ayuda). */
export const bankTransferDetails = {
  recipientLabel: 'Para',
  recipientName: 'Waldemar Jose Contreras',
  cuit: '20-37876135-3',
  cbu: '45300008000018102452195',
  accountLabel: 'Cuenta en',
  bankName: 'Naranja X',
}

/** Texto plano para la FAQ (saltos de línea con \n). */
export const bankTransferHelpAnswer = [
  `${bankTransferDetails.recipientLabel}: ${bankTransferDetails.recipientName}`,
  `CUIT ${bankTransferDetails.cuit}`,
  `CBU ${bankTransferDetails.cbu}`,
  `${bankTransferDetails.accountLabel} ${bankTransferDetails.bankName}`,
].join('\n')

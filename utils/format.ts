/**
 * Convierte un número de teléfono de formato compacto (+5493516222222)
 * a un formato espaciado (+54 9 35162 22222).
 * * @param {string} phoneNumber El número de teléfono a formatear.
 * @returns {string} El número formateado.
 */
export const formatPhoneNumber = (phoneNumber: string): string => {
  // Patrón regex:
  // ^\+54: Captura el prefijo de país (+54).
  // (9): Captura el dígito '9'.
  // (\d{5}): Captura los siguientes 5 dígitos (código de área/prefijo).
  // (\d+): Captura el resto de los dígitos.
  const regex = /^\+(\d{2})(\d{1})(\d{5})(\d+)$/;

  // La función replace utiliza los grupos de captura ($1, $2, $3, $4)
  // y les inserta espacios.
  const formattedNumber = phoneNumber.replace(regex, "+$1 $2 $3 $4");

  return formattedNumber;
};

/** Static BR Code. The bank executes the transfer; this module never verifies receipt. */
export const PIX_KEY = '18146741797';
export const PIX_RECEIVER = 'Christian Maia';
// Only publish a QR code once the owner supplies this mandatory receiver field.
export const PIX_CITY: string | null = 'Rio de Janeiro';

function field(id: string, value: string): string {
  if (!value || value.length > 99) throw new Error('Campo Pix inválido.');
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}
function normalize(value: string, maxLength: number): string {
  const result = value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim();
  if (!result || result.length > maxLength) throw new Error('Nome ou cidade Pix inválidos.');
  return result;
}
export function crc16(value: string): string {
  let crc = 0xffff;
  for (const char of value) {
    crc ^= char.charCodeAt(0) << 8;
    for (let bit = 0; bit < 8; bit++) crc = ((crc << 1) ^ ((crc & 0x8000) ? 0x1021 : 0)) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
export function createPixPayload(city: string): string {
  const account = field('00', 'br.gov.bcb.pix') + field('01', PIX_KEY);
  const payload = field('00', '01') + field('26', account) + field('52', '0000') + field('53', '986') + field('58', 'BR') + field('59', normalize(PIX_RECEIVER, 25)) + field('60', normalize(city, 15)) + field('62', field('05', '***')) + '6304';
  // No amount field: the customer enters the amount agreed with Christian in their bank.
  return payload + crc16(payload);
}

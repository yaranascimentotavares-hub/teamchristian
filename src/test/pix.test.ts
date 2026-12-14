import { describe, expect, it } from 'vitest';
import { createPixPayload, crc16, PIX_KEY } from '@/lib/pix';
function fields(payload: string) {
 const values: Record<string, string> = {};
 let index = 0;
 while(index < payload.length) {
  const id=payload.slice(index,index+2);
  const length=Number(payload.slice(index+2,index+4));
  values[id]=payload.slice(index+4,index+4+length);
  index += length+4;
 }
 return values;
}
describe('Pix com conferência manual', () => {
 it('usa exatamente a chave fornecida pela usuária', () => {
  const account=fields(fields(createPixPayload('Cidade Teste'))['26'] ?? '');
  expect(account['01']).toBe(PIX_KEY);
  expect(PIX_KEY).toBe('18146741797');
 });
 it('não impõe valor nem usa uma cobrança automática', () => {
  const payload=fields(createPixPayload('Cidade Teste'));
  expect(payload['54']).toBeUndefined();
  expect(payload['53']).toBe('986');
  expect(fields(payload['62'] ?? '')['05']).toBe('***');
 });
 it('inclui nome e cidade normalizados e exige cidade válida', () => {
  const payload=fields(createPixPayload('São Paulo'));
  expect(payload['59']).toBe('CHRISTIAN MAIA');
  expect(payload['60']).toBe('SAO PAULO');
  expect(()=>createPixPayload('')).toThrow();
  expect(()=>createPixPayload('Cidade muito longa para o Pix')).toThrow();
 });
 it('calcula o CRC16-CCITT-FALSE conforme o vetor padrão', () => {
  expect(crc16('123456789')).toBe('29B1');
  const code=createPixPayload('Cidade Teste');
  expect(code.slice(-4)).toBe(crc16(code.slice(0,-4)));
 });
});

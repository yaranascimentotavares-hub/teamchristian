import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, MessageCircle, ShieldCheck } from 'lucide-react';
import { createPixPayload, PIX_CITY, PIX_KEY, PIX_RECEIVER } from '@/lib/pix';

export function PixPayment() {
  const [status, setStatus] = useState('');
  const payload = PIX_CITY ? createPixPayload(PIX_CITY) : null;
  async function copy(value: string, message: string) {
    try { await navigator.clipboard.writeText(value); setStatus(message); }
    catch { setStatus('Não foi possível copiar. Selecione o código abaixo e copie manualmente.'); }
  }
  return <section className="pix-box pix-payment" id="pagamento" aria-labelledby="pix-title">
    <div className="pix-instructions">
      <span className="eyebrow dark-eyebrow">PAGAMENTO SOMENTE VIA PIX</span>
      <h3 id="pix-title">Pague pelo Pix. Treine com tranquilidade.</h3>
      <p>Combine o plano e o valor com Christian antes de pagar. O pagamento é concluído no aplicativo do seu banco.</p>
      <ol><li>Abra a área Pix do seu banco.</li><li>{payload ? 'Escaneie o QR Code ou use Pix Copia e Cola.' : 'Use a chave Pix de Christian abaixo.'}</li><li>Informe o valor combinado e confira o destinatário.</li><li>Conclua no banco e envie o comprovante pelo WhatsApp.</li></ol>
      <div className="pix-manual-notice"><ShieldCheck size={20}/><p><strong>Conferência manual do recebimento</strong>Christian confere o pagamento no banco. Este site não aprova pagamentos nem confirma reservas automaticamente.</p></div>
      <a className="text-link" href="https://wa.me/5521981608491?text=Ol%C3%A1%2C%20Christian!%20Fiz%20um%20Pix%20e%20quero%20enviar%20o%20comprovante%20para%20confer%C3%AAncia." target="_blank" rel="noreferrer"><MessageCircle size={17}/> Enviar comprovante no WhatsApp</a>
    </div>
    <div className="pix-code-panel">
      <strong>{PIX_RECEIVER}</strong>
      {payload && <><div className="pix-qr"><QRCodeSVG value={payload} size={220} marginSize={4} level="M" title="QR Code Pix de Christian Maia" /></div><p>Sem valor fixo: informe no banco o valor combinado.</p><button className="button" onClick={() => copy(payload, 'Pix Copia e Cola copiado!')}><Copy size={16}/> Copiar Pix Copia e Cola</button><details className="pix-payload-details"><summary>Ver código Pix completo</summary><label htmlFor="pix-payload">Pix Copia e Cola</label><textarea id="pix-payload" readOnly value={payload}/></details></>}
      <p>Chave Pix: <span className="pix-key">{PIX_KEY}</span></p>
      <button className="button button-outline" onClick={() => copy(PIX_KEY, 'Chave Pix copiada!')}><Copy size={16}/> Copiar chave Pix</button>
      <p className="pix-status" role="status">{status}</p>
      <small>Confira o nome do destinatário no banco antes de confirmar. A chave informada não foi validada junto ao banco.</small>
    </div>
  </section>;
}

import Image from 'next/image';

type PhoneProps = {
  screen: 'explorar' | 'cardapio' | 'pix' | 'ingresso' | 'chat' | 'inscricoes' | 'criar' | 'carteira';
  alt: string;
  className?: string;
  priority?: boolean;
};

/** Moldura de celular com uma tela capturada do app. */
export function Phone({ screen, alt, className = '', priority = false }: PhoneProps) {
  return (
    <div className={`phone ${className}`}>
      <Image src={`/images/app/${screen}.webp`} alt={alt} width={780} height={1688} sizes="(max-width: 760px) 260px, 320px" priority={priority} />
    </div>
  );
}

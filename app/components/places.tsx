const places = [
  {
    name: 'Salão de festas do condomínio',
    text: 'Quase sempre já tem mesa, cozinha e banheiro. Confira as regras do prédio e reserve a data com a administração.',
    art: (
      <>
        <path fill="#ffb547" d="M0 0h360v176H0z" />
        <path fill="none" stroke="#281914" strokeWidth="3" d="M0 26q60 40 120 0t120 0 120 0" />
        <g fill="#fff8f3"><circle cx="30" cy="42" r="9" /><circle cx="60" cy="48" r="9" /><circle cx="90" cy="42" r="9" /><circle cx="270" cy="42" r="9" /><circle cx="300" cy="48" r="9" /><circle cx="330" cy="42" r="9" /></g>
        <path fill="#fff8f3" d="M132 60h96v116h-96z" />
        <path fill="#c94e16" d="M140 68h38v108h-38zM182 68h38v108h-38z" />
        <path fill="#e59a35" d="M0 176h360v64H0z" />
        <path fill="#fff8f3" d="M40 170h280l10 34H30z" />
        <path fill="#281914" d="M58 204h10v36H58zM292 204h10v36h-10z" />
        <g fill="#ff8c42"><ellipse cx="96" cy="170" rx="26" ry="9" /><ellipse cx="180" cy="170" rx="34" ry="11" /><ellipse cx="264" cy="170" rx="26" ry="9" /></g>
        <g fill="#1f6d5d"><circle cx="168" cy="162" r="9" /><circle cx="182" cy="158" r="11" /><circle cx="196" cy="163" r="8" /></g>
      </>
    ),
  },
  {
    name: 'Espaço alugado ou parceiro',
    text: 'Um café fora do horário, um ateliê, uma cozinha compartilhada. Combine o uso com quem cuida do lugar.',
    art: (
      <>
        <path fill="#ffc9a3" d="M0 0h360v204H0z" />
        <path fill="#fff8f3" d="M50 40h260v164H50z" />
        <path fill="#281914" d="M70 104h136v76H70zM226 104h62v100h-62z" />
        <path fill="#ffb547" d="M78 112h120v60H78zM234 112h46v50h-46z" />
        <g fill="#281914"><circle cx="116" cy="146" r="11" /><path d="M98 172a18 18 0 0 1 36 0z" /><circle cx="160" cy="146" r="11" /><path d="M142 172a18 18 0 0 1 36 0z" /></g>
        <path fill="#c94e16" d="M42 58h276v24H42z" />
        <g fill="#c94e16"><circle cx="65" cy="82" r="23" /><circle cx="157" cy="82" r="23" /><circle cx="249" cy="82" r="23" /></g>
        <g fill="#fff8f3"><path d="M88 58h46v24H88zM180 58h46v24h-46zM272 58h46v24h-46z" /><circle cx="111" cy="82" r="23" /><circle cx="203" cy="82" r="23" /><circle cx="295" cy="82" r="23" /></g>
        <path fill="#e59a6b" d="M0 204h360v36H0z" />
      </>
    ),
  },
  {
    name: 'Parque ou praça, com autorização',
    text: 'Cada cidade e cada parque tem a sua regra, e alguns não permitem. Peça a autorização antes de publicar a mesa.',
    art: (
      <>
        <path fill="#cfe6df" d="M0 0h360v150H0z" />
        <circle cx="292" cy="46" r="22" fill="#ffb547" />
        <path fill="#5fa08f" d="M0 128q90-46 190-10t170-14v136H0z" />
        <path fill="#3c8474" d="M0 164q120-30 360 0v76H0z" />
        <path fill="#281914" d="M76 92h12v84H76z" />
        <g fill="#1f6d5d"><circle cx="82" cy="66" r="38" /><circle cx="52" cy="88" r="25" /><circle cx="112" cy="88" r="25" /></g>
        <path fill="#fff8f3" d="M170 178h136l34 46H136z" />
        <path fill="#ff8c42" d="M204 178h20l-12 46h-26zM252 178h20l24 46h-26zM154 198h165l9 12H146z" opacity=".85" />
        <path fill="#c94e16" d="M218 176h46v26h-46z" /><path fill="none" stroke="#281914" strokeWidth="4" d="M224 176a17 17 0 0 1 34 0" />
      </>
    ),
  },
];

export function Places() {
  return (
    <ul className="places-list">
      {places.map((place) => (
        <li key={place.name}>
          <svg viewBox="0 0 360 240" aria-hidden="true">{place.art}</svg>
          <h3>{place.name}</h3>
          <p>{place.text}</p>
        </li>
      ))}
    </ul>
  );
}

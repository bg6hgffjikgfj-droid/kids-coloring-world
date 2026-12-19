import React from 'react';

export interface IllustrationRendererProps {
  fillOf: (regionId: string) => string;
  onTap: (regionId: string) => void;
  interactive?: boolean;
}

export function renderAnimalIllustration(
  key: string,
  { fillOf, onTap, interactive }: IllustrationRendererProps
): React.ReactNode {
  const S = '#1E293B';
  const SW = 4.5;
  const reg = (id: string) => ({
    'data-region': id,
    fill: fillOf(id),
    stroke: S,
    strokeWidth: SW,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
    className: interactive ? 'cursor-pointer transition-opacity hover:opacity-90' : '',
    onClick: interactive
      ? (e: React.MouseEvent) => {
          e.stopPropagation();
          onTap(id);
        }
      : undefined,
  });

  switch (key) {
    case 'lion':
      return (
        <g>
          {/* Tail */}
          <path d="M225 225 Q275 215 270 175" fill="none" stroke={S} strokeWidth={5} strokeLinecap="round" />
          <path d="M262 172 Q285 155 275 182 Q265 190 262 172 Z" {...reg('tail_tuft')} />
          {/* Body */}
          <ellipse cx="165" cy="222" rx="68" ry="52" {...reg('body')} />
          <ellipse cx="165" cy="228" rx="38" ry="30" {...reg('belly')} />
          {/* Legs */}
          <rect x="115" y="250" width="26" height="44" rx="13" {...reg('leg_l')} />
          <rect x="188" y="250" width="26" height="44" rx="13" {...reg('leg_r')} />
          {/* Mane */}
          <path
            d="M160 44 C182 32 204 46 212 64 C234 62 248 84 238 106 C254 122 244 150 222 154 C218 176 192 186 172 178 C154 190 128 180 122 162 C98 164 82 142 94 120 C78 100 90 72 114 70 C120 48 142 36 160 44 Z"
            {...reg('mane')}
          />
          {/* Ears */}
          <circle cx="114" cy="78" r="16" {...reg('ear_l')} />
          <circle cx="206" cy="78" r="16" {...reg('ear_r')} />
          {/* Face */}
          <circle cx="160" cy="116" r="50" {...reg('head')} />
          <ellipse cx="160" cy="134" rx="22" ry="15" {...reg('muzzle')} />
          {/* Eyes & Nose */}
          <circle cx="141" cy="106" r="5.5" fill={S} />
          <circle cx="179" cy="106" r="5.5" fill={S} />
          <circle cx="143" cy="104" r="2" fill="#FFFFFF" />
          <circle cx="181" cy="104" r="2" fill="#FFFFFF" />
          <polygon points="152,126 168,126 160,136" {...reg('nose')} />
          <path d="M160 136 L160 142 M151 142 Q160 150 169 142" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'tiger':
      return (
        <g>
          <path d="M225 225 Q275 215 268 170" fill="none" stroke={S} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx="162" cy="224" rx="68" ry="50" {...reg('body')} />
          <ellipse cx="162" cy="228" rx="34" ry="30" {...reg('belly')} />
          <rect x="112" y="250" width="26" height="44" rx="13" {...reg('leg_l')} />
          <rect x="186" y="250" width="26" height="44" rx="13" {...reg('leg_r')} />
          {/* Stripes on body */}
          <path d="M105 210 L124 216 L104 226 Z" {...reg('stripe_1')} />
          <path d="M218 210 L198 216 L218 226 Z" {...reg('stripe_2')} />
          {/* Ears */}
          <circle cx="106" cy="78" r="18" {...reg('ear_l')} />
          <circle cx="214" cy="78" r="18" {...reg('ear_r')} />
          {/* Head */}
          <circle cx="160" cy="118" r="54" {...reg('head')} />
          {/* Head Stripes */}
          <path d="M148 66 L160 88 L172 66 Z" {...reg('stripe_top')} />
          <path d="M108 112 L128 118 L108 124 Z" {...reg('stripe_l')} />
          <path d="M212 112 L192 118 L212 124 Z" {...reg('stripe_r')} />
          <ellipse cx="160" cy="136" rx="26" ry="18" {...reg('muzzle')} />
          <circle cx="139" cy="108" r="5.5" fill={S} />
          <circle cx="181" cy="108" r="5.5" fill={S} />
          <polygon points="152,128 168,128 160,137" {...reg('nose')} />
          <path d="M160 137 L160 144 M150 144 Q160 152 170 144" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'elephant':
      return (
        <g>
          {/* Ears */}
          <ellipse cx="78" cy="128" rx="44" ry="56" {...reg('ear_l')} />
          <ellipse cx="78" cy="130" rx="24" ry="34" {...reg('ear_l_in')} />
          <ellipse cx="242" cy="128" rx="44" ry="56" {...reg('ear_r')} />
          <ellipse cx="242" cy="130" rx="24" ry="34" {...reg('ear_r_in')} />
          {/* Body */}
          <ellipse cx="160" cy="224" rx="68" ry="52" {...reg('body')} />
          <rect x="110" y="252" width="28" height="42" rx="12" {...reg('leg_l')} />
          <rect x="182" y="252" width="28" height="42" rx="12" {...reg('leg_r')} />
          {/* Head */}
          <circle cx="160" cy="124" r="54" {...reg('head')} />
          {/* Trunk */}
          <path
            d="M148 142 Q145 198 182 206 Q202 208 202 190 Q202 178 188 182 Q176 184 172 142 Z"
            {...reg('trunk')}
          />
          {/* Tusks */}
          <path d="M132 148 Q122 170 138 168 Q144 156 142 146 Z" {...reg('tusk_l')} />
          <path d="M188 148 Q198 170 182 168 Q176 156 178 146 Z" {...reg('tusk_r')} />
          <circle cx="138" cy="112" r="5.5" fill={S} />
          <circle cx="182" cy="112" r="5.5" fill={S} />
          <circle cx="140" cy="110" r="2" fill="#FFFFFF" />
          <circle cx="184" cy="110" r="2" fill="#FFFFFF" />
        </g>
      );

    case 'giraffe':
      return (
        <g>
          {/* Body */}
          <ellipse cx="176" cy="236" rx="56" ry="38" {...reg('body')} />
          <rect x="132" y="258" width="18" height="42" rx="8" {...reg('leg_1')} />
          <rect x="158" y="258" width="18" height="42" rx="8" {...reg('leg_2')} />
          <rect x="192" y="258" width="18" height="42" rx="8" {...reg('leg_3')} />
          {/* Long Neck */}
          <path d="M122 104 L148 104 L162 214 L126 222 Z" {...reg('neck')} />
          {/* Spots */}
          <circle cx="142" cy="144" r="9" {...reg('spot_1')} />
          <circle cx="146" cy="182" r="10" {...reg('spot_2')} />
          <circle cx="176" cy="232" r="12" {...reg('spot_3')} />
          <circle cx="204" cy="242" r="9" {...reg('spot_4')} />
          {/* Ossicones (Horns) */}
          <line x1="122" y1="62" x2="114" y2="38" stroke={S} strokeWidth={5} strokeLinecap="round" />
          <circle cx="113" cy="35" r="7" {...reg('horn_l')} />
          <line x1="146" y1="62" x2="154" y2="38" stroke={S} strokeWidth={5} strokeLinecap="round" />
          <circle cx="155" cy="35" r="7" {...reg('horn_r')} />
          {/* Ears */}
          <ellipse cx="96" cy="78" rx="16" ry="8" {...reg('ear_l')} />
          <ellipse cx="172" cy="78" rx="16" ry="8" {...reg('ear_r')} />
          {/* Head */}
          <ellipse cx="134" cy="86" rx="34" ry="28" {...reg('head')} />
          <ellipse cx="134" cy="98" rx="22" ry="14" {...reg('muzzle')} />
          <circle cx="122" cy="78" r="4.5" fill={S} />
          <circle cx="146" cy="78" r="4.5" fill={S} />
          <circle cx="127" cy="96" r="2.5" fill={S} />
          <circle cx="141" cy="96" r="2.5" fill={S} />
        </g>
      );

    case 'monkey':
      return (
        <g>
          {/* Tail */}
          <path d="M214 235 Q275 230 272 178 Q270 152 248 160" fill="none" stroke={S} strokeWidth={7} strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="160" cy="222" rx="54" ry="50" {...reg('body')} />
          <ellipse cx="160" cy="226" rx="32" ry="34" {...reg('belly')} />
          {/* Feet */}
          <ellipse cx="120" cy="272" rx="20" ry="14" {...reg('foot_l')} />
          <ellipse cx="200" cy="272" rx="20" ry="14" {...reg('foot_r')} />
          {/* Big Ears */}
          <circle cx="88" cy="112" r="24" {...reg('ear_l')} />
          <circle cx="88" cy="112" r="13" {...reg('ear_l_in')} />
          <circle cx="232" cy="112" r="24" {...reg('ear_r')} />
          <circle cx="232" cy="112" r="13" {...reg('ear_r_in')} />
          {/* Head */}
          <circle cx="160" cy="114" r="56" {...reg('head')} />
          {/* Face Mask */}
          <path d="M122 104 C122 86 148 84 160 98 C172 84 198 86 198 104 C206 118 202 154 160 156 C118 154 114 118 122 104 Z" {...reg('face')} />
          <circle cx="142" cy="110" r="5" fill={S} />
          <circle cx="178" cy="110" r="5" fill={S} />
          <path d="M146 134 Q160 146 174 134" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'rabbit':
      return (
        <g>
          {/* Fluffy Tail */}
          <circle cx="222" cy="242" r="18" {...reg('tail')} />
          {/* Body */}
          <ellipse cx="160" cy="224" rx="54" ry="54" {...reg('body')} />
          <ellipse cx="160" cy="230" rx="30" ry="34" {...reg('belly')} />
          {/* Paws */}
          <ellipse cx="122" cy="276" rx="22" ry="12" {...reg('paw_l')} />
          <ellipse cx="198" cy="276" rx="22" ry="12" {...reg('paw_r')} />
          {/* Long Ears */}
          <ellipse cx="128" cy="68" rx="18" ry="48" transform="rotate(-12 128 68)" {...reg('ear_l')} />
          <ellipse cx="128" cy="70" rx="9" ry="32" transform="rotate(-12 128 70)" {...reg('ear_l_in')} />
          <ellipse cx="192" cy="68" rx="18" ry="48" transform="rotate(12 192 68)" {...reg('ear_r')} />
          <ellipse cx="192" cy="70" rx="9" ry="32" transform="rotate(12 192 70)" {...reg('ear_r_in')} />
          {/* Head */}
          <ellipse cx="160" cy="138" rx="52" ry="46" {...reg('head')} />
          <circle cx="140" cy="130" r="5" fill={S} />
          <circle cx="180" cy="130" r="5" fill={S} />
          <circle cx="124" cy="144" r="8" {...reg('cheek_l')} />
          <circle cx="196" cy="144" r="8" {...reg('cheek_r')} />
          <polygon points="154,142 166,142 160,150" {...reg('nose')} />
          <path d="M160 150 L160 156 M150 156 Q160 164 170 156" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'cat':
      return (
        <g>
          {/* Tail */}
          <path d="M210 242 Q268 232 262 178 Q258 160 244 166 Q234 172 242 188 Q244 214 210 226 Z" {...reg('tail')} />
          {/* Body */}
          <ellipse cx="156" cy="222" rx="56" ry="52" {...reg('body')} />
          <ellipse cx="156" cy="228" rx="30" ry="32" {...reg('belly')} />
          <ellipse cx="122" cy="272" rx="18" ry="12" {...reg('paw_l')} />
          <ellipse cx="190" cy="272" rx="18" ry="12" {...reg('paw_r')} />
          {/* Pointy Ears */}
          <polygon points="104,104 112,48 144,86" {...reg('ear_l')} />
          <polygon points="208,104 200,48 168,86" {...reg('ear_r')} />
          {/* Head */}
          <ellipse cx="156" cy="124" rx="54" ry="46" {...reg('head')} />
          {/* Collar */}
          <rect x="122" y="168" width="68" height="14" rx="7" {...reg('collar')} />
          <circle cx="156" cy="184" r="9" {...reg('bell')} />
          {/* Face */}
          <circle cx="136" cy="116" r="5.5" fill={S} />
          <circle cx="176" cy="116" r="5.5" fill={S} />
          <polygon points="150,128 162,128 156,136" {...reg('nose')} />
          <path d="M146 140 Q156 148 166 140" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
          <line x1="94" y1="126" x2="120" y2="130" stroke={S} strokeWidth={3} strokeLinecap="round" />
          <line x1="94" y1="138" x2="120" y2="138" stroke={S} strokeWidth={3} strokeLinecap="round" />
          <line x1="218" y1="126" x2="192" y2="130" stroke={S} strokeWidth={3} strokeLinecap="round" />
          <line x1="218" y1="138" x2="192" y2="138" stroke={S} strokeWidth={3} strokeLinecap="round" />
        </g>
      );

    case 'dog':
      return (
        <g>
          {/* Tail */}
          <path d="M214 226 Q256 202 248 176 Q240 166 228 184 Q224 202 208 214 Z" {...reg('tail')} />
          {/* Body */}
          <ellipse cx="158" cy="222" rx="58" ry="50" {...reg('body')} />
          <ellipse cx="158" cy="226" rx="30" ry="30" {...reg('belly')} />
          <rect x="116" y="250" width="24" height="40" rx="12" {...reg('leg_l')} />
          <rect x="176" y="250" width="24" height="40" rx="12" {...reg('leg_r')} />
          {/* Floppy Ears */}
          <ellipse cx="96" cy="128" rx="20" ry="40" transform="rotate(14 96 128)" {...reg('ear_l')} />
          <ellipse cx="220" cy="128" rx="20" ry="40" transform="rotate(-14 220 128)" {...reg('ear_r')} />
          {/* Head */}
          <circle cx="158" cy="116" r="54" {...reg('head')} />
          <circle cx="136" cy="108" r="14" {...reg('spot')} />
          <ellipse cx="158" cy="134" rx="24" ry="18" {...reg('muzzle')} />
          <rect x="122" y="166" width="72" height="14" rx="7" {...reg('collar')} />
          {/* Eyes & Nose */}
          <circle cx="136" cy="108" r="5" fill={S} />
          <circle cx="180" cy="108" r="5" fill={S} />
          <ellipse cx="158" cy="128" rx="10" ry="7" fill={S} />
          <path d="M148 140 Q158 150 168 140" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'horse':
      return (
        <g>
          {/* Tail */}
          <path d="M224 204 Q276 212 268 264 Q248 258 242 230 Q228 222 220 214 Z" {...reg('tail')} />
          {/* Body */}
          <ellipse cx="168" cy="218" rx="64" ry="46" {...reg('body')} />
          <rect x="114" y="246" width="22" height="50" rx="10" {...reg('leg_l')} />
          <rect x="196" y="246" width="22" height="50" rx="10" {...reg('leg_r')} />
          {/* Neck */}
          <path d="M112 108 L150 108 L166 206 L112 214 Z" {...reg('neck')} />
          {/* Mane */}
          <path d="M138 66 Q168 78 164 114 Q174 134 156 154 L142 146 L132 82 Z" {...reg('mane')} />
          {/* Ears */}
          <polygon points="104,72 112,42 128,66" {...reg('ear_l')} />
          <polygon points="134,66 148,42 154,72" {...reg('ear_r')} />
          {/* Head */}
          <path d="M96 86 C96 62 156 62 156 90 L144 134 C138 148 100 148 92 132 Z" {...reg('head')} />
          <ellipse cx="114" cy="126" rx="22" ry="16" {...reg('muzzle')} />
          <circle cx="116" cy="92" r="5" fill={S} />
          <circle cx="140" cy="92" r="5" fill={S} />
          <circle cx="106" cy="126" r="3" fill={S} />
          <circle cx="122" cy="126" r="3" fill={S} />
        </g>
      );

    case 'bear':
      return (
        <g>
          <circle cx="104" cy="78" r="22" {...reg('ear_l')} />
          <circle cx="216" cy="78" r="22" {...reg('ear_r')} />
          <ellipse cx="160" cy="222" rx="64" ry="56" {...reg('body')} />
          <ellipse cx="160" cy="226" rx="36" ry="36" {...reg('belly')} />
          <ellipse cx="116" cy="272" rx="22" ry="14" {...reg('paw_l')} />
          <ellipse cx="204" cy="272" rx="22" ry="14" {...reg('paw_r')} />
          <circle cx="160" cy="120" r="56" {...reg('head')} />
          <ellipse cx="160" cy="136" rx="26" ry="20" {...reg('muzzle')} />
          <circle cx="138" cy="108" r="5.5" fill={S} />
          <circle cx="182" cy="108" r="5.5" fill={S} />
          <ellipse cx="160" cy="128" rx="9" ry="7" fill={S} />
          <path d="M160 135 L160 143 M148 144 Q160 152 172 144" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'fish':
      return (
        <g>
          {/* Tail Fin */}
          <path d="M226 160 L282 110 Q290 160 282 210 Z" {...reg('tail')} />
          {/* Top & Bottom Fins */}
          <path d="M128 106 Q160 64 196 108 Z" {...reg('fin_top')} />
          <path d="M138 214 Q164 252 190 214 Z" {...reg('fin_bottom')} />
          {/* Body */}
          <ellipse cx="148" cy="160" rx="88" ry="60" {...reg('body')} />
          {/* Stripes / Scales */}
          <path d="M136 102 Q152 160 136 218 L156 218 Q172 160 156 102 Z" {...reg('stripe_1')} />
          <path d="M180 110 Q194 160 180 210 L198 206 Q210 160 198 114 Z" {...reg('stripe_2')} />
          {/* Side Fin */}
          <path d="M126 162 Q158 148 164 176 Q142 186 126 162 Z" {...reg('fin_side')} />
          {/* Eye & Smile */}
          <circle cx="96" cy="144" r="12" fill="#FFFFFF" stroke={S} strokeWidth={4} />
          <circle cx="93" cy="144" r="5.5" fill={S} />
          <path d="M74 174 Q88 184 102 174" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
          {/* Bubbles */}
          <circle cx="44" cy="118" r="10" {...reg('bubble_1')} />
          <circle cx="34" cy="84" r="14" {...reg('bubble_2')} />
        </g>
      );

    case 'bird':
      return (
        <g>
          {/* Branch */}
          <rect x="44" y="246" width="232" height="16" rx="8" {...reg('branch')} />
          {/* Tail */}
          <polygon points="212,188 274,152 266,204" {...reg('tail')} />
          {/* Body */}
          <ellipse cx="154" cy="180" rx="68" ry="56" {...reg('body')} />
          <ellipse cx="142" cy="196" rx="40" ry="30" {...reg('belly')} />
          {/* Wing */}
          <path d="M148 158 Q206 146 210 194 Q174 214 148 186 Z" {...reg('wing')} />
          {/* Crest */}
          <path d="M116 124 Q112 96 134 108 Q144 88 156 116 Z" {...reg('crest')} />
          {/* Beak */}
          <polygon points="88,156 54,168 90,180" {...reg('beak')} />
          {/* Eye */}
          <circle cx="114" cy="154" r="8" fill="#FFFFFF" stroke={S} strokeWidth={3.5} />
          <circle cx="112" cy="154" r="4" fill={S} />
          {/* Feet */}
          <line x1="138" y1="234" x2="138" y2="246" stroke={S} strokeWidth={4.5} />
          <line x1="170" y1="234" x2="170" y2="246" stroke={S} strokeWidth={4.5} />
        </g>
      );

    case 'frog':
      return (
        <g>
          {/* Lily Pad */}
          <ellipse cx="160" cy="266" rx="112" ry="26" {...reg('lily_pad')} />
          {/* Back Legs */}
          <ellipse cx="88" cy="222" rx="30" ry="24" {...reg('leg_l')} />
          <ellipse cx="232" cy="222" rx="30" ry="24" {...reg('leg_r')} />
          {/* Body */}
          <ellipse cx="160" cy="204" rx="68" ry="52" {...reg('body')} />
          <ellipse cx="160" cy="214" rx="44" ry="34" {...reg('belly')} />
          {/* Head */}
          <ellipse cx="160" cy="134" rx="62" ry="44" {...reg('head')} />
          {/* Big Pop Eyes */}
          <circle cx="122" cy="92" r="24" {...reg('eye_l')} />
          <circle cx="198" cy="92" r="24" {...reg('eye_r')} />
          <circle cx="122" cy="92" r="10" fill={S} />
          <circle cx="198" cy="92" r="10" fill={S} />
          <circle cx="125" cy="89" r="3.5" fill="#FFFFFF" />
          <circle cx="201" cy="89" r="3.5" fill="#FFFFFF" />
          {/* Cheeks & Big Smile */}
          <circle cx="114" cy="144" r="10" {...reg('cheek_l')} />
          <circle cx="206" cy="144" r="10" {...reg('cheek_r')} />
          <path d="M126 144 Q160 172 194 144" fill="none" stroke={S} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      );

    case 'fox':
      return (
        <g>
          {/* Bushy Tail */}
          <path d="M210 232 Q284 222 276 154 Q250 144 234 176 Q216 204 202 216 Z" {...reg('tail')} />
          <path d="M262 154 Q280 154 276 184 Q256 182 252 164 Z" {...reg('tail_tip')} />
          {/* Body */}
          <ellipse cx="152" cy="224" rx="54" ry="48" {...reg('body')} />
          <ellipse cx="152" cy="230" rx="28" ry="32" {...reg('belly')} />
          {/* Ears */}
          <polygon points="94,104 98,42 136,80" {...reg('ear_l')} />
          <polygon points="210,104 206,42 168,80" {...reg('ear_r')} />
          {/* Head */}
          <path d="M90 120 C90 76 214 76 214 120 C214 152 178 168 152 170 C126 168 90 152 90 120 Z" {...reg('head')} />
          {/* White Cheeks */}
          <path d="M92 124 Q122 128 148 168 Q106 164 92 124 Z" {...reg('cheek_l')} />
          <path d="M212 124 Q182 128 156 168 Q198 164 212 124 Z" {...reg('cheek_r')} />
          <circle cx="132" cy="116" r="5" fill={S} />
          <circle cx="172" cy="116" r="5" fill={S} />
          <circle cx="152" cy="158" r="8" fill={S} />
        </g>
      );

    case 'camel':
      return (
        <g>
          {/* Body with Hump */}
          <path d="M90 198 C90 164 126 162 142 142 C158 112 192 112 204 148 C222 158 242 174 238 210 C234 240 202 246 164 246 C120 246 90 232 90 198 Z" {...reg('body')} />
          {/* Legs */}
          <rect x="108" y="236" width="18" height="58" rx="8" {...reg('leg_1')} />
          <rect x="136" y="236" width="18" height="58" rx="8" {...reg('leg_2')} />
          <rect x="184" y="236" width="18" height="58" rx="8" {...reg('leg_3')} />
          <rect x="210" y="236" width="18" height="58" rx="8" {...reg('leg_4')} />
          {/* Neck & Head */}
          <path d="M88 198 Q62 186 64 128 L88 128 Q90 166 112 178 Z" {...reg('neck')} />
          <ellipse cx="78" cy="108" rx="34" ry="26" {...reg('head')} />
          <ellipse cx="60" cy="114" rx="18" ry="12" {...reg('muzzle')} />
          <ellipse cx="98" cy="84" rx="8" ry="12" {...reg('ear')} />
          {/* Saddle blanket */}
          <path d="M144 162 Q174 146 202 162 L198 206 L148 206 Z" {...reg('saddle')} />
          <circle cx="72" cy="100" r="4.5" fill={S} />
          <path d="M52 116 Q60 124 70 116" fill="none" stroke={S} strokeWidth={3} strokeLinecap="round" />
        </g>
      );

    case 'sheep':
      return (
        <g>
          {/* Legs */}
          <rect x="116" y="242" width="20" height="46" rx="9" {...reg('leg_l')} />
          <rect x="184" y="242" width="20" height="46" rx="9" {...reg('leg_r')} />
          {/* Fluffy Wool Cloud Body */}
          <path
            d="M110 156 C90 156 80 178 90 198 C78 218 96 244 120 242 C136 258 184 258 200 242 C224 244 242 218 230 198 C240 178 228 156 208 156 Z"
            {...reg('wool')}
          />
          {/* Ears */}
          <ellipse cx="96" cy="126" rx="22" ry="11" transform="rotate(-20 96 126)" {...reg('ear_l')} />
          <ellipse cx="224" cy="126" rx="22" ry="11" transform="rotate(20 224 126)" {...reg('ear_r')} />
          {/* Head */}
          <ellipse cx="160" cy="136" rx="44" ry="42" {...reg('head')} />
          {/* Fluffy Top Wool */}
          <path d="M126 106 C126 84 150 80 160 92 C170 80 194 84 194 106 C182 114 138 114 126 106 Z" {...reg('top_wool')} />
          <circle cx="144" cy="134" r="5" fill={S} />
          <circle cx="176" cy="134" r="5" fill={S} />
          <path d="M150 152 Q160 160 170 152" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'penguin':
      return (
        <g>
          {/* Feet */}
          <ellipse cx="126" cy="274" rx="26" ry="12" {...reg('foot_l')} />
          <ellipse cx="194" cy="274" rx="26" ry="12" {...reg('foot_r')} />
          {/* Flippers */}
          <ellipse cx="86" cy="192" rx="18" ry="44" transform="rotate(24 86 192)" {...reg('wing_l')} />
          <ellipse cx="234" cy="192" rx="18" ry="44" transform="rotate(-24 234 192)" {...reg('wing_r')} />
          {/* Outer Body */}
          <ellipse cx="160" cy="176" rx="68" ry="96" {...reg('body')} />
          {/* White Belly */}
          <ellipse cx="160" cy="196" rx="46" ry="66" {...reg('belly')} />
          {/* Scarf */}
          <rect x="112" y="138" width="96" height="20" rx="10" {...reg('scarf')} />
          <path d="M180 156 L196 198 L174 202 L166 158 Z" {...reg('scarf_tail')} />
          {/* Beak */}
          <polygon points="146,118 174,118 160,136" {...reg('beak')} />
          {/* Eyes */}
          <circle cx="136" cy="104" r="6" fill={S} />
          <circle cx="184" cy="104" r="6" fill={S} />
          <circle cx="138" cy="102" r="2" fill="#FFFFFF" />
          <circle cx="186" cy="102" r="2" fill="#FFFFFF" />
        </g>
      );

    case 'whale':
      return (
        <g>
          {/* Water Spout */}
          <path d="M148 118 Q134 72 104 78 Q122 52 148 82 Q166 52 188 78 Q162 72 152 118 Z" {...reg('spout')} />
          {/* Tail */}
          <path d="M222 184 Q266 154 276 124 Q246 126 236 146 Q244 120 218 110 Q218 148 214 172 Z" {...reg('tail')} />
          {/* Whale Body */}
          <path d="M46 196 C46 122 158 106 218 158 C236 174 232 218 190 226 C132 236 46 236 46 196 Z" {...reg('body')} />
          {/* Belly */}
          <path d="M54 204 Q124 226 198 214 Q168 234 114 232 Q70 230 54 204 Z" {...reg('belly')} />
          {/* Fin */}
          <path d="M132 198 Q160 202 162 238 Q134 236 132 198 Z" {...reg('fin')} />
          {/* Eye & Smile */}
          <circle cx="92" cy="176" r="6" fill={S} />
          <path d="M54 196 Q74 208 98 196" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'zebra':
      return (
        <g>
          <ellipse cx="170" cy="218" rx="64" ry="46" {...reg('body')} />
          <rect x="116" y="246" width="22" height="48" rx="10" {...reg('leg_l')} />
          <rect x="196" y="246" width="22" height="48" rx="10" {...reg('leg_r')} />
          <path d="M114 106 L152 106 L166 206 L112 214 Z" {...reg('neck')} />
          <path d="M140 60 Q168 72 164 114 L142 114 Z" {...reg('mane')} />
          <polygon points="106,72 114,42 130,66" {...reg('ear_l')} />
          <polygon points="134,66 148,42 154,72" {...reg('ear_r')} />
          <path d="M96 86 C96 62 156 62 156 90 L144 134 C138 148 100 148 92 132 Z" {...reg('head')} />
          {/* Stripes */}
          <path d="M144 176 L160 206 L176 176 Z" {...reg('stripe_1')} />
          <path d="M182 176 L196 208 L210 178 Z" {...reg('stripe_2')} />
          <path d="M124 132 L148 138 L124 148 Z" {...reg('stripe_3')} />
          <circle cx="116" cy="92" r="5" fill={S} />
          <circle cx="140" cy="92" r="5" fill={S} />
        </g>
      );

    case 'turtle':
      return (
        <g>
          {/* Legs & Tail */}
          <ellipse cx="106" cy="242" rx="22" ry="16" {...reg('leg_l')} />
          <ellipse cx="204" cy="242" rx="22" ry="16" {...reg('leg_r')} />
          <polygon points="234,218 268,224 234,234" {...reg('tail')} />
          {/* Head */}
          <path d="M84 200 Q46 196 46 164 Q46 138 76 138 Q104 138 106 176 Z" {...reg('head')} />
          {/* Shell */}
          <path d="M88 214 C88 124 234 124 234 214 Z" {...reg('shell')} />
          {/* Shell Patches */}
          <polygon points="140,152 182,152 194,186 161,202 128,186" {...reg('patch_center')} />
          <polygon points="104,196 126,186 138,214 96,214" {...reg('patch_l')} />
          <polygon points="218,196 196,186 184,214 226,214" {...reg('patch_r')} />
          {/* Rim */}
          <rect x="82" y="210" width="158" height="18" rx="9" {...reg('shell_rim')} />
          <circle cx="68" cy="158" r="5" fill={S} />
          <path d="M52 178 Q64 186 76 178" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'duck':
      return (
        <g>
          {/* Feet */}
          <path d="M126 254 L126 280 M112 280 L142 280" stroke={S} strokeWidth={5} strokeLinecap="round" />
          <path d="M186 254 L186 280 M172 280 L202 280" stroke={S} strokeWidth={5} strokeLinecap="round" />
          {/* Body */}
          <path d="M88 194 C88 158 176 158 214 176 L246 156 Q244 214 206 244 C156 266 88 248 88 194 Z" {...reg('body')} />
          {/* Wing */}
          <path d="M132 184 Q188 178 196 214 Q162 232 132 208 Z" {...reg('wing')} />
          {/* Head */}
          <circle cx="122" cy="120" r="46" {...reg('head')} />
          {/* Beak */}
          <path d="M78 118 Q44 122 50 138 Q68 144 86 134 Z" {...reg('beak')} />
          <circle cx="106" cy="108" r="5.5" fill={S} />
          <circle cx="108" cy="106" r="2" fill="#FFFFFF" />
        </g>
      );

    case 'falcon':
      return (
        <g>
          {/* Tail */}
          <polygon points="136,232 160,292 184,232" {...reg('tail')} />
          {/* Wings */}
          <path d="M116 144 Q42 104 34 176 Q74 200 120 184 Z" {...reg('wing_l')} />
          <path d="M204 144 Q278 104 286 176 Q246 200 200 184 Z" {...reg('wing_r')} />
          {/* Body */}
          <ellipse cx="160" cy="192" rx="48" ry="56" {...reg('body')} />
          <ellipse cx="160" cy="198" rx="28" ry="34" {...reg('chest')} />
          {/* Head */}
          <circle cx="160" cy="112" r="40" {...reg('head')} />
          {/* Beak */}
          <polygon points="150,116 170,116 160,138" {...reg('beak')} />
          <circle cx="142" cy="104" r="5" fill={S} />
          <circle cx="178" cy="104" r="5" fill={S} />
        </g>
      );

    default:
      return null;
  }
}

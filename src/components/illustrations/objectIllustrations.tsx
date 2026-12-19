import React from 'react';
import { IllustrationRendererProps } from './animalIllustrations';

export function renderObjectIllustration(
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
    case 'apple':
      return (
        <g>
          <rect x="152" y="48" width="16" height="44" rx="6" {...reg('stem')} />
          <path d="M168 68 Q216 42 222 76 Q196 96 168 78 Z" {...reg('leaf')} />
          <path
            d="M160 98 C120 76 68 106 72 172 C76 236 118 274 148 264 C156 261 164 261 172 264 C202 274 244 236 248 172 C252 106 200 76 160 98 Z"
            {...reg('body')}
          />
          <circle cx="132" cy="166" r="5.5" fill={S} />
          <circle cx="188" cy="166" r="5.5" fill={S} />
          <path d="M142 188 Q160 202 178 188" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'corn':
      return (
        <g>
          <ellipse cx="160" cy="150" rx="46" ry="96" {...reg('cob')} />
          <line x1="126" y1="106" x2="194" y2="106" stroke={S} strokeWidth={3} />
          <line x1="118" y1="142" x2="202" y2="142" stroke={S} strokeWidth={3} />
          <line x1="120" y1="178" x2="200" y2="178" stroke={S} strokeWidth={3} />
          <line x1="146" y1="68" x2="146" y2="210" stroke={S} strokeWidth={3} />
          <line x1="174" y1="68" x2="174" y2="210" stroke={S} strokeWidth={3} />
          <path d="M114 164 Q76 184 96 254 Q134 266 156 248 Q128 218 114 164 Z" {...reg('leaf_l')} />
          <path d="M206 164 Q244 184 224 254 Q186 266 164 248 Q192 218 206 164 Z" {...reg('leaf_r')} />
        </g>
      );

    case 'sun':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <polygon
              key={deg}
              points="148,46 172,46 160,18"
              transform={`rotate(${deg} 160 160)`}
              {...reg(`ray_${i}`)}
            />
          ))}
          <circle cx="160" cy="160" r="76" {...reg('core')} />
          <circle cx="136" cy="148" r="6" fill={S} />
          <circle cx="184" cy="148" r="6" fill={S} />
          <circle cx="118" cy="166" r="10" {...reg('cheek_l')} />
          <circle cx="202" cy="166" r="10" {...reg('cheek_r')} />
          <path d="M138 176 Q160 196 182 176" fill="none" stroke={S} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      );

    case 'airplane':
      return (
        <g>
          <polygon points="104,138 164,58 196,58 166,138" {...reg('wing_top')} />
          <polygon points="116,184 166,264 198,264 168,184" {...reg('wing_bottom')} />
          <polygon points="222,140 264,104 282,104 258,154" {...reg('tail_fin')} />
          <path d="M44 162 C44 134 114 130 202 138 L266 148 L266 176 L202 186 C114 194 44 190 44 162 Z" {...reg('body')} />
          <circle cx="110" cy="160" r="11" {...reg('win_1')} />
          <circle cx="144" cy="160" r="11" {...reg('win_2')} />
          <circle cx="178" cy="160" r="11" {...reg('win_3')} />
        </g>
      );

    case 'envelope':
      return (
        <g>
          <rect x="46" y="88" width="228" height="148" rx="18" {...reg('body')} />
          <polygon points="52,94 160,174 268,94" {...reg('flap')} />
          <circle cx="160" cy="176" r="24" {...reg('seal')} />
          <path d="M150 176 L158 184 L172 168" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'cloud':
      return (
        <g>
          <path
            d="M84 218 C50 218 34 188 48 160 C56 142 74 134 90 136 C98 100 134 82 168 92 C194 98 214 118 220 142 C248 140 274 160 274 186 C274 206 254 218 228 218 Z"
            {...reg('cloud')}
          />
          <circle cx="132" cy="156" r="6" fill={S} />
          <circle cx="184" cy="156" r="6" fill={S} />
          <path d="M142 178 Q158 192 174 178" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
          <path d="M98 242 Q90 264 102 268 Q114 264 98 242 Z" {...reg('drop_1')} />
          <path d="M158 248 Q150 270 162 274 Q174 270 158 248 Z" {...reg('drop_2')} />
          <path d="M218 242 Q210 264 222 268 Q234 264 218 242 Z" {...reg('drop_3')} />
        </g>
      );

    case 'moon':
      return (
        <g>
          <circle cx="160" cy="160" r="102" {...reg('moon')} />
          <circle cx="116" cy="118" r="18" {...reg('crater_1')} />
          <circle cx="204" cy="134" r="14" {...reg('crater_2')} />
          <circle cx="182" cy="208" r="22" {...reg('crater_3')} />
          <circle cx="136" cy="158" r="5.5" fill={S} />
          <circle cx="184" cy="158" r="5.5" fill={S} />
          <path d="M142 182 Q160 196 178 182" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'book':
      return (
        <g>
          <path d="M44 82 Q102 68 160 88 L160 250 Q102 232 44 246 Z" {...reg('page_l')} />
          <path d="M276 82 Q218 68 160 88 L160 250 Q218 232 276 246 Z" {...reg('page_r')} />
          <rect x="34" y="242" width="252" height="18" rx="6" {...reg('cover')} />
          <line x1="68" y1="122" x2="134" y2="122" stroke={S} strokeWidth={4} strokeLinecap="round" />
          <line x1="68" y1="152" x2="134" y2="152" stroke={S} strokeWidth={4} strokeLinecap="round" />
          <line x1="186" y1="122" x2="252" y2="122" stroke={S} strokeWidth={4} strokeLinecap="round" />
          <line x1="186" y1="152" x2="252" y2="152" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'lemon':
      return (
        <g>
          <path d="M168 78 Q216 52 224 88 Q192 104 168 88 Z" {...reg('leaf')} />
          <path d="M52 164 C66 102 254 102 268 164 C254 228 66 228 52 164 Z" {...reg('body')} />
          <circle cx="136" cy="156" r="5.5" fill={S} />
          <circle cx="184" cy="156" r="5.5" fill={S} />
          <path d="M144 178 Q160 190 176 178" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'banana':
      return (
        <g>
          <path
            d="M84 226 C154 248 236 184 246 84 L224 72 C202 152 146 194 74 188 Z"
            {...reg('banana')}
          />
          <rect x="226" y="54" width="22" height="24" rx="6" {...reg('tip')} />
        </g>
      );

    case 'star':
      return (
        <g>
          <polygon
            points="160,36 196,112 280,124 220,182 234,266 160,226 86,266 100,182 40,124 124,112"
            {...reg('star')}
          />
          <circle cx="138" cy="148" r="6" fill={S} />
          <circle cx="182" cy="148" r="6" fill={S} />
          <path d="M142 174 Q160 190 178 174" fill="none" stroke={S} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      );

    case 'crescent':
      return (
        <g>
          <path
            d="M204 54 C118 54 64 114 64 166 C64 232 126 274 204 266 C150 248 128 206 128 160 C128 114 150 72 204 54 Z"
            {...reg('crescent')}
          />
          <polygon points="228,98 238,122 264,124 244,142 250,168 228,154 206,168 212,142 192,124 218,122" {...reg('star')} />
        </g>
      );

    case 'flower':
      return (
        <g>
          <rect x="152" y="176" width="16" height="106" rx="8" {...reg('stem')} />
          <path d="M168 228 Q224 206 218 242 Q188 260 168 242 Z" {...reg('leaf_r')} />
          <path d="M152 228 Q96 206 102 242 Q132 260 152 242 Z" {...reg('leaf_l')} />
          <circle cx="160" cy="74" r="32" {...reg('petal_1')} />
          <circle cx="212" cy="112" r="32" {...reg('petal_2')} />
          <circle cx="192" cy="168" r="32" {...reg('petal_3')} />
          <circle cx="128" cy="168" r="32" {...reg('petal_4')} />
          <circle cx="108" cy="112" r="32" {...reg('petal_5')} />
          <circle cx="160" cy="126" r="36" {...reg('center')} />
          <circle cx="148" cy="120" r="4.5" fill={S} />
          <circle cx="172" cy="120" r="4.5" fill={S} />
          <path d="M148 136 Q160 146 172 136" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'hand':
      return (
        <g>
          <path
            d="M98 164 L98 92 A14 14 0 0 1 126 92 L126 146 L126 66 A14 14 0 0 1 154 66 L154 142 L154 58 A14 14 0 0 1 182 58 L182 146 L182 78 A14 14 0 0 1 210 78 L210 170 L236 146 A14 14 0 0 1 256 166 L214 226 C198 258 178 270 152 270 C116 270 98 242 98 206 Z"
            {...reg('hand')}
          />
          <circle cx="156" cy="204" r="24" {...reg('palm_heart')} />
        </g>
      );

    case 'ball':
      return (
        <g>
          <circle cx="160" cy="160" r="100" {...reg('ball')} />
          <path d="M160 60 Q206 160 160 260 Q114 160 160 60 Z" {...reg('stripe_center')} />
          <path d="M74 112 Q160 148 246 112" fill="none" stroke={S} strokeWidth={4.5} />
          <path d="M74 208 Q160 172 246 208" fill="none" stroke={S} strokeWidth={4.5} />
          <circle cx="160" cy="160" r="22" {...reg('center_dot')} />
        </g>
      );

    case 'grapes':
      return (
        <g>
          <rect x="152" y="42" width="14" height="36" rx="6" {...reg('stem')} />
          <path d="M166 56 Q216 36 220 72 Q190 88 166 68 Z" {...reg('leaf')} />
          <circle cx="122" cy="112" r="28" {...reg('g_1')} />
          <circle cx="160" cy="112" r="28" {...reg('g_2')} />
          <circle cx="198" cy="112" r="28" {...reg('g_3')} />
          <circle cx="140" cy="158" r="28" {...reg('g_4')} />
          <circle cx="180" cy="158" r="28" {...reg('g_5')} />
          <circle cx="160" cy="204" r="28" {...reg('g_6')} />
          <circle cx="160" cy="248" r="24" {...reg('g_7')} />
        </g>
      );

    case 'ice_cream':
      return (
        <g>
          <polygon points="108,162 212,162 160,286" {...reg('cone')} />
          <circle cx="124" cy="144" r="36" {...reg('scoop_1')} />
          <circle cx="196" cy="144" r="36" {...reg('scoop_2')} />
          <circle cx="160" cy="106" r="40" {...reg('scoop_top')} />
          <circle cx="160" cy="60" r="14" {...reg('cherry')} />
        </g>
      );

    case 'juice':
      return (
        <g>
          <path d="M172 104 L198 44 L224 44" fill="none" stroke={S} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="94,104 226,104 206,272 114,272" {...reg('cup')} />
          <rect x="86" y="92" width="148" height="22" rx="10" {...reg('lid')} />
          <circle cx="160" cy="190" r="34" {...reg('badge')} />
          <path d="M150 184 L172 184 M156 172 L166 172" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    case 'kite':
      return (
        <g>
          <path d="M160 246 Q188 268 156 292" fill="none" stroke={S} strokeWidth={4.5} strokeLinecap="round" />
          <polygon points="160,42 248,136 160,248 72,136" {...reg('kite_body')} />
          <polygon points="160,42 248,136 160,136" {...reg('kite_tr')} />
          <polygon points="72,136 160,136 160,248" {...reg('kite_bl')} />
          <polygon points="142,262 178,262 160,282" {...reg('bow_1')} />
        </g>
      );

    case 'nose':
      return (
        <g>
          <circle cx="160" cy="160" r="96" {...reg('face')} />
          <circle cx="122" cy="134" r="10" fill={S} />
          <circle cx="198" cy="134" r="10" fill={S} />
          <path d="M160 132 L144 182 Q160 198 176 182 Z" {...reg('nose')} />
          <path d="M126 210 Q160 232 194 210" fill="none" stroke={S} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      );

    case 'orange':
      return (
        <g>
          <path d="M160 76 Q210 48 218 82 Q190 98 160 84 Z" {...reg('leaf')} />
          <circle cx="160" cy="170" r="88" {...reg('orange')} />
          <circle cx="136" cy="160" r="5.5" fill={S} />
          <circle cx="184" cy="160" r="5.5" fill={S} />
          <path d="M142 184 Q160 198 178 184" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'queen':
      return (
        <g>
          <polygon points="88,118 76,56 122,88 160,42 198,88 244,56 232,118" {...reg('crown')} />
          <circle cx="160" cy="78" r="10" {...reg('gem_center')} />
          <circle cx="114" cy="96" r="8" {...reg('gem_l')} />
          <circle cx="206" cy="96" r="8" {...reg('gem_r')} />
          <circle cx="160" cy="182" r="68" {...reg('face')} />
          <circle cx="136" cy="176" r="5.5" fill={S} />
          <circle cx="184" cy="176" r="5.5" fill={S} />
          <path d="M142 204 Q160 218 178 204" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'umbrella':
      return (
        <g>
          <path d="M160 162 L160 256 Q160 280 134 274 Q122 270 126 254" fill="none" stroke={S} strokeWidth={8} strokeLinecap="round" />
          <path d="M52 162 C52 94 268 94 268 162 Q232 146 196 162 Q160 146 124 162 Q88 146 52 162 Z" {...reg('canopy')} />
          <path d="M124 162 Q160 146 196 162 C192 94 128 94 124 162 Z" {...reg('panel_center')} />
          <rect x="154" y="62" width="12" height="22" rx="6" {...reg('tip')} />
        </g>
      );

    case 'violin':
      return (
        <g>
          <rect x="148" y="42" width="24" height="86" rx="8" {...reg('neck')} />
          <path
            d="M126 126 C88 126 84 168 114 182 C80 202 82 266 160 266 C238 266 240 202 206 182 C236 168 232 126 194 126 Z"
            {...reg('body')}
          />
          <rect x="144" y="218" width="32" height="44" rx="6" {...reg('tailpiece')} />
          <line x1="154" y1="54" x2="154" y2="218" stroke={S} strokeWidth={2.5} />
          <line x1="166" y1="54" x2="166" y2="218" stroke={S} strokeWidth={2.5} />
        </g>
      );

    case 'xylophone':
      return (
        <g>
          <rect x="44" y="136" width="232" height="24" rx="10" {...reg('frame_top')} />
          <rect x="44" y="206" width="232" height="24" rx="10" {...reg('frame_bottom')} />
          <rect x="64" y="88" width="32" height="162" rx="12" {...reg('bar_1')} />
          <rect x="106" y="102" width="32" height="148" rx="12" {...reg('bar_2')} />
          <rect x="148" y="114" width="32" height="136" rx="12" {...reg('bar_3')} />
          <rect x="190" y="126" width="32" height="124" rx="12" {...reg('bar_4')} />
          <rect x="232" y="138" width="32" height="112" rx="12" {...reg('bar_5')} />
        </g>
      );

    case 'yoyo':
      return (
        <g>
          <path d="M160 28 L160 96" stroke={S} strokeWidth={5} strokeLinecap="round" />
          <circle cx="160" cy="186" r="88" {...reg('outer')} />
          <circle cx="160" cy="186" r="56" {...reg('middle')} />
          <polygon points="160,148 172,174 200,178 180,196 184,224 160,210 136,224 140,196 120,178 148,174" {...reg('star')} />
        </g>
      );

    case 'rocket':
      return (
        <g>
          {/* Exhaust Flame */}
          <path d="M132 232 Q160 296 188 232 Z" {...reg('flame')} />
          {/* Side Fins */}
          <path d="M114 186 Q64 204 72 248 L120 226 Z" {...reg('fin_l')} />
          <path d="M206 186 Q256 204 248 248 L200 226 Z" {...reg('fin_r')} />
          {/* Rocket Body */}
          <path d="M160 36 C214 84 214 174 200 232 L120 232 C106 174 106 84 160 36 Z" {...reg('body')} />
          {/* Nose Cone */}
          <path d="M160 36 C188 60 198 84 202 104 L118 104 C122 84 132 60 160 36 Z" {...reg('nose_cone')} />
          {/* Window */}
          <circle cx="160" cy="152" r="28" {...reg('window_rim')} />
          <circle cx="160" cy="152" r="18" {...reg('window_glass')} />
          {/* Stars */}
          <circle cx="62" cy="86" r="10" {...reg('star_1')} />
          <circle cx="258" cy="108" r="12" {...reg('star_2')} />
        </g>
      );

    case 'castle':
      return (
        <g>
          {/* Side Towers */}
          <rect x="46" y="128" width="54" height="148" rx="6" {...reg('tower_l')} />
          <polygon points="38,128 73,66 108,128" {...reg('roof_l')} />
          <rect x="220" y="128" width="54" height="148" rx="6" {...reg('tower_r')} />
          <polygon points="212,128 247,66 282,128" {...reg('roof_r')} />
          {/* Main Keep */}
          <rect x="96" y="148" width="128" height="128" {...reg('main_wall')} />
          {/* Center Spire */}
          <rect x="132" y="96" width="56" height="54" {...reg('center_tower')} />
          <polygon points="124,96 160,36 196,96" {...reg('roof_center')} />
          {/* Flag */}
          <line x1="160" y1="36" x2="160" y2="14" stroke={S} strokeWidth={4} />
          <polygon points="160,14 192,22 160,30" {...reg('flag')} />
          {/* Gate */}
          <path d="M132 276 L132 214 A28 28 0 0 1 188 214 L188 276 Z" {...reg('gate')} />
          <circle cx="73" cy="176" r="11" {...reg('win_l')} />
          <circle cx="247" cy="176" r="11" {...reg('win_r')} />
        </g>
      );

    case 'butterfly':
      return (
        <g>
          {/* Antennae */}
          <path d="M148 92 Q126 52 108 58" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
          <path d="M172 92 Q194 52 212 58" fill="none" stroke={S} strokeWidth={4} strokeLinecap="round" />
          {/* Upper Wings */}
          <path d="M148 138 C102 68 34 78 46 146 C54 184 114 182 148 164 Z" {...reg('wing_tl')} />
          <path d="M172 138 C218 68 286 78 274 146 C266 184 206 182 172 164 Z" {...reg('wing_tr')} />
          {/* Lower Wings */}
          <path d="M148 168 C104 176 58 214 78 252 C98 280 144 246 150 198 Z" {...reg('wing_bl')} />
          <path d="M172 168 C216 176 262 214 242 252 C222 280 176 246 170 198 Z" {...reg('wing_br')} />
          {/* Wing Dots */}
          <circle cx="90" cy="128" r="16" {...reg('dot_tl')} />
          <circle cx="230" cy="128" r="16" {...reg('dot_tr')} />
          <circle cx="104" cy="224" r="12" {...reg('dot_bl')} />
          <circle cx="216" cy="224" r="12" {...reg('dot_br')} />
          {/* Body & Head */}
          <ellipse cx="160" cy="176" rx="16" ry="62" {...reg('body')} />
          <circle cx="160" cy="102" r="20" {...reg('head')} />
          <circle cx="153" cy="98" r="3.5" fill={S} />
          <circle cx="167" cy="98" r="3.5" fill={S} />
        </g>
      );

    case 'dinosaur':
      return (
        <g>
          {/* Back Spikes */}
          <polygon points="122,120 138,94 152,126" {...reg('spike_1')} />
          <polygon points="154,126 174,102 186,136" {...reg('spike_2')} />
          <polygon points="188,144 210,126 216,158" {...reg('spike_3')} />
          {/* Tail & Body */}
          <path d="M206 188 C246 198 274 224 276 248 C244 252 212 246 186 246 L112 246 C84 246 74 212 88 176 C94 142 92 86 112 66 C134 44 176 58 176 92 C176 112 154 122 142 122 C140 144 176 164 206 188 Z" {...reg('body')} />
          {/* Belly */}
          <path d="M98 186 Q132 184 148 242 L106 242 Q88 218 98 186 Z" {...reg('belly')} />
          {/* Spots */}
          <circle cx="162" cy="196" r="12" {...reg('spot_1')} />
          <circle cx="192" cy="212" r="9" {...reg('spot_2')} />
          {/* Legs */}
          <rect x="104" y="242" width="26" height="40" rx="10" {...reg('leg_l')} />
          <rect x="160" y="242" width="26" height="40" rx="10" {...reg('leg_r')} />
          {/* Eye & Smile */}
          <circle cx="132" cy="82" r="5" fill={S} />
          <path d="M148 102 Q162 110 172 100" fill="none" stroke={S} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );

    default:
      return null;
  }
}

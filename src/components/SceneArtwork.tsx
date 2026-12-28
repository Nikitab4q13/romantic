export type SceneKind = 'intro' | 'forest' | 'garden' | 'lake' | 'castle';

const stars = [
  [42, 70, 2], [105, 121, 1.5], [181, 54, 2], [236, 150, 1.5], [302, 81, 2], [366, 44, 1], [423, 129, 2], [500, 60, 1.5], [570, 113, 1], [646, 47, 2], [712, 132, 1.5], [777, 77, 2], [847, 120, 1], [909, 56, 1.7], [979, 148, 1.3], [1042, 67, 2], [1117, 111, 1.5], [1160, 43, 1], [83, 242, 1], [280, 207, 1], [487, 200, 1], [732, 204, 1], [914, 233, 1], [1090, 214, 1],
];

function Fireflies() {
  return <g className="art-fireflies" fill="#d5ffbc">
    <circle cx="111" cy="510" r="3" /><circle cx="277" cy="430" r="2.4" />
    <circle cx="998" cy="480" r="2.6" /><circle cx="1080" cy="357" r="2" />
    <circle cx="790" cy="560" r="2" /><circle cx="395" cy="590" r="2.3" />
  </g>;
}

function Trees({ far = false }: { far?: boolean }) {
  const fill = far ? '#263c57' : '#111d31';
  const opacity = far ? 0.78 : 1;
  return <g fill={fill} opacity={opacity} stroke="#63809a" strokeOpacity={far ? 0.12 : 0.2} strokeWidth="3">
    <path d="M0 530 64 365l-40 7 82-184 81 184-44-8 67 166v270H0Z" />
    <path d="m155 600 60-196-38 7 80-169 76 169-39-7 72 196v200H155Z" />
    <path d="m942 570 67-200-42 6 79-175 83 175-43-6 69 200v230H942Z" />
    <path d="m1050 620 55-182-36 6 69-158 70 158-36-6 62 182v180h-184Z" />
  </g>;
}

function ForestArt() {
  return <>
    <Trees far />
    <path d="M0 568Q245 503 477 585T903 555q178-46 297 14v231H0Z" fill="url(#hill)" />
    <path d="M0 646Q232 584 431 650t420-6q212-70 349 18v168H0Z" fill="#102236" />
    <path d="M505 800q53-143 22-205-35-66-12-146 13-44 53-95-26 77-7 122 22 51 3 107-20 68-4 108 19 48 30 109Z" fill="url(#pathway)" opacity=".8" />
    <path d="M505 800q39-146 3-210" fill="none" stroke="#b6cba3" strokeOpacity=".23" strokeWidth="2" />
    <Trees />
    <g fill="none" stroke="#9bd5c3" strokeLinecap="round" strokeOpacity=".54">
      <path d="M105 603q-12-82 5-132m4 102q28-42 41-46m-45 19q-22-35-31-39" />
      <path d="M1075 620q13-92-4-145m8 115q-23-32-37-35m34 6q28-39 40-42" />
    </g>
    <g fill="#a5e7d2" className="art-blooms">
      <circle cx="110" cy="594" r="5" /><circle cx="148" cy="526" r="4" /><circle cx="1020" cy="586" r="5" /><circle cx="1080" cy="482" r="4" />
      <circle cx="188" cy="693" r="3" /><circle cx="930" cy="691" r="4" />
    </g>
    <Fireflies />
  </>;
}

function GardenArt() {
  return <>
    <path d="M0 542q184-99 357-15t330-1q235-101 513 11v263H0Z" fill="#162741" />
    <path d="M0 632q165-83 317 0t312 1q169-91 326-12t245 1v178H0Z" fill="#102337" />
    <path d="M0 710q203-77 362 0t310-4q201-72 528 5v99H0Z" fill="#0c1d2b" />
    <path d="M377 800q92-120 196-149 121-34 247 149Z" fill="#203247" opacity=".55" />
    <g fill="none" stroke="#557e79" strokeWidth="6" strokeLinecap="round">
      <path d="M18 685q31-234 99-262 74 31 90 272M25 600q90-26 167 15M28 544q91-26 162 12" />
      <path d="M1008 682q22-229 89-266 70 39 85 275m-173-93q85-34 162 5m-156-71q81-33 150 3" />
    </g>
    <g fill="none" stroke="#a8d1b3" strokeOpacity=".45" strokeLinecap="round">
      <path d="M164 650q34-99 102-115m-79 90q14-91 79-145m-71 204q63-74 129-67m698 37q-34-91-101-112m77 90q-10-87-76-147m72 205q-64-69-129-63" strokeWidth="3" />
    </g>
    <g className="art-blooms">
      <Flower x={134} y={677} color="#e7c4f4" />
      <Flower x={270} y={720} color="#90e0d1" />
      <Flower x={1016} y={685} color="#f0c5d5" />
      <Flower x={887} y={722} color="#c3bbf2" />
      <Flower x={566} y={702} color="#efd49d" />
      <Flower x={704} y={732} color="#a6d9ce" />
    </g>
    <g fill="#f7dca3" opacity=".82">
      <circle cx="83" cy="622" r="10" /><circle cx="1110" cy="616" r="11" /><circle cx="942" cy="739" r="7" />
    </g>
    <Fireflies />
  </>;
}

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 27v45" stroke="#6da899" strokeWidth="3" />
    <path d="M0 50q-22-18-29-8 7 18 29 14m1-19q18-20 27-9-5 19-25 16" fill="#4e8d7f" />
    <circle cx="0" cy="0" r="11" fill={color} opacity=".22" />
    <g fill={color}>
      <ellipse cy="-10" rx="5" ry="9" /><ellipse cy="10" rx="5" ry="9" /><ellipse cx="10" rx="9" ry="5" /><ellipse cx="-10" rx="9" ry="5" />
      <ellipse cx="7" cy="-7" rx="5" ry="8" transform="rotate(45 7 -7)" /><ellipse cx="-7" cy="7" rx="5" ry="8" transform="rotate(45 -7 7)" />
    </g><circle r="4" fill="#ffe8a9" />
  </g>;
}

function LakeArt() {
  return <>
    <path d="m0 468 127-146 84 95 167-213 182 242 117-149 131 166 122-186 270 199v148H0Z" fill="#1d2b48" />
    <path d="m0 512 151-101 138 88 159-142 205 151 120-119 189 111 125-86 113 99v125H0Z" fill="#24334d" />
    <path d="M0 540q158-24 316 5t339-2q227-28 545 10v247H0Z" fill="url(#water)" />
    <path d="M0 616q175-23 348 4t367-1q255-30 485 13M37 663q137-14 228 3m238-13q107-13 195 2m160 21q136-15 235 1" fill="none" stroke="#8bd8d2" strokeOpacity=".26" strokeWidth="2" />
    <path d="M503 548h194l-23 11H517Z" fill="#ffe7a7" opacity=".52" />
    <path d="M544 571h113l-17 8h-79Z" fill="#d1f6e8" opacity=".38" />
    <path d="M580 596h53l-8 5h-36Z" fill="#d1f6e8" opacity=".35" />
    <path d="M0 678q146-56 282-14v136H0Zm950-30q122-34 250 5v147H950Z" fill="#0e202e" />
    <g fill="none" stroke="#4c8c7d" strokeLinecap="round" strokeWidth="4">
      <path d="M58 697q-8-85 20-132m-17 96q28-34 44-35m-47 10q-18-37-28-39" />
      <path d="M1080 697q10-82-16-135m17 96q-29-34-43-35m46 10q17-37 27-39" />
    </g>
    <g fill="#b8e3c9"><circle cx="205" cy="671" r="3" /><circle cx="989" cy="676" r="3" /><circle cx="869" cy="708" r="2" /></g>
    <Fireflies />
  </>;
}

function CastleArt() {
  return <>
    <path d="M0 590q210-75 410-15 177 53 372-8 225-70 418 14v219H0Z" fill="#16253d" />
    <path d="M0 696q195-52 380-8 211 50 411-8 222-62 409 9v111H0Z" fill="#0d1e2d" />
    <path d="M270 720V470h150v250Zm510 0V470h150v250Z" fill="#263247" stroke="#72839a" strokeOpacity=".42" strokeWidth="4" />
    <path d="M390 720V390h420v330Z" fill="#2b384e" stroke="#8391a4" strokeOpacity=".48" strokeWidth="4" />
    <path d="M350 470 345 400h75v70Zm510 0v-70h75l-5 70Z" fill="#263247" stroke="#72839a" strokeOpacity=".42" strokeWidth="4" />
    <path d="M375 400 382 330h58v70Zm450 0-7-70h-58v70Z" fill="#33425a" stroke="#8391a4" strokeOpacity=".46" strokeWidth="4" />
    <path d="M390 390 600 270 810 390Z" fill="#33425a" stroke="#a2afbf" strokeOpacity=".5" strokeWidth="5" />
    <path d="M565 720v-98q0-61 35-61t35 61v98Z" fill="#111c2c" stroke="#c6a76c" strokeWidth="5" />
    <g fill="#f2d594" opacity=".82">
      <path d="M318 520h54v78h-54zM828 520h54v78h-54z" />
      <path d="M474 445h42v70h-42zM684 445h42v70h-42z" />
      <path d="M579 345h42v70h-42z" />
    </g>
    <g fill="#152234" stroke="#d5b776" strokeWidth="3">
      <path d="M330 570q15-24 30 0v28h-30Zm510 0q15-24 30 0v28h-30Z" />
      <path d="M480 490q15-24 30 0v25h-30Zm198 0q15-24 30 0v25h-30Zm-92-118q14-22 28 0v43h-28Z" />
    </g>
    <path d="M0 754q249-72 476-16 102 26 205 0 232-60 519 17v51H0Z" fill="#0a1826" />
    <g fill="#a1e2c6" opacity=".8"><circle cx="354" cy="726" r="3" /><circle cx="870" cy="737" r="4" /><circle cx="302" cy="702" r="2" /><circle cx="925" cy="690" r="2" /></g>
    <Fireflies />
  </>;
}
export default function SceneArtwork({ scene }: { scene: SceneKind }) {
  const isGarden = scene === 'garden';
  const isLake = scene === 'lake';
  const isCastle = scene === 'castle';
  return <svg className={`scene-art scene-art--${scene}`} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#101528" /><stop offset=".55" stopColor="#19233f" /><stop offset="1" stopColor="#293751" /></linearGradient>
      <linearGradient id="hill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#254456" /><stop offset="1" stopColor="#16293a" /></linearGradient>
      <linearGradient id="pathway" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7c9992" /><stop offset="1" stopColor="#b5a78f" /></linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#243e58" /><stop offset=".45" stopColor="#1a394b" /><stop offset="1" stopColor="#102736" /></linearGradient>
      <radialGradient id="moonGlow"><stop stopColor="#f3dfb0" stopOpacity=".36" /><stop offset="1" stopColor="#e9d8bd" stopOpacity="0" /></radialGradient>
      <filter id="softGlow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="17" /></filter>
      <filter id="smallGlow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" /></filter>
      <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#090f1d" stopOpacity=".19" /><stop offset=".53" stopColor="#101629" stopOpacity="0" /><stop offset="1" stopColor="#07131c" stopOpacity=".56" /></linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#sky)" />
    <circle cx="847" cy="206" r="182" fill="url(#moonGlow)" />
    <circle cx="847" cy="206" r="56" fill="#f2dfbd" opacity=".92" />
    <circle cx="829" cy="188" r="54" fill="#d2d0c6" opacity=".15" />
    <g fill="#dfe9ef" opacity=".84">{stars.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}</g>
    <g fill="#d9ecda" opacity=".4">{[[144,158],[338,183],[632,163],[756,270],[1066,242],[100,302],[555,242]].map(([cx,cy],i)=><path key={i} d={`M${cx} ${cy-5}q1 4 5 5q-4 1-5 5q-1-4-5-5q4-1 5-5Z`} />)}</g>
    {isGarden ? <GardenArt /> : isLake ? <LakeArt /> : isCastle ? <CastleArt /> : <ForestArt />}
    <rect width="1200" height="800" fill="url(#vignette)" />
  </svg>;
}

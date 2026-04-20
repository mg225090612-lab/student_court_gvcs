import React, { useState } from 'react';

// =====================================================================
// 증거품 SVG 컴포넌트 (스토리 3용)
// =====================================================================
const EvidenceSVG = ({ id }) => {
  const baseProps = {
    viewBox: '0 0 400 200',
    xmlns: 'http://www.w3.org/2000/svg',
    style: { width: '100%', height: '120px', borderRadius: '4px', background: '#1a1a1a' },
  };

  switch (id) {
    case 1:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#ecf0f1" />
          <rect x="20" y="20" width="360" height="30" fill="#c0392b" />
          <text x="200" y="40" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">부검 감정서 (AUTOPSY REPORT)</text>
          <line x1="30" y1="70" x2="370" y2="70" stroke="#2c3e50" strokeWidth="1" />
          <line x1="30" y1="90" x2="370" y2="90" stroke="#2c3e50" strokeWidth="1" />
          <line x1="30" y1="110" x2="370" y2="110" stroke="#2c3e50" strokeWidth="1" />
          <line x1="30" y1="130" x2="250" y2="130" stroke="#2c3e50" strokeWidth="1" />
          <text x="40" y="160" fill="#c0392b" fontSize="14" fontWeight="bold">⚠ 수면제 성분 검출</text>
          <circle cx="330" cy="160" r="25" fill="none" stroke="#c0392b" strokeWidth="2" />
          <text x="330" y="165" textAnchor="middle" fill="#c0392b" fontSize="10" fontWeight="bold">CONFIDENTIAL</text>
        </svg>
      );
    case 2:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#2c3e50" />
          <rect x="50" y="50" width="300" height="120" fill="#34495e" stroke="#7f8c8d" strokeWidth="2" />
          <rect x="150" y="80" width="100" height="40" fill="#8b4513" />
          <ellipse cx="200" cy="85" rx="30" ry="8" fill="#1a1a1a" />
          <rect x="170" y="75" width="15" height="12" fill="#fff" transform="rotate(25 177 81)" />
          <path d="M 180 85 Q 195 95 210 100" stroke="#6b3410" strokeWidth="3" fill="none" />
          <rect x="80" y="140" width="25" height="6" fill="#95a5a6" transform="rotate(-15 92 143)" />
          <circle cx="85" cy="141" r="4" fill="#c0392b" />
          <circle cx="95" cy="145" r="3" fill="#c0392b" />
          <circle cx="320" cy="75" r="15" fill="#ecf0f1" stroke="#2c3e50" strokeWidth="2" />
          <text x="320" y="79" textAnchor="middle" fill="#2c3e50" fontSize="9" fontWeight="bold">10:45</text>
          <text x="20" y="190" fill="#ecf0f1" fontSize="10">CRIME SCENE - DO NOT CROSS</text>
        </svg>
      );
    case 3:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#1a1a1a" />
          <g transform="translate(200, 100) rotate(-20)">
            <rect x="-80" y="-8" width="120" height="16" fill="#7f8c8d" />
            <rect x="-90" y="-15" width="20" height="30" fill="#95a5a6" />
            <circle cx="-80" cy="0" r="12" fill="#1a1a1a" />
            <rect x="40" y="-20" width="30" height="40" fill="#95a5a6" />
            <rect x="50" y="-10" width="15" height="20" fill="#1a1a1a" />
            <circle cx="-40" cy="-5" r="5" fill="#8b0000" opacity="0.9" />
            <circle cx="-20" cy="3" r="4" fill="#8b0000" opacity="0.9" />
            <circle cx="10" cy="-3" r="6" fill="#8b0000" opacity="0.9" />
            <circle cx="30" cy="2" r="3" fill="#8b0000" opacity="0.9" />
          </g>
          <text x="20" y="30" fill="#e74c3c" fontSize="12" fontWeight="bold">[EXHIBIT 3] 흉기</text>
          <text x="20" y="180" fill="#ecf0f1" fontSize="10">지문 검출: 이진우 (피고인)</text>
        </svg>
      );
    case 4:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#ecf0f1" />
          <text x="20" y="25" fill="#2c3e50" fontSize="12" fontWeight="bold">공장 전력 기록 (10:30 ~ 11:00)</text>
          <line x1="40" y1="160" x2="380" y2="160" stroke="#2c3e50" strokeWidth="1" />
          <line x1="40" y1="50" x2="40" y2="160" stroke="#2c3e50" strokeWidth="1" />
          <polyline points="40,70 100,72 160,68 220,70 225,160 265,160 270,70 330,72 380,70" fill="none" stroke="#e74c3c" strokeWidth="2" />
          <rect x="225" y="55" width="45" height="105" fill="#e74c3c" opacity="0.15" />
          <text x="247" y="50" textAnchor="middle" fill="#c0392b" fontSize="10" fontWeight="bold">정전 구간</text>
          <text x="247" y="180" textAnchor="middle" fill="#c0392b" fontSize="9" fontWeight="bold">10:45 ~ 10:55</text>
          <text x="40" y="180" fill="#7f8c8d" fontSize="8">10:30</text>
          <text x="375" y="180" fill="#7f8c8d" fontSize="8">11:00</text>
        </svg>
      );
    case 5:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#0a0a0a" />
          <rect x="10" y="10" width="380" height="180" fill="none" stroke="#2ecc71" strokeWidth="1" opacity="0.3" />
          <rect x="50" y="40" width="300" height="130" fill="#1a1a1a" />
          <polygon points="100,170 100,80 300,80 300,170" fill="#2c3e50" opacity="0.5" />
          <g transform="translate(180, 110)">
            <circle cx="0" cy="-15" r="10" fill="#bdc3c7" />
            <rect x="-12" y="-5" width="24" height="30" fill="#34495e" />
            <rect x="-18" y="0" width="36" height="15" fill="#8b4513" />
            <circle cx="-22" cy="8" r="3" fill="#ecf0f1" />
            <circle cx="-15" cy="8" r="3" fill="#ecf0f1" />
            <circle cx="-8" cy="8" r="3" fill="#ecf0f1" />
          </g>
          <text x="20" y="30" fill="#2ecc71" fontSize="11" fontFamily="monospace">CAM-03 HALL</text>
          <text x="280" y="30" fill="#e74c3c" fontSize="11" fontFamily="monospace">● REC 22:40</text>
          <circle cx="25" cy="25" r="3" fill="#e74c3c">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      );
    case 6:
      return (
        <svg {...baseProps}>
          <rect width="400" height="200" fill="#34495e" />
          <rect x="100" y="30" width="200" height="140" fill="#8b0000" stroke="#ecf0f1" strokeWidth="2" />
          <rect x="105" y="35" width="190" height="130" fill="#a52a2a" />
          <text x="200" y="80" textAnchor="middle" fill="#f1c40f" fontSize="14" fontWeight="bold">형사소송법</text>
          <line x1="130" y1="95" x2="270" y2="95" stroke="#f1c40f" strokeWidth="1" />
          <text x="200" y="120" textAnchor="middle" fill="#ecf0f1" fontSize="12">제 307 조</text>
          <text x="200" y="140" textAnchor="middle" fill="#ecf0f1" fontSize="10">증거재판주의</text>
          <text x="200" y="190" textAnchor="middle" fill="#bdc3c7" fontSize="9">"합리적 의심이 없는 증거에 의하여야 한다"</text>
        </svg>
      );
    default:
      return null;
  }
};

// =====================================================================
// [스토리 2: 블라인드 저스티스]
// =====================================================================
const Story2 = () => {
  const [phase, setPhase] = useState('intro');
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);
  const [wrongMsg, setWrongMsg] = useState('');
  const [introPage, setIntroPage] = useState(0);

  const stages = {
    stage1: { answer: '35', length: 2, next: 'stage2' },
    stage2: { answer: '714', length: 3, next: 'stage3' },
    stage3: { answer: '103', length: 3, next: 'ending' },
  };

  const handleSubmit = () => {
    const current = stages[phase];
    if (!current) return;
    if (input === current.answer) {
      setWrongMsg('✅ 도어록 해제! 다음 방으로 이동합니다...');
      setTimeout(() => {
        setPhase(current.next);
        setInput('');
        setWrongMsg('');
      }, 1500);
    } else {
      setShake(true);
      setWrongMsg('❌ 비밀번호가 일치하지 않습니다. 다시 추론하십시오.');
      setTimeout(() => {
        setShake(false);
        setInput('');
      }, 1000);
    }
  };

  const resetGame = () => {
    setPhase('intro');
    setInput('');
    setWrongMsg('');
    setIntroPage(0);
  };

  // ===== 인트로 (기존 3장 → 4장으로 분할) =====
  if (phase === 'intro') {
    const introPages = [
      {
        title: '⚖️ 블라인드 저스티스',
        subtitle: '핏빛 저울과 3개의 암호',
        bg: 'linear-gradient(to bottom, #0a0a0a, #2c0a0a)',
        content: `[추론형 Hardcore 방탈출]

이 방탈출에는 단순한 선택지가 없습니다.

당신은 각 스테이지의 사건 정황과 법적 단서를 읽고,
숨겨진 법리를 추론하여
[도어록 비밀번호]를 알아내야 합니다.

정답을 맞혀야만 다음 구역으로 이동할 수 있습니다.

━━━━━━━━━━━━━━━━━━━━━━
총 3개의 방, 3개의 판결.
스스로 논리를 증명하여 문을 열어라.`,
      },
      // ↓↓↓ 기존 2페이지를 2장으로 분할 (전반부)
      {
        title: '📖 프롤로그 (1)',
        subtitle: '무간(無間) 서고',
        bg: 'linear-gradient(to bottom, #1a0033, #000000)',
        content: `당신은 대법원 지하 가장 깊은 곳,
폐기된 특별 재판 기록을 보관하는
'무간(無間) 서고'로 발령받은
엘리트 법원 공무원이다.

시계가 새벽 3시를 가리킬 때,
서고의 낡은 형광등이
요란한 파열음과 함께 터진다.`,
      },
      // ↓↓↓ 분할 (후반부)
      {
        title: '📖 프롤로그 (2)',
        subtitle: '눈가리개를 한 여신상',
        bg: 'linear-gradient(to bottom, #1a0033, #000000)',
        content: `암흑 속에서,
서고 중앙에 놓여있던 거대한 정의의 여신(디케) 석상이
기괴하게 움직이는 소리가 들린다.

스르륵... 챙그랑!

여신상이 들고 있던 저울이
바닥으로 떨어지며 피가 흘러나온다.

여신상의 안대가 스르르 벗겨지며,
텅 빈 눈동자로 당신을 노려본다.`,
      },
      {
        title: '📱 붉은 메시지',
        subtitle: '',
        bg: 'linear-gradient(to bottom, #2c0000, #5c0000)',
        content: `당신의 스마트폰에 붉은색 글씨로
메시지가 강제로 수신된다.

━━━━━━━━━━━━━━━━━━━━━━

"법은 눈을 가리고 공평해야 한다.

하지만 그 눈을 가린 천 조각이
피에 젖었다면?

세 개의 방, 세 개의 판결.

스스로 논리를 증명하여 문을 열어라.

실패하면
네가 저울에 오를 것이다."

━━━━━━━━━━━━━━━━━━━━━━

당신 앞의 거대한 철문에서
푸른빛을 내는 디지털 도어록이 켜진다.`,
      },
    ];
    const current = introPages[introPage];
    const isLast = introPage === introPages.length - 1;

    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: current.bg,
          overflow: 'auto',
          fontFamily: "'Malgun Gothic', sans-serif",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
          boxSizing: 'border-box',
          zIndex: 9999,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '600px',
            backgroundColor: 'rgba(0,0,0,0.75)',
            border: '2px solid #8b0000',
            borderRadius: '10px',
            padding: '30px',
            color: '#fff',
            textAlign: 'left',
            boxShadow: '0 0 25px rgba(139, 0, 0, 0.5)',
          }}
        >
          <h2 style={{ color: '#e74c3c', textAlign: 'center', margin: '0 0 5px 0' }}>{current.title}</h2>
          {current.subtitle && (
            <p style={{ color: '#bdc3c7', textAlign: 'center', margin: '0 0 20px 0', fontSize: '0.9rem' }}>
              {current.subtitle}
            </p>
          )}
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontFamily: "'Malgun Gothic', sans-serif",
              fontSize: '0.95rem',
              lineHeight: '1.7',
              color: '#ecf0f1',
              margin: 0,
            }}
          >
            {current.content}
          </pre>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '25px' }}>
            {introPages.map((_, i) => (
              <div
                key={i}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: i === introPage ? '#e74c3c' : '#7f8c8d',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '25px', gap: '10px' }}>
            <button
              onClick={() => setIntroPage((p) => Math.max(0, p - 1))}
              disabled={introPage === 0}
              style={{
                padding: '10px 20px',
                backgroundColor: introPage === 0 ? '#555' : '#7f8c8d',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: introPage === 0 ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
              }}
            >
              ◀ 이전
            </button>
            {isLast ? (
              <button
                onClick={() => setPhase('stage1')}
                style={{
                  padding: '10px 30px',
                  backgroundColor: '#8b0000',
                  color: '#fff',
                  border: '1px solid #e74c3c',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                }}
              >
                서고로 진입 🔒
              </button>
            ) : (
              <button
                onClick={() => setIntroPage((p) => p + 1)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#3498db',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                다음 ▶
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===== 엔딩 =====
  if (phase === 'ending') {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'linear-gradient(to bottom, #000000, #4a0000, #f39c12)',
          overflow: 'auto',
          fontFamily: "'Malgun Gothic', sans-serif",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '30px',
          boxSizing: 'border-box',
          zIndex: 9999,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '650px',
            backgroundColor: 'rgba(20, 20, 20, 0.92)',
            border: '3px solid #f1c40f',
            borderRadius: '15px',
            padding: '35px 28px',
            color: '#fff',
            textAlign: 'center',
            boxShadow: '0 0 40px rgba(241, 196, 15, 0.6)',
          }}
        >
          <h2 style={{ color: '#f1c40f', margin: '0 0 20px 0', fontSize: '1.5rem' }}>
            🌟 진 엔딩: 어둠 속의 정의
          </h2>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontFamily: "'Malgun Gothic', sans-serif",
              fontSize: '1rem',
              lineHeight: '1.75',
              color: '#ecf0f1',
              textAlign: 'left',
              margin: '0 0 25px 0',
            }}
          >
{`"1, 0, 3... 엔터!"

당신이 마지막 비밀번호를 누르는 순간,
도어록에서 붉은빛이 황금빛으로 변하며
파열음이 울린다.

"안 돼! 그 조항이 왜 거기서 나오는 거야!"

살인마의 영혼은 형법 제10조 제3항의 빛에
타들어가며 처절한 비명과 함께
지옥으로 끌려간다.

피 묻은 저울의 피가 씻겨 내려가고
완벽한 수평을 맞춘다.

철문이 열리며 아침 햇살이 쏟아진다.

━━━━━━━━━━━━━━━━━━━━━━

당신의 치밀한 법적 추론이
어둠 속의 정의를 바로 세웠다.

⚖️ 방탈출 성공! ⚖️`}
          </pre>
          <button
            onClick={resetGame}
            style={{
              padding: '12px 30px',
              backgroundColor: '#3498db',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem',
            }}
          >
            다시 도전하기
          </button>
        </div>
      </div>
    );
  }

  // ===== 스테이지 콘텐츠 =====
  const stageContent = {
    stage1: {
      title: '[스테이지 1] 핏자국이 묻은 5개의 증거 봉투',
      bg: 'linear-gradient(to bottom, #0d0d0d, #2a0a0a)',
      accent: '#e74c3c',
      scene: `(어두운 취조실. 책상 위에는 사건 번호 1998-고합-13, '저수지 연쇄 살인'의 증거 봉투 5개가 놓여 있다.)

벽면에 피로 쓰인 글씨가 나타난다.

"독을 품은 나무에서는 독이 든 열매가 열린다.
오직 오염되지 않은 진실만을 조합하여 문을 열어라."`,
      evidenceList: [
        { num: '1', title: 'K의 자백 진술서', desc: '경찰이 K를 3일 밤낮으로 잠을 재우지 않고 구타하여 얻어낸 진술서.' },
        { num: '2', title: '피 묻은 도끼', desc: "1번의 '강압적 자백'을 토대로 K가 자백한 장소를 파헤쳐 찾아낸 흉기." },
        { num: '3', title: '목격자 M의 진술 녹취록', desc: 'K의 고문 사실과는 전혀 무관하게, 사건 당일 우연히 현장을 지나가던 M이 자발적으로 경찰서에 찾아와 남긴 목격 진술.' },
        { num: '4', title: 'K의 비밀 일기장', desc: '경찰이 야간에 압수수색 영장 없이 K의 집에 몰래 담을 넘고 들어가 훔쳐 온 일기장.' },
        { num: '5', title: 'K의 점퍼', desc: "경찰이 '적법하게 발부받은 압수수색 영장'을 제시하고 K의 집에서 수거해 온, 피해자의 혈흔이 남아있는 옷." },
      ],
      law: `[단서: 낡은 형사소송법 책자]

• 위법한 절차(고문, 영장 없는 수색 등)로 수집한 증거는 법정에서 쓸 수 없다. (위법수집증거배제법칙)

• 위법하게 수집된 제1차 증거에 의해 발견된 제2차 증거 역시 원칙적으로 유죄의 증거로 쓸 수 없다. (독수독과 이론)

• 단, 위법한 수사와 전혀 무관한 '독립된 합법적 출처'를 통해 얻은 증거는 사용할 수 있다.`,
      question: `▶ 도어록 문제 1

이 재판에서 판사가 유죄의 증거로 채택할 수 있는
(증거능력이 있는) 증거 봉투의 번호를 모두 찾아,
오름차순으로 배열하여 도어록에 입력하시오.

(예: 1번과 4번이라면 '14')`,
      placeholder: '숫자 2자리',
    },
    stage2: {
      title: '[스테이지 2] 두 개의 독이 든 와인잔',
      bg: 'linear-gradient(to bottom, #1a0033, #3d0066)',
      accent: '#9b59b6',
      scene: `(첫 번째 문을 열고 들어가자, 목이 매달린 두 구의 시신이 흔들리고 있다.
시신에는 죄수 번호표가 붙어 있다.)

죄수 A [210번]
죄수 B [504번]

허공에서 음산한 목소리가 울려 퍼진다.

"우린 억울해... 내 독만으로는 죽지 않았다고...!"`,
      evidenceList: [
        { num: '1', title: '공모', desc: '평소 원한이 깊었던 자산가 최 회장을 죽이기 위해, 죄수 A와 죄수 B는 사건 발생 일주일 전 술집에서 만나 "함께 최 회장을 독살하자"고 모의(공모)했다.' },
        { num: '2', title: '오후 1시 - A의 범행', desc: '범행 당일 오후 1시, A는 최 회장의 와인에 치사량 미달인 5g의 독약을 몰래 탔다.' },
        { num: '3', title: '오후 2시 - B의 범행', desc: '범행 당일 오후 2시, B는 A가 먼저 독을 탔다는 사실을 모른 채, 자신도 치사량 미달인 5g의 독약을 탔다.' },
        { num: '4', title: '오후 3시 - 사망', desc: '오후 3시, 최 회장은 그 와인을 마시고 사망했다.' },
        { num: '5', title: '부검 결과', desc: '최 회장을 죽일 수 있는 치사량은 10g이었다. 즉, A와 B가 탄 독약이 우연히 합쳐져 치사량(10g)에 도달한 것이다.' },
      ],
      law: `[단서: 피 묻은 형법 조문]

• 제19조(동시범): 2인 이상이 각각 독립하여 죄를 실행한 경우, 원인 된 행위가 판명되지 아니한 때에는 각자를 '미수범'으로 처벌한다. (형량을 크게 깎아줌)

• 제30조(공동정범): 2인 이상이 '공동하여(사전에 공모하여)' 죄를 범한 때에는, 실행의 과정에서 서로의 구체적 행위를 몰랐더라도 각자를 그 죄의 '기수(완성된 범죄)' 정범으로 처벌한다.`,
      question: `▶ 도어록 문제 2

자신의 행위만으로는 사람이 죽지 않았다고 변명하는 이들 중,
법적으로 '살인죄의 기수(살인 완성, 가장 무거운 형벌)' 책임을 져야 하는 자는 누구인가?

살인죄 책임을 져야 하는 죄수의 번호를 모두 합산하여 도어록에 입력하시오.

(만약 A만 책임진다면 210, B만 책임진다면 504,
둘 다 책임진다면 두 번호의 합을 입력)`,
      placeholder: '숫자 3자리',
    },
    stage3: {
      title: '[스테이지 3] 붉은 달빛 아래의 악마 (최종 관문)',
      bg: 'linear-gradient(to bottom, #000000, #4a0000)',
      accent: '#e74c3c',
      scene: `(마지막 방. 거대한 저울 위에 온몸이 피투성이인 살인마가 웃고 있다.)

살인마가 기괴하게 목을 꺾으며 조롱한다.

"의사도 내가 사건 당시에 정신분열과 심신상실 상태였다고 증명했지.
난 내가 무슨 짓을 했는지 기억조차 안 나!
법은 미친 사람을 처벌하지 않잖아? 날 보내줘!"`,
      evidenceList: [
        {
          num: '📖',
          title: '살인마의 숨겨진 일기',
          desc: `"나는 '블랙 압생트'라는 독주를 마시면 완전히 이성을 잃고 환각 속에서 살인 충동을 느낀다.

나는 그 상태의 내가 무섭지만... 동시에 유용하다는 걸 깨달았다.

오늘 밤, 평소 증오하던 김 사장의 집으로 간다. 그 문 앞에서 블랙 압생트를 병나발로 마실 것이다.

그 이후의 일은... 알아서 하겠지. 그리고 난 미친 사람이라며 무죄를 받게 될 거다."`,
        },
      ],
      law: `[단서: 찢어진 형법전]

• 제10조 제1항: 심신장애로 인하여 사물을 변별할 능력이 없거나 의사를 결정할 능력이 없는 자의 행위는 벌하지 아니한다. (무죄)

• 제10조 제2항: 심신장애로 인하여 전항의 능력이 미약한 자의 행위는 형을 감경할 수 있다.

• 제10조 제3항: 위험의 발생을 예견하고 [ 자의로 심신장애를 야기한 자 ]의 행위에는 전 2항(무죄 및 감경)의 규정을 적용하지 아니한다. (원인에 있어서 자유로운 행위)

━━━━━━━━━━━━━━━━━━━━━━

살인마의 영혼이 여신상의 칼을 빼앗아 당신의 목을 겨눈다.

"자, 판사 나으리. 날 지옥으로 보내고 싶다면,
나를 옭아맬 단 하나의 법 조항을 정확히 대봐!"`,
      question: `▶ 도어록 문제 3 (최종 문제)

스스로 환각 상태에 빠져 살인을 저지른 이 악마를
처벌(감경 없이 온전한 살인죄 적용)하기 위해
당신이 적용해야 할 형법 제10조의 정확한 '항'은 무엇인가?

(조와 항의 숫자를 연속해서 입력하시오.
예: 제1조 제1항이라면 '11', 제2조 제5항이라면 '25')`,
      placeholder: '숫자 3자리',
    },
  };

  const data = stageContent[phase];
  const stageInfo = stages[phase];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: data.bg,
        overflow: 'auto',
        fontFamily: "'Malgun Gothic', sans-serif",
        padding: '25px',
        boxSizing: 'border-box',
        color: '#ecf0f1',
        animation: shake ? 'shake 0.5s' : 'none',
        zIndex: 9999,
      }}
    >
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* 진행 표시 */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          {['stage1', 'stage2', 'stage3'].map((s, i) => {
            const order = ['stage1', 'stage2', 'stage3'].indexOf(phase);
            const active = i === order;
            const done = i < order;
            return (
              <div
                key={s}
                style={{
                  padding: '5px 15px',
                  borderRadius: '20px',
                  backgroundColor: done ? '#27ae60' : active ? data.accent : '#444',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                  border: active ? '2px solid #fff' : '2px solid transparent',
                }}
              >
                {done ? '✓' : i + 1}방
              </div>
            );
          })}
        </div>

        <h2 style={{ textAlign: 'center', color: data.accent, margin: '0 0 20px 0', textShadow: `0 0 10px ${data.accent}88` }}>
          {data.title}
        </h2>

        <div style={{ backgroundColor: 'rgba(0,0,0,0.5)', border: `1px solid ${data.accent}`, borderRadius: '8px', padding: '18px', marginBottom: '20px' }}>
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: "'Malgun Gothic', sans-serif", fontSize: '0.95rem', lineHeight: '1.65', margin: 0, color: '#ecf0f1' }}>
            {data.scene}
          </pre>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: '#f1c40f', borderBottom: '1px solid #f1c40f', paddingBottom: '5px' }}>
            📋 {phase === 'stage3' ? '단서' : phase === 'stage2' ? '사건 정황' : '수집된 증거 목록'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            {data.evidenceList.map((ev, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid #555', borderRadius: '6px', padding: '12px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      backgroundColor: data.accent,
                      color: '#fff',
                      minWidth: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '0.9rem',
                    }}
                  >
                    {ev.num}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{ev.title}</div>
                    <div style={{ fontSize: '0.88rem', color: '#bdc3c7', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                      {ev.desc}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(139, 0, 0, 0.25)', border: '2px dashed #e74c3c', borderRadius: '8px', padding: '15px', marginBottom: '20px' }}>
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: "'Malgun Gothic', sans-serif", fontSize: '0.9rem', lineHeight: '1.7', margin: 0, color: '#fadbd8' }}>
            {data.law}
          </pre>
        </div>

        {/* 도어록 */}
        <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)', border: '3px solid #f1c40f', borderRadius: '10px', padding: '25px', boxShadow: '0 0 20px rgba(241, 196, 15, 0.4)' }}>
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: "'Malgun Gothic', sans-serif", fontSize: '0.95rem', lineHeight: '1.7', color: '#f1c40f', fontWeight: 'bold', margin: '0 0 18px 0', textAlign: 'center' }}>
            {data.question}
          </pre>

          <div style={{ backgroundColor: '#0a1a2a', border: '2px solid #3498db', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '0.8rem', color: '#3498db', letterSpacing: '3px', fontWeight: 'bold' }}>
              🔒 DIGITAL DOOR LOCK
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/[^0-9]/g, ''))}
              maxLength={stageInfo.length}
              placeholder={data.placeholder}
              style={{
                padding: '12px',
                borderRadius: '5px',
                border: '2px solid #3498db',
                backgroundColor: '#000',
                color: '#2ecc71',
                width: '180px',
                textAlign: 'center',
                fontSize: '1.5rem',
                fontFamily: 'monospace',
                letterSpacing: '8px',
                outline: 'none',
                fontWeight: 'bold',
              }}
            />
            <button
              onClick={handleSubmit}
              disabled={input.length !== stageInfo.length}
              style={{
                padding: '12px 35px',
                backgroundColor: input.length === stageInfo.length ? data.accent : '#555',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: input.length === stageInfo.length ? 'pointer' : 'not-allowed',
                boxShadow: '0 4px 6px rgba(0,0,0,0.4)',
                letterSpacing: '2px',
              }}
            >
              ENTER ▶
            </button>
            {wrongMsg && (
              <div style={{ color: wrongMsg.startsWith('✅') ? '#2ecc71' : '#e74c3c', fontWeight: 'bold', marginTop: '5px', fontSize: '0.95rem', animation: 'pulse 0.8s infinite' }}>
                {wrongMsg}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================================
// 스토리 3 인트로
// =====================================================================
const Story3Intro = ({ onStart }) => {
  const [page, setPage] = useState(0);

  const pages = [
    {
      title: '⚖️ 사건 파일 #2026-047',
      bg: 'linear-gradient(to bottom, #1a2a6c, #2c3e50)',
      content: `[사건명] 제일공업사 공장장 살인 사건

[일시] 2026년 4월 15일 밤 10시 45분경
[장소] 제일공업사 공장장실

[피해자] 강상호 (48세, 공장장)
[사인] 둔기에 의한 두부 손상

[피고인] 이진우 (34세, 공장 직원)
[혐의] 살인 혐의로 기소됨

피고인은 혐의를 전면 부인하고 있으나,
현장에서 피고인의 지문이 묻은 흉기가 발견되었으며
목격자의 증언이 존재하는 상황.

당신은 이 사건을 맡은 신입 변호사다.`,
    },
    {
      title: '📖 게임 방법',
      bg: 'linear-gradient(to bottom, #4b134f, #8e44ad)',
      content: `이 법정에는 단순한 선택지가 없습니다.

당신은 신입 변호사가 되어
상대방의 거짓말을 논파해야 합니다.

■ 오른쪽 위 [💼 법정 기록] 버튼을 누르면
   6개의 증거품을 언제든 확인할 수 있습니다.

■ 각 심문이 끝나면 추론 문제가 출제됩니다.
   증거품 번호를 직접 입력하여 제출하세요.

■ 틀린 증거를 제시해도 재판은 계속되지만,
   법정 분위기가 점점 불리해집니다.

■ 최종 판결은 당신의 추론 정확도에 따라
   5가지 엔딩 중 하나로 결정됩니다.

화면을 클릭하면 대사가 진행됩니다.`,
    },
    {
      title: '💼 등장 인물',
      bg: 'linear-gradient(to bottom, #000000, #2c3e50)',
      content: `[당신] 신입 변호사
   ㄴ 피고인 이진우를 변호한다.

[아우라 검사] 엘리트 검사
   ㄴ 냉철한 논리로 유죄를 주장한다.

[박경비] 야간 경비원 / 목격자
   ㄴ 사건 당시 범행 장면을 목격했다고 증언.

[이진우] 피고인 / 당신의 의뢰인
   ㄴ 억울함을 호소하고 있다.

[재판장] 공정한 판결을 내릴 최종 결정자.

━━━━━━━━━━━━━━━━━━━━━━
진실을 밝혀내고 의뢰인을 구해내라.
법의 저울은 당신 손에 달려 있다.`,
    },
  ];

  const current = pages[page];
  const isLast = page === pages.length - 1;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: current.bg,
        overflow: 'auto',
        fontFamily: "'Malgun Gothic', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        boxSizing: 'border-box',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          backgroundColor: 'rgba(0,0,0,0.7)',
          border: '2px solid #f1c40f',
          borderRadius: '10px',
          padding: '30px',
          color: '#fff',
          textAlign: 'left',
        }}
      >
        <h2 style={{ color: '#f1c40f', textAlign: 'center', marginTop: 0 }}>{current.title}</h2>
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            fontFamily: "'Malgun Gothic', sans-serif",
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: '#ecf0f1',
            margin: 0,
          }}
        >
          {current.content}
        </pre>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '25px' }}>
          {pages.map((_, i) => (
            <div
              key={i}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: i === page ? '#f1c40f' : '#7f8c8d',
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '25px', gap: '10px' }}>
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            style={{
              padding: '10px 20px',
              backgroundColor: page === 0 ? '#555' : '#7f8c8d',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: page === 0 ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
            }}
          >
            ◀ 이전
          </button>
          {isLast ? (
            <button
              onClick={onStart}
              style={{
                padding: '10px 30px',
                backgroundColor: '#e74c3c',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
              }}
            >
              재판 시작 ⚖️
            </button>
          ) : (
            <button
              onClick={() => setPage((p) => p + 1)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#3498db',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              다음 ▶
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// =====================================================================
// [스토리 3: 역전의 저울]
// =====================================================================
const Story3 = () => {
  const [phase, setPhase] = useState('intro');
  const [stageIdx, setStageIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [ending, setEnding] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [extraLines, setExtraLines] = useState(null);

  const evidences = [
    { id: 1, title: '[증거 1] 부검 감정서', desc: "피해자: 강상호 (공장장)\n사인: 둔기에 의한 두부 손상\n특이사항: 피해자의 위장에서 다량의 '수면제' 성분 검출." },
    { id: 2, title: '[증거 2] 현장 사진', desc: "공장장실 내부. 피해자는 책상에 엎어져 죽어 있다. 책상 위에는 엎질러진 커피잔이 있다. 바닥에는 흉기인 '피 묻은 렌치'가 덩그러니 떨어져 있다. 벽에 걸린 시계는 10시 45분에 멈춰 있다." },
    { id: 3, title: '[증거 3] 피 묻은 렌치', desc: "흉기. 손잡이에서 피고인(이진우)의 지문이 선명하게 검출됨.\n(피고인의 주장: '그날 오후에 사무실 파이프를 고치느라 맨손으로 썼을 뿐입니다!')" },
    { id: 4, title: '[증거 4] 공장 전력 기록', desc: '사건 당일 밤 10시 45분 정각에 공장 전체에 원인 불명의 정전이 발생함. (10분 뒤 복구됨)' },
    { id: 5, title: '[증거 5] CCTV 기록 (복도)', desc: "밤 10시 40분, 야간 경비원 '박경비'가 커피 쟁반을 들고 공장장실로 들어가는 모습이 찍힘. 이후 10시 45분 정전으로 CCTV 녹화가 끊김." },
    { id: 6, title: '[증거 6] 형사소송법 제307조', desc: "증거재판주의: 사실의 인정은 오직 '합리적 의심이 없는 증거'에 의하여야 한다. 추측이나 심증만으로는 처벌할 수 없다." },
  ];

  const stages = [
    {
      id: 0,
      bg: 'linear-gradient(to bottom, #1a2a6c, #112240, #2c3e50)',
      lines: [
        { speaker: '재판장', text: '(탕! 탕! 탕!) 정숙하시오. 지금부터 피고인 이진우에 대한 살인 사건 심리를 시작하겠습니다.', type: 'normal' },
        { speaker: '재판장', text: '검찰 측, 모두 진술 하시오.', type: 'normal' },
        { speaker: '아우라 검사', text: '감사합니다, 재판장님. 본 사건은 매우 명백합니다. 흉기에서 피고인의 지문이 나왔고, 목격자까지 존재합니다.', type: 'normal' },
        { speaker: '아우라 검사', text: '저는 오늘 이 법정에서 피고인의 유죄를 의심의 여지 없이 증명해 보이겠습니다.', type: 'normal' },
        { speaker: '아우라 검사', text: '첫 번째 증인으로, 사건 당시 범행 장면을 목격한 야간 경비원 박경비 씨를 신청합니다.', type: 'normal' },
        { speaker: '재판장', text: '허가합니다. 증인은 증인석으로 나와 주십시오.', type: 'normal' },
        { speaker: '박경비', text: '(땀을 닦으며 증인석에 선다) 네, 네... 나왔습니다.', type: 'normal' },
        { speaker: '아우라 검사', text: '증인, 사건 당일 밤에 보고 들은 것을 이 법정에서 진술해 주시겠습니까?', type: 'normal' },
        { speaker: '박경비', text: "밤 10시 45분경이었습니다. 순찰을 돌고 있는데 공장장실에서 '쿵' 하는 큰 소리가 났어요.", type: 'normal' },
        { speaker: '박경비', text: '깜짝 놀라 공장장실 문 쪽을 보았더니, 피고인 이진우가 방문을 박차고 뛰어나와 도망치더군요!', type: 'normal' },
        { speaker: '박경비', text: '당시 복도의 조명이 아주 밝아서, 그놈의 얼굴을 제 두 눈으로 똑똑히 봤습니다!', type: 'normal' },
        { speaker: '아우라 검사', text: '증언 감사합니다. 재판장님, 들으신 대로입니다. 목격자의 증언은 명백합니다.', type: 'normal' },
        { speaker: '이진우', text: '(피고인석에서) 저, 저는 정말 아닙니다! 변호사님, 저 좀 도와주세요...!', type: 'normal' },
        { speaker: '당신 (변호사)', text: '(저 증언에는 분명 거짓말이 섞여 있다. 증인의 진술 중 객관적인 기록으로 뒤집을 수 있는 부분이 있을 것이다.)', type: 'thought' },
        { speaker: '당신 (변호사)', text: "('10시 45분에 복도 조명이 밝았다'... 이 부분을 반드시 깨뜨려야 한다. 증거품을 살펴보자.)", type: 'thought' },
        { speaker: '당신 (변호사)', text: '(오른쪽 위의 [💼 법정 기록] 버튼을 눌러 증거품을 확인한 뒤, 알맞은 증거의 번호를 입력해 이의를 제기하자!)', type: 'thought' },
      ],
      question: "▶ [추론 1] 증인의 말대로 '10시 45분에 복도 조명이 밝았다'는 것이 거짓임을 완벽하게 증명할 수 있는 [증거품 번호 1자리]를 제시하십시오.",
      maxLength: 1,
      correctAnswer: '4',
      correctLines: [
        { speaker: '당신 (변호사)', text: '이의 있음! 증거 4를 제시합니다!', type: 'shout' },
        { speaker: '당신 (변호사)', text: '[증거 4] 공장 전력 기록에 따르면, 사건 발생 시각인 밤 10시 45분 정각에 공장 전체에 원인 불명의 정전이 발생했습니다!', type: 'shout' },
        { speaker: '당신 (변호사)', text: '칠흑 같은 어둠 속에서 어떻게 복도 조명이 밝았다고 할 수 있습니까! 증인의 진술은 명백한 거짓입니다!', type: 'shout' },
        { speaker: '방청석', text: '(웅성웅성) 뭐라고...? 정전이었다고?', type: 'normal' },
        { speaker: '박경비', text: '히익...! 그, 그건...!', type: 'normal' },
        { speaker: '재판장', text: '(탕!) 정숙! 변호인의 지적은 타당합니다. 증인, 진술을 정정하십시오.', type: 'normal' },
      ],
      wrongLines: [
        { speaker: '당신 (변호사)', text: '이, 이의 있음! 이 증거를 보십시오!', type: 'shout' },
        { speaker: '아우라 검사', text: '...변호인, 그 증거가 증인의 진술과 무슨 관련이 있단 말입니까?', type: 'normal' },
        { speaker: '아우라 검사', text: '지금 우리가 논하는 것은 "복도의 밝기"입니다. 엉뚱한 증거를 들이밀며 시간을 낭비하지 마십시오.', type: 'normal' },
        { speaker: '재판장', text: '변호인, 집중하세요. 관련 없는 증거 제시는 법정 모독에 가깝습니다.', type: 'normal' },
        { speaker: '이진우', text: '(불안한 표정으로) 변호사님...', type: 'normal' },
        { speaker: '당신 (변호사)', text: '(젠장, 첫 단추부터 잘못 끼웠다. 법정의 공기가 차가워졌다...)', type: 'thought' },
        { speaker: '아우라 검사', text: '어쨌든 증인의 증언은 유효합니다. 다음 질문으로 넘어가죠.', type: 'normal' },
      ],
    },
    {
      id: 1,
      bg: 'linear-gradient(to bottom, #4b134f, #c94b4b)',
      lines: [
        { speaker: '박경비', text: '아, 맞다! 착각했습니다! 정전이 났었죠!', type: 'normal' },
        { speaker: '박경비', text: '하, 하지만 비상등이 켜졌거든요! 붉은 비상등 불빛 아래였지만 누군지 확실히 알아볼 수 있었습니다!', type: 'normal' },
        { speaker: '박경비', text: '게다가 그놈이 오른손에 흉기인 피 묻은 렌치를 꽉 쥐고 도망쳤으니 이진우가 확실하죠! 렌치라고요, 렌치!', type: 'normal' },
        { speaker: '아우라 검사', text: '흠, 어둠 속이라도 흉기를 들고 있는 특징적인 모습을 봤다면 목격의 신빙성은 충분합니다.', type: 'normal' },
        { speaker: '아우라 검사', text: '재판장님, 증인의 진술에는 일관성이 있습니다. 범인이 흉기를 들고 도망쳤다는 사실은 변하지 않습니다.', type: 'normal' },
        { speaker: '당신 (변호사)', text: '(당황해서 말을 지어내고 있다. 하지만 이번 거짓말은... 물리적으로 불가능한 거짓말이다.)', type: 'thought' },
        { speaker: '당신 (변호사)', text: '(범인이 렌치를 손에 쥐고 도망쳤다면, 그 렌치는 지금 어디 있어야 하지? 현장 상황을 다시 떠올려 보자.)', type: 'thought' },
        { speaker: '당신 (변호사)', text: '(렌치가 "도망간 범인의 손"에 있을 수 없다는 걸 증명해줄 증거가 있을 것이다!)', type: 'thought' },
      ],
      question: "▶ [추론 2] 도망치는 범인이 '손에 렌치를 쥐고 있었다'는 증언이 100% 거짓말일 수밖에 없는 이유를 보여주는 [증거품 번호 1자리]를 제시하십시오.",
      maxLength: 1,
      correctAnswer: '2',
      correctLines: [
        { speaker: '당신 (변호사)', text: '이의 있음! 증거 2, 현장 사진을 보십시오!', type: 'shout' },
        { speaker: '당신 (변호사)', text: '살해에 쓰인 피 묻은 렌치는 도망간 범인의 손이 아니라, 공장장실 바닥에 고스란히 떨어져 있었습니다!', type: 'shout' },
        { speaker: '당신 (변호사)', text: '증인은 대체 무슨 유령을 본 겁니까! 없는 렌치를 도망자의 손에서 봤다고 거짓 증언을 한 것입니다!', type: 'shout' },
        { speaker: '방청석', text: '(큰 동요) 세상에... 저 경비원, 거짓말하고 있었던 거야?', type: 'normal' },
        { speaker: '박경비', text: '그, 그건... 제가... 제가 잘못 본 것 같습니다!', type: 'normal' },
        { speaker: '아우라 검사', text: '(표정이 굳는다) 큭...! 좋소, 목격자가 당황해서 헛것을 봤다고 칩시다.', type: 'normal' },
      ],
      wrongLines: [
        { speaker: '당신 (변호사)', text: '이, 이의 있음! 이 증거가 거짓말의 증거입니다!', type: 'shout' },
        { speaker: '아우라 검사', text: '...어리석군요. 그 증거가 "증인이 렌치 든 사람을 봤다"는 것과 대체 무슨 모순이 있단 말입니까?', type: 'normal' },
        { speaker: '아우라 검사', text: '변호인, 논리가 비약적이군요. 이런 식으로는 아무것도 증명할 수 없습니다.', type: 'normal' },
        { speaker: '재판장', text: '변호인의 주장은 기각합니다. 논리적 연결이 부족합니다.', type: 'normal' },
        { speaker: '박경비', text: '(안도의 한숨) 후... 맞죠, 제가 본 건 확실합니다!', type: 'normal' },
        { speaker: '당신 (변호사)', text: '(제기랄... 다시 기회가 있을까? 법정의 분위기가 완전히 검찰 쪽으로 기울었다.)', type: 'thought' },
      ],
    },
    {
      id: 2,
      bg: 'linear-gradient(to bottom, #000000, #434343)',
      lines: [
        { speaker: '아우라 검사', text: '하지만 변호인! 여기서 근본적인 문제가 남습니다.', type: 'normal' },
        { speaker: '아우라 검사', text: '[증거 3]을 보시오. 흉기에는 피고인의 지문이 선명하게 묻어있소!', type: 'normal' },
        { speaker: '아우라 검사', text: '피고인이 진범이 아니라면, 저 방에 들어가서 공장장을 죽일 수 있었던 자가 대체 누구란 말이오!', type: 'normal' },
        { speaker: '이진우', text: '(울먹이며) 저는 정말 오후에 파이프 고칠 때만 렌치를 썼어요! 그 뒤로는 만진 적도 없습니다!', type: 'normal' },
        { speaker: '당신 (변호사)', text: '(진짜 범인은 바로 저 증인석에 서서 땀을 흘리고 있는 박경비다. 나는 확신한다.)', type: 'thought' },
        { speaker: '당신 (변호사)', text: '(하지만 심증만으로는 부족하다. [증거 6] 증거재판주의에 따라, 그가 범인이라는 완벽한 논리를 증거품으로 연결해야 한다!)', type: 'thought' },
        { speaker: '당신 (변호사)', text: '(박경비의 범행을 증거로 재구성해보자. 그는 어떻게 공장장에게 접근했고, 어떻게 살해했으며, 어떻게 알리바이를 만들었을까?)', type: 'thought' },
        { speaker: '당신 (변호사)', text: '진짜 범인은 바로 증인, 박경비 당신입니다!', type: 'shout' },
        { speaker: '박경비', text: '뭐, 뭐라고요?! 제가요?!', type: 'normal' },
        { speaker: '아우라 검사', text: '변호인, 감히 증인에게 살인 혐의를 씌우시겠다는 겁니까? 증거는 있으시오?', type: 'normal' },
        { speaker: '당신 (변호사)', text: '당신의 범행 수법과 순서를 증거로 낱낱이 밝혀드리죠!', type: 'shout' },
        { speaker: '당신 (변호사)', text: '(범행의 순서대로 증거를 연결해야 한다. 1단계 접근 수단, 2단계 무력화 원인, 3단계 실행 및 은폐...)', type: 'thought' },
      ],
      question: '▶ [최종 추론] 박경비가 범인이라는 논리를 완성하기 위해, 범행의 순서대로 [증거품 번호 3개]를 차례대로 나열하여 3자리 숫자로 제시하십시오.\n\n1단계(접근) → 2단계(원인) → 3단계(은폐)',
      maxLength: 3,
      correctAnswer: '514',
    },
  ];

  const currentStageData = stages[stageIdx];
  const allLines = extraLines ? [...currentStageData.lines, ...extraLines] : currentStageData.lines;
  const isQuestionPhase = !extraLines && lineIdx >= currentStageData.lines.length;
  const currentLine = lineIdx < allLines.length ? allLines[lineIdx] : null;
  const isDarkOverlay = isQuestionPhase || (currentLine && currentLine.type === 'thought');

  const handleNextLine = () => {
    if (isQuestionPhase) return;
    if (extraLines && lineIdx >= allLines.length - 1) {
      goNextStage();
      return;
    }
    setLineIdx((prev) => prev + 1);
  };

  const goNextStage = () => {
    if (stageIdx < stages.length - 1) {
      setStageIdx((prev) => prev + 1);
      setLineIdx(0);
      setExtraLines(null);
    }
  };

  const handleSubmit = () => {
    const answer = userInput.trim();
    if (stageIdx === 2) {
      let finalEnding;
      if (answer === '333') finalEnding = 'secret';
      else if (answer === '514') {
        if (mistakes === 0) finalEnding = 'true';
        else if (mistakes === 1) finalEnding = 'normal';
        else finalEnding = 'bad1';
      } else {
        if (mistakes === 0) finalEnding = 'normal';
        else if (mistakes === 1) finalEnding = 'bad2';
        else finalEnding = 'bad1';
      }
      setEnding(finalEnding);
      setPhase('ending');
      setUserInput('');
      return;
    }
    const isCorrect = answer === currentStageData.correctAnswer;
    if (!isCorrect) setMistakes((m) => m + 1);
    const nextLines = isCorrect ? currentStageData.correctLines : currentStageData.wrongLines;
    setExtraLines(nextLines);
    setLineIdx(currentStageData.lines.length);
    setUserInput('');
  };

  const resetGame = () => {
    setPhase('intro');
    setStageIdx(0);
    setLineIdx(0);
    setUserInput('');
    setEnding(null);
    setMistakes(0);
    setExtraLines(null);
  };

  const getEndingContent = () => {
    switch (ending) {
      case 'bad1':
        return {
          title: '💀 배드 엔딩: 초전박살',
          color: '#e74c3c',
          text: '재판장: "변호인의 주장은 모두 근거가 부족합니다. 피고인의 유죄를 인정합니다."\n\n당신의 거듭된 실수로 재판의 흐름은 완전히 검찰 쪽으로 기울었습니다. 이진우는 징역 15년을 선고받았고, 진범 박경비는 유유히 법정을 빠져나갔습니다.\n\n이진우: "변호사님... 왜 저를 믿어주지 않으셨나요..."\n\n당신의 변호사 커리어는 시작 5분 만에 끝났습니다.',
        };
      case 'bad2':
        return {
          title: '💀 배드 엔딩: 역공의 늪',
          color: '#e74c3c',
          text: '첫 공격은 성공했지만, 이어진 판단 실수가 치명적이었습니다.\n\n아우라 검사: "변호인의 주장은 허점투성이군요. 목격자 증언의 신빙성은 유효합니다."\n\n재판장: "피고인 이진우에게 살인죄를 적용하여 징역 12년을 선고한다."\n\n실낱같은 가능성을 놓쳤습니다. 피고인은 억울한 누명을 쓴 채 수감되었고, 진범은 자유롭게 걸어 나갔습니다.',
        };
      case 'normal':
        return {
          title: '😐 노말 엔딩: 미완의 정의',
          color: '#f39c12',
          text: '재판장: "변호인의 최종 주장은 비약이 심합니다. 증거로 채택할 수 없습니다."\n\n하지만 앞선 활약으로 박경비의 목격 증언이 상당 부분 무효화되었기에, 재판장은 "합리적 의심의 여지가 없는 증명이 부족하다"며 피고인 이진우에게 증거불충분 무죄를 선고합니다.\n\n이진우는 풀려났지만, 진범 박경비는 증거가 없어 유유히 법정을 빠져나갑니다.\n\n진짜 살인마를 놓쳤다는 생각에 당신의 마음에는 무거운 돌덩이가 얹혀집니다.',
        };
      case 'secret':
        return {
          title: '🤡 시크릿 엔딩: 물리적 이의 제기!',
          color: '#9b59b6',
          text: '당신: "이의 있음! 진짜 범인은 너다!!"\n\n당신은 갑자기 증거품 상자에서 [증거 3: 피 묻은 렌치]를 양손에 꽉 쥐고 증인석으로 돌진합니다.\n\n"복잡한 논리 따위 필요 없어! 이 렌치 맛을 보면 진실을 불게 될 것이다!"\n\n박경비: "히이이익! 살려줘!"\n\n법정은 순식간에 아수라장이 되었고, 법정 경위들이 달려들어 당신을 제압합니다. 며칠 뒤, 당신은 변호사 자격을 박탈당하고 이진우의 옆 감방에 나란히 수감되는 신세가 됩니다.\n\n이진우: "변호사님... 왜 그러셨어요..."',
        };
      case 'true':
        return {
          title: '🌟 진 엔딩: 역전의 수호자',
          color: '#2ecc71',
          text: '당신: "받아라!!! (책상을 강하게 내리친다) 증거 5, 1, 4의 연결!"\n\n"당신은 10시 40분에 수면제를 탄 커피를 들고 들어가 공장장을 잠재웠습니다! [증거 5 - CCTV]"\n\n"그리고 피고인의 지문이 남아있던 렌치로 그를 내리친 뒤 [증거 1 - 수면제 검출]!"\n\n"10시 45분에 정전을 일으켜 스스로 목격자인 척 알리바이를 조작한 겁니다! [증거 4 - 정전 기록]"\n\n박경비: "으아아아아악!!!!"\n\n아우라 검사: "...완벽한 논리의 사슬이군요. 검찰 측, 박경비를 살인 혐의로 즉시 긴급 체포하겠습니다. 변호인... 오늘 재판은 당신의 승리입니다."\n\n재판장: "피고인 이진우에게 무죄를 선고합니다!"\n\n법의 날, 당신은 진정한 \'역전의 변호사\'로 거듭났습니다.',
        };
      default:
        return { title: '', color: '#fff', text: '' };
    }
  };

  if (phase === 'intro') {
    return <Story3Intro onStart={() => setPhase('game')} />;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#000',
        overflow: 'hidden',
        textAlign: 'left',
        fontFamily: "'Malgun Gothic', sans-serif",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: currentStageData?.bg,
          transition: 'filter 0.5s ease',
          filter: isDarkOverlay || phase === 'ending' ? 'brightness(0.3)' : 'brightness(1)',
        }}
      />

      {isDarkOverlay && phase !== 'ending' && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1 }} />
      )}

      <div style={{ position: 'absolute', top: '20px', left: '20px', padding: '8px 14px', backgroundColor: 'rgba(0,0,0,0.7)', color: '#ecf0f1', borderRadius: '5px', fontSize: '0.85rem', zIndex: 30, border: '1px solid #7f8c8d' }}>
        심문 {stageIdx + 1}/3 {mistakes > 0 && `| ⚠ 실수 ${mistakes}회`}
      </div>

      <button
        onClick={() => setShowEvidence(!showEvidence)}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          padding: '12px 18px',
          backgroundColor: '#2c3e50',
          color: '#ecf0f1',
          border: '2px solid #bdc3c7',
          borderRadius: '5px',
          fontWeight: 'bold',
          cursor: 'pointer',
          zIndex: 30,
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
        }}
      >
        💼 법정 기록
      </button>

      {showEvidence && (
        <div
          style={{
            position: 'absolute',
            top: '70px',
            right: '20px',
            width: '340px',
            maxHeight: '80vh',
            backgroundColor: 'rgba(236, 240, 241, 0.97)',
            borderRadius: '10px',
            padding: '15px',
            overflowY: 'auto',
            zIndex: 40,
            color: '#2c3e50',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #bdc3c7', paddingBottom: '10px', marginBottom: '15px' }}>
            <h3 style={{ margin: 0 }}>💼 수집된 증거</h3>
            <button onClick={() => setShowEvidence(false)} style={{ background: 'none', border: 'none', fontWeight: 'bold', color: '#e74c3c', cursor: 'pointer', fontSize: '1.2rem' }}>
              ✕
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {evidences.map((ev) => (
              <div key={ev.id} style={{ backgroundColor: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #bdc3c7' }}>
                <EvidenceSVG id={ev.id} />
                <h4 style={{ margin: '8px 0 5px 0', fontSize: '1rem', color: '#2c3e50' }}>{ev.title}</h4>
                <p style={{ fontSize: '0.85rem', margin: 0, whiteSpace: 'pre-line', color: '#34495e', lineHeight: '1.5' }}>{ev.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase !== 'ending' && (
        <div
          onClick={!isQuestionPhase ? handleNextLine : undefined}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 10,
            cursor: !isQuestionPhase ? 'pointer' : 'default',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ flex: 1 }} />

          {!isQuestionPhase && currentLine && (
            <div style={{ padding: '20px 20px 40px 20px', width: '100%', boxSizing: 'border-box' }}>
              {currentLine.type === 'thought' ? (
                <div style={{ textAlign: 'center', color: '#fff', fontStyle: 'italic', textShadow: '2px 2px 4px rgba(0,0,0,0.8)', maxWidth: '700px', margin: '0 auto' }}>
                  <p style={{ fontSize: '1.15rem', margin: 0, lineHeight: '1.7' }}>{currentLine.text}</p>
                  <p style={{ fontSize: '0.85rem', color: '#bdc3c7', marginTop: '15px' }}>▼ 클릭하여 계속</p>
                </div>
              ) : (
                <div
                  style={{
                    position: 'relative',
                    backgroundColor: currentLine.type === 'shout' ? 'rgba(192, 57, 43, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    border: currentLine.type === 'shout' ? '2px solid #e74c3c' : '2px solid #bdc3c7',
                    borderRadius: '10px',
                    padding: '25px 20px 20px',
                    color: currentLine.type === 'shout' ? '#fff' : '#2c3e50',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
                    maxWidth: '800px',
                    margin: '0 auto',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-15px',
                      left: '15px',
                      backgroundColor: currentLine.type === 'shout' ? '#c0392b' : '#34495e',
                      color: '#fff',
                      padding: '5px 15px',
                      borderRadius: '5px',
                      fontWeight: 'bold',
                      fontSize: '0.9rem',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    }}
                  >
                    {currentLine.speaker}
                  </div>
                  <p style={{ fontSize: '1.05rem', margin: 0, lineHeight: '1.65', fontWeight: currentLine.type === 'shout' ? 'bold' : 'normal' }}>
                    {currentLine.text}
                  </p>
                  <div style={{ position: 'absolute', bottom: '8px', right: '15px', fontSize: '0.8rem', color: currentLine.type === 'shout' ? '#ecf0f1' : '#7f8c8d' }}>
                    ▼ 클릭
                  </div>
                </div>
              )}
            </div>
          )}

          {isQuestionPhase && (
            <div style={{ padding: '20px 20px 40px 20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxSizing: 'border-box' }}>
              <div
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.88)',
                  border: '2px solid #f1c40f',
                  borderRadius: '10px',
                  padding: '25px',
                  width: '100%',
                  maxWidth: '700px',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                  boxShadow: '0 0 20px rgba(241, 196, 15, 0.4)',
                }}
              >
                <p style={{ color: '#f1c40f', fontSize: '1.05rem', fontWeight: 'bold', whiteSpace: 'pre-line', margin: '0 0 20px 0', lineHeight: '1.6' }}>
                  {currentStageData.question}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value.replace(/[^0-9]/g, ''))}
                    maxLength={currentStageData.maxLength}
                    placeholder={`숫자 ${currentStageData.maxLength}자리`}
                    style={{
                      padding: '12px',
                      borderRadius: '5px',
                      border: 'none',
                      width: '140px',
                      textAlign: 'center',
                      fontSize: '1.1rem',
                      outline: 'none',
                    }}
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={userInput.length !== currentStageData.maxLength}
                    style={{
                      padding: '12px 25px',
                      backgroundColor: userInput.length === currentStageData.maxLength ? '#e74c3c' : '#555',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '5px',
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      cursor: userInput.length === currentStageData.maxLength ? 'pointer' : 'not-allowed',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                    }}
                  >
                    이의 있음!
                  </button>
                </div>
                <p style={{ color: '#bdc3c7', fontSize: '0.8rem', marginTop: '15px', marginBottom: 0 }}>
                  오른쪽 위 [💼 법정 기록]에서 증거품을 확인하세요
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'ending' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.9)',
            padding: '20px',
            boxSizing: 'border-box',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '650px',
              backgroundColor: 'rgba(20, 20, 20, 0.97)',
              border: `2px solid ${getEndingContent().color}`,
              borderRadius: '15px',
              padding: '35px 28px',
              textAlign: 'center',
              color: '#fff',
              boxShadow: `0 0 25px ${getEndingContent().color}44`,
            }}
          >
            <h2 style={{ color: getEndingContent().color, margin: '0 0 20px 0' }}>{getEndingContent().title}</h2>
            <p style={{ whiteSpace: 'pre-line', fontSize: '1rem', lineHeight: '1.7', margin: '0 0 25px 0', color: '#ecf0f1', textAlign: 'left' }}>
              {getEndingContent().text}
            </p>
            <p style={{ color: '#7f8c8d', fontSize: '0.85rem', margin: '15px 0' }}>최종 결과: 실수 {mistakes}회</p>
            <button
              onClick={resetGame}
              style={{
                padding: '12px 30px',
                backgroundColor: '#3498db',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
              }}
            >
              사건 다시 시작하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// =====================================================================
// 메인 화면
// =====================================================================
const EscapeRoomGame = () => {
  const [screen, setScreen] = useState('start');

  // 스토리 플레이 중일 때는 전체화면 컴포넌트만 렌더링 (메인 UI 숨김)
  if (screen === 'story2') {
    return (
      <>
        <Story2 />
        <button
          onClick={() => setScreen('select')}
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            padding: '10px 20px',
            backgroundColor: 'rgba(149, 165, 166, 0.9)',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            zIndex: 10000,
            fontFamily: "'Malgun Gothic', sans-serif",
          }}
        >
          ← 목록으로
        </button>
      </>
    );
  }

  if (screen === 'story3') {
    return (
      <>
        <Story3 />
        <button
          onClick={() => setScreen('select')}
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            padding: '10px 20px',
            backgroundColor: 'rgba(149, 165, 166, 0.9)',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            zIndex: 10000,
            fontFamily: "'Malgun Gothic', sans-serif",
          }}
        >
          ← 목록으로
        </button>
      </>
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center',
        fontFamily: "'Malgun Gothic', sans-serif",
      }}
    >
      {screen === 'start' && (
        <div style={{ marginTop: '100px' }}>
          <h1>⚖️ 자치법정 법의 날 기념 방탈출</h1>
          <button onClick={() => setScreen('select')} style={btnStyle}>
            PLAY
          </button>
        </div>
      )}

      {screen === 'select' && (
        <div style={{ marginTop: '50px' }}>
          <h2>담당할 사건을 선택하세요</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px', alignItems: 'center' }}>
            <button onClick={() => setScreen('story1')} style={btnStyle}>
              스토리 1 (준비 중)
            </button>
            <button onClick={() => setScreen('story2')} style={{ ...btnStyle, backgroundColor: '#8b0000' }}>
              스토리 2 (블라인드 저스티스)
            </button>
            <button onClick={() => setScreen('story3')} style={{ ...btnStyle, backgroundColor: '#e74c3c' }}>
              스토리 3 (역전의 저울)
            </button>
          </div>
        </div>
      )}

      {screen === 'story1' && (
        <div style={{ marginTop: '10px' }}>
          <h2 style={{ marginBottom: '10px' }}>스토리 1</h2>
          <div style={{ border: '2px dashed #ccc', padding: '50px', margin: '20px 0', minHeight: '200px' }}>
            해당 스토리는 아직 준비 중입니다.
          </div>
          <button onClick={() => setScreen('select')} style={{ ...btnStyle, backgroundColor: '#95a5a6', marginTop: '20px' }}>
            목록으로 돌아가기
          </button>
        </div>
      )}
    </div>
  );
};

const btnStyle = {
  padding: '15px 40px',
  fontSize: '18px',
  cursor: 'pointer',
  backgroundColor: '#3498db',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontWeight: 'bold',
  width: '300px',
};

export default EscapeRoomGame;
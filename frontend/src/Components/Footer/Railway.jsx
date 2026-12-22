import React from 'react'

function Sky() {
  return (
    <>
      <g className="vision-stars" fill="var(--glint)">
        <use href="#vision-spark" x="843" y="104" />
        <use href="#vision-spark" x="1319" y="84" />
        <use href="#vision-spark" x="982" y="50" />
        <use href="#vision-spark" x="877" y="218" />
        <use href="#vision-spark" x="1517" y="78" />
        {[728, 758, 798, 820, 862, 892, 908, 947, 968, 1008, 1040, 1107, 1143, 1202, 1232, 1260, 1282, 1360, 1409, 1444, 1482, 1537, 1588].map((x, i) =>
          <circle key={x} cx={x} cy={32 + i * 73 % 167} r={1 + (i % 4) * .5} />
        )}
      </g>
      <g fill="var(--cloud)">
        <path opacity=".55" d="M699 201q84-5 112-18 13-5 52-4 15-9 38-6 30-30 60-1 33-4 53 12 60 5 76 13l-183-3Z" />
        <path opacity=".63" d="M1192 221q38-4 77-15 27-23 74-19 26-19 53-11 18-18 53-12l113 41Z" />
        <path opacity=".65" d="m723 251 96-11 29 3 46-4-62 12Zm271-33 183-4-125 8ZM1214 112l148-15 26 9Zm-355 14 65-7 26 4Z" />
      </g>
      <g stroke="var(--bird)" strokeLinecap="round" fill="none">
        <path strokeWidth="5" d="M938 137q15 0 22 13 6-24 28-28" />
        <path strokeWidth="3.5" d="M860 154q11 1 16 12 7-15 21-12m76-70q10 0 15 9 6-14 20-14" />
        <path strokeWidth="3" d="M1036 158q8-6 17-1 4-9 13-11m-276-19q6 0 11 5 5-8 11-8" />
      </g>
    </>
  )
}

function Train() {
  return (
    <g className="vision-train">
      {[0, 1, 2, 3].map(index => (
        <use key={index} href="#rail-carriage" x={844 + index * 92} y="293" />
      ))}
      <g transform="translate(1211 281)">
        <path d="M0 50V22Q0 17 5 17H38V9H34V5H78V9H74V30H83V19H81V15H128V19H126V47L135 55H0Z" fill="var(--engine)" />
        <path d="M36 44V14H72V44M79 45V29Q96 25 118 29L130 45" fill="var(--trim)" />
        <path d="M83 31V24Q83 19 90 19H132V29H114V32H134V48H80Z" fill="var(--engine)" />
        <path fill="var(--engine)" d="M108 18V9L104 3V0H126V3L121 9V18Z" />
        <path d="M43 21h10v13H43zm14 0h10v13H57zM9 28h19v5H9zm36 15h20v3H45zm40-3h42v3H85Z" fill="var(--window)" />
        <path d="M1 49h135v4H1Z" fill="var(--trim)" />
        <path stroke="var(--trim)" strokeWidth="2" d="M98 21V41m17-20v20" />
        <circle cx="134" cy="36" r="4" fill="var(--window)" />
        <g stroke="var(--engine)" strokeWidth="4" fill="var(--trim)">
          {[15, 29, 54, 71, 90, 108, 124].map(x => <circle key={x} cx={x} cy="55" r="6" />)}
        </g>
        <path d="M52 55H125" stroke="var(--engine)" strokeWidth="3" />
      </g>
      <g className="vision-steam" fill="var(--steam)">
        <path opacity=".8" d="M1327 279c-4-28-43-6-61-26-25 2-32-13-61-8-24 0-45-24-92-13 54-25 83 3 108-3 22-6 49 4 54 13 28-1 56 14 52 37Z" />
        <path opacity=".44" d="M1292 234q-14 2-30-9-7-10-32-7 39-9 62 16Z" />
      </g>
    </g>
  )
}

function Viaduct() {
  return (
    <>
      <path d="M708 339h892v20H708Z" fill="var(--masonry)" />
      {Array.from({ length: 9 }, (_, i) => <use key={i} href="#rail-arch" x={717 + 92 * i} y="351" />)}
      <path d="M715 346h885" stroke="var(--trim)" strokeWidth="4" />
      <path d="M715 339h885" stroke="var(--engine)" strokeWidth="5" />
      <g clipPath="url(#rail-opening)"><Train /></g>
    </>
  )
}

function Hills() {
  return (
    <>
      <path fill="var(--ridge)" d="m215 514 367-120 57-32 57-12 53-37 26 2 57-43 19-4 23-24 43 12 27-17 34 14 52-20 75 42 64 6 53-23 57 9 42-30 44-13 54-41 81 1 60-36v402H215Z" />
      <path fill="var(--cliff)" opacity=".52" d="m745 360 133-109-42 48 23-6-49 53Zm263-80 22-47 75 42 85 19-120-20-59 25Zm209 22 152-69 49-13-37 33-41 4Z" />
      <path fill="var(--hill)" d="M112 527q197-22 280-65l201-43 76-47 69-14 65-27 32-29 22-3 81-39 38 19 19-2 99 47 65-6 87-27 94-8 145-81 115-3v362H112Z" />
      <path fill="var(--mist)" opacity=".52" d="M644 349q91 4 131-14l135-11-86 19ZM979 312l116-19 148 1-126 12Zm231-28 119-8 49-13 125-2-112 24Z" />
      <path fill="var(--slope)" d="M0 535q188-35 382-37l88-43 144-29 60-50 95-20 59 10 74-29 56 10 90 40 122-12 103-22 105-79 72 17 150-71v341H0Z" />
      <path fill="var(--mist)" opacity=".56" d="M684 427q152-44 340-10t365-39l211 181H627Z" />
    </>
  )
}

function Foreground() {
  return (
    <>
      <g fill="var(--grove)">
        <path d="M0 531q82-11 159-1 167-16 341-69 161-54 209-131 18-19 44-17 32 5 65 47 60 50 146 76 104 26 157 73 146-28 222-142 60-114 257-94v288H0Z" />
        <path d="M668 382q47-62 64-74 17-31 35-26 21 2 38 42l52 64Z" />
        <use href="#rail-palm" transform="translate(783 264) rotate(10) scale(.44)" />
        <use href="#rail-palm" transform="translate(817 321) rotate(-16) scale(.39)" />
        <use href="#rail-palm" transform="translate(1564 217) rotate(-8) scale(.83)" />
        <use href="#rail-grove" transform="translate(542 426) rotate(-16)" />
        <use href="#rail-grove" transform="translate(740 328) rotate(27)" />
        <use href="#rail-grove" transform="translate(1390 350) rotate(-21) scale(1.2)" />
      </g>
      <g fill="var(--base)">
        <path d="M0 481q68 4 135 35 131 9 220-8 108-17 213-52l131-47q49-21 118 11 164 97 318 64 142-41 224-108 87-52 241-53v239H0Z" />
        <use href="#rail-grove" transform="translate(-35 495) rotate(12) scale(.84)" />
        <use href="#rail-grove" transform="translate(573 453) rotate(-16)" />
        <use href="#rail-grove" transform="translate(786 415) rotate(22)" />
        <use href="#rail-grove" transform="translate(1130 499) rotate(-22)" />
        <use href="#rail-grove" transform="translate(1278 439) rotate(-27)" />
        <use href="#rail-grove" transform="translate(1480 350) rotate(-10)" />
        <use href="#rail-palm" transform="translate(1440 158) rotate(-9) scale(1.22)" />
        <use href="#rail-palm" transform="translate(1543 277) rotate(12) scale(.7)" />
        <use href="#rail-palm" transform="translate(1393 287) rotate(12) scale(.49)" />
      </g>
    </>
  )
}

export default function Railway() {
  return (
    <div className="vision-scenery" aria-hidden="true">
      <div className="vision-sun" />
      <svg viewBox="0 0 1600 560" preserveAspectRatio="none">
        <defs>
          <path id="vision-spark" d="M0-9Q1-1 7 0 1 1 0 9-1 1-7 0-1-1 0-9Z" />
          <clipPath id="rail-opening"><rect x="755" width="845" height="360" /></clipPath>
          <g id="rail-carriage">
            <rect width="90" height="41" rx="5" fill="var(--engine)" />
            <path d="M1 6H89M0 30H90M0 35H90" stroke="var(--trim)" strokeWidth="3" />
            <path d="M7 12h8v11H7zm13 0h8v11h-8zm13 0h8v11h-8zm13 0h8v11h-8zm13 0h8v11h-8zm13 0h10v11H72Z" fill="var(--window)" />
            <path d="M0 41H93" stroke="var(--engine)" strokeWidth="4" />
          </g>
          <g id="rail-arch">
            <path fill="var(--masonry)" d="M0 0H92V167H80V50a34 34 0 0 0-68 0v117H0Z" />
            <path fill="var(--engine)" d="M12 153V50a34 34 0 0 1 68 0v103h-7V51c0-33-61-38-61 4ZM0 5h92v4H0Z" />
            <path fill="var(--trim)" d="M1 167V50q0-28 28-32Q5 27 5 51v116ZM0 42h11v5H0Zm81 0h11v5H81Z" opacity=".45" />
          </g>
          <path id="rail-frond" d="M0 0Q19-25 47-30L42-26C79-36 111-5 123 31L109 14l1 7L93 2l5 13-15-18 2 9-16-15 4 11-17-13 3 7-12-8 2 9-14-7 2 7Q16-6 0 4Z" />
          <g id="rail-palm">
            <path d="M-3 0q-14 116 9 218h18Q-5 104 4 0Z" />
            <use href="#rail-frond" transform="rotate(-48) scale(.72 .62)" />
            <use href="#rail-frond" transform="rotate(-12) scale(.98 1)" />
            <use href="#rail-frond" transform="rotate(20) scale(.95 .91)" />
            <use href="#rail-frond" transform="rotate(52) scale(.77 .69)" />
            <use href="#rail-frond" transform="rotate(56) scale(-.6 .62)" />
            <use href="#rail-frond" transform="rotate(21) scale(-.88 .88)" />
            <use href="#rail-frond" transform="rotate(-9) scale(-1.06 1.08)" />
            <use href="#rail-frond" transform="rotate(-39) scale(-.8 .8)" />
            <use href="#rail-frond" transform="rotate(-62) scale(-.5 .58)" />
            <circle r="10" />
          </g>
          <g id="rail-grove">
            <path d="M0 22Q10 4 23 8q9-17 22-7 17-23 34-5 5-18 27-8 12-13 27 7 21-12 28 1 23-8 23 17 13-8 29 6v19H0Z" />
            {[22, 55, 68, 87, 113, 119, 148, 152, 171, 182].map((x, i) =>
              <path key={x} transform={`translate(${x} 6) rotate(${i % 2 ? 21 : -26}) scale(${.4 + i % 4 * .16})`}
                d="M0 0q-29-8-24-37 14 5 21 23Q-8-32 2-51q8 15 3 33 3-8 16-12Q18-8 0 0Z" />
            )}
          </g>
        </defs>
        <Sky />
        <Hills />
        <Viaduct />
        <Foreground />
      </svg>
    </div>
  )
}

import { Marquee } from "./ui/marquee";
import { GooeyText } from "./ui/gooey-text-morphing";

const Logos = {
  visualStudioCode: () => (
    <svg
      className="h-12 w-auto"
      viewBox="-11.9 -2 1003.9 995.6"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m12.1 353.9s-24-17.3 4.8-40.4l67.1-60s19.2-20.2 39.5-2.6l619.2 468.8v224.8s-.3 35.3-45.6 31.4z"
        fill="#2489ca"
      />
      <path
        d="m171.7 498.8-159.6 145.1s-16.4 12.2 0 34l74.1 67.4s17.6 18.9 43.6-2.6l169.2-128.3z"
        fill="#1070b3"
      />
      <path
        d="m451.9 500 292.7-223.5-1.9-223.6s-12.5-48.8-54.2-23.4l-389.5 354.5z"
        fill="#0877b9"
      />
      <path
        d="m697.1 976.2c17 17.4 37.6 11.7 37.6 11.7l228.1-112.4c29.2-19.9 25.1-44.6 25.1-44.6v-671.2c0-29.5-30.2-39.7-30.2-39.7l-197.7-95.3c-43.2-26.7-71.5 4.8-71.5 4.8s36.4-26.2 54.2 23.4v887.5c0 6.1-1.3 12.1-3.9 17.5-5.2 10.5-16.5 20.3-43.6 16.2z"
        fill="#3c99d4"
      />
    </svg>
  ),
  IntelliJIdea: () => (
    <svg
      className="h-12 w-auto"
      preserveAspectRatio="xMidYMid"
      viewBox="0 0 256 256"
      width="256"
      xmlns="http://www.w3.org/2000/svg"
    >
      <linearGradient id="a" x1="0%" x2="99.798658%" y1="50%" y2="50%">
        <stop offset=".26" stop-color="#f97a12" />
        <stop offset=".46" stop-color="#b07b58" />
        <stop offset=".72" stop-color="#577bae" />
        <stop offset=".91" stop-color="#1e7ce5" />
        <stop offset="1" stop-color="#087cfa" />
      </linearGradient>
      <linearGradient
        id="b"
        x1=".344828%"
        x2="121.182266%"
        y1="34.539683%"
        y2="77.619048%"
      >
        <stop offset="0" stop-color="#f97a12" />
        <stop offset=".07" stop-color="#cb7a3e" />
        <stop offset=".15" stop-color="#9e7b6a" />
        <stop offset=".24" stop-color="#757b91" />
        <stop offset=".33" stop-color="#537bb1" />
        <stop offset=".43" stop-color="#387ccc" />
        <stop offset=".54" stop-color="#237ce0" />
        <stop offset=".66" stop-color="#147cef" />
        <stop offset=".79" stop-color="#0b7cf7" />
        <stop offset="1" stop-color="#087cfa" />
      </linearGradient>
      <linearGradient
        id="c"
        x1="78.169014%"
        x2="30.105634%"
        y1="97.749361%"
        y2="-6.624041%"
      >
        <stop offset="0" stop-color="#fe315d" />
        <stop offset=".08" stop-color="#cb417e" />
        <stop offset=".16" stop-color="#9e4e9b" />
        <stop offset=".25" stop-color="#755bb4" />
        <stop offset=".34" stop-color="#5365ca" />
        <stop offset=".44" stop-color="#386ddb" />
        <stop offset=".54" stop-color="#2374e9" />
        <stop offset=".66" stop-color="#1478f3" />
        <stop offset=".79" stop-color="#0b7bf8" />
        <stop offset="1" stop-color="#087cfa" />
      </linearGradient>
      <linearGradient
        id="d"
        x1="20%"
        x2="103.421589%"
        y1="24.086539%"
        y2="132.676282%"
      >
        <stop offset="0" stop-color="#fe315d" />
        <stop offset=".04" stop-color="#f63462" />
        <stop offset=".1" stop-color="#df3a71" />
        <stop offset=".17" stop-color="#c24383" />
        <stop offset=".29" stop-color="#ad4a91" />
        <stop offset=".55" stop-color="#755bb4" />
        <stop offset=".92" stop-color="#1d76ed" />
        <stop offset="1" stop-color="#087cfa" />
      </linearGradient>
      <path d="m64.8 199.6-62-48.8 30.8-57.2 88.4 34.4z" fill="url(#a)" />
      <path
        d="m256 68.4-4.8 148-98.4 39.6-59.2-38.4 86.4-89.6-37.6-83.2 34-40.8z"
        fill="url(#b)"
      />
      <path d="m256 68.4-78 92-35.6-115.6 34-40.8z" fill="url(#c)" />
      <path
        d="m123.2 212.4-102.4 37.2 16.4-57.6 21.2-71.2-58.4-19.6 37.2-101.2 80 9.6 79.2 90.4z"
        fill="url(#d)"
      />
      <path d="m48 48h160v160h-160z" />
      <path
        d="m63.2 178h60v10h-60zm42.8-97.2v-12h-32.8v12h9.2v42h-9.2v12.4h32.8v-12.4h-9.2v-42zm32 55.2c-4.566649.205984-9.110237-.757807-13.2-2.8-3.346034-1.845975-6.327998-4.285763-8.8-7.2l9.2-10.4c1.661272 1.82513 3.542265 3.43741 5.6 4.8 1.93613 1.135124 4.157474 1.69046 6.4 1.6 2.466127.188479 4.864692-.860893 6.4-2.8 1.852667-2.386058 2.712461-5.395334 2.4-8.4v-42.8h14.8v43.2c.151789 3.537935-.391805 7.071293-1.6 10.4-1.055421 3.377032-2.987809 6.413641-5.6 8.8-4.533251 3.365567-9.961237 5.314074-15.6 5.6z"
        fill="#fff"
      />
    </svg>
  ),
  pycharm: () => (
    <div className="h-12 flex items-center justify-start font-bold text-xl gap-3">
      <svg
        className="h-full w-auto"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="m7.833 6.666v-.055c0-1-.667-1.5-1.778-1.5h-1.666v3.055h1.723c1.111 0 1.721-.666 1.721-1.5zm-7.833-6.666v24h24v-24zm2.223 3.167h4c2.389 0 3.833 1.389 3.833 3.445v.055c0 2.278-1.778 3.5-4.001 3.5h-1.666v2.945h-2.166zm9.054 17.833h-9v-1.5h9zm4.779-7.777c-2.944.055-5.111-2.223-5.111-5.057-.001-2.833 2.111-5.166 5.166-5.166 1.889 0 3 .611 3.944 1.556l-1.389 1.61c-.778-.722-1.556-1.111-2.556-1.111-1.658 0-2.873 1.375-2.887 3.084.014 1.709 1.174 3.083 2.887 3.083 1.111 0 1.833-.445 2.61-1.167l1.39 1.389c-.999 1.112-2.166 1.779-4.054 1.779z" />
      </svg>
      PyCharm
    </div>
  ),
  eclipse: () => (
    <svg
      height="92"
      viewBox="0 0 283 92"
      width="283"
      xmlns="http://www.w3.org/2000/svg"
    >
      <metadata />
      <g fill="none" fill-rule="evenodd">
        <path
          d="m266.56 84.3-8.67-11h-2.71v17.7h3.34v-12l9.31 12h2.07v-17.69h-3.34zm-32.41-8.3c4.17 0 5.84 3.34 5.79 6.33s-1.62 6-5.79 6-5.74-3.11-5.81-6 1.66-6.33 5.81-6.33zm0-3c-6.12 0-9.1 4.68-9.1 9.33s2.88 9.13 9.1 9.13 9-4.58 9.08-9.16-2.98-9.3-9.08-9.3zm-21.23 18v-17.69h-3.32v17.69zm-23.56 0h3.34v-14.66h5.61v-3h-14.57v3h5.62zm-18.91-6.44h-6.58l3.29-7.56zm2.83 6.44h3.64l-7.92-17.69h-3.64l-7.96 17.69h3.6l1.51-3.33h9.26zm-38-14.56h3.64c3.85 0 5.46 2.76 5.54 5.52s-1.52 5.83-5.54 5.83h-3.64zm3.64-3.16h-6.92v17.72h6.95c6.2 0 8.93-4.52 8.85-9s-2.8-8.69-8.88-8.69zm-22.37 11-8.67-11h-2.71v17.72h3.34v-12l9.3 12h2.08v-17.69h-3.34zm-27.46-10.94v10.16c0 3-1.56 4.88-4.32 4.88s-4.58-1.69-4.58-4.88v-10.14h-3.31v10.14c0 5.33 3.62 7.91 7.86 7.91 4.45 0 7.67-2.68 7.67-7.91v-10.14zm-33 2.65c4.17 0 5.84 3.34 5.79 6.33s-1.62 6-5.79 6-5.74-3.11-5.82-6 1.66-6.32 5.83-6.32zm0-3c-6.12 0-9.1 4.68-9.1 9.33s2.88 9.13 9.1 9.13 9-4.58 9.08-9.16-2.98-9.29-9.07-9.29zm-29.77 18.01v-6.54h8.87v-3.06h-8.87v-4.83h9.38v-3.21h-12.7v17.64z"
          fill="#f79422"
        />
        <path
          d="m270.23 54.75h-22.17v-8.91h21.38v-6.94h-21.38v-9.14h22.17v-7.22h-29.56v39.54h29.56zm-40-25.66c-3-6.1-9.36-7.84-15.51-7.84-7.28 0-15.29 3.38-15.29 11.5 0 8.86 7.45 11 15.51 12 5.25.56 9.14 2.09 9.14 5.81 0 4.29-4.4 5.92-9.08 5.92s-9.36-1.92-11.11-6.26l-6.21 3.22c2.94 7.22 9.14 9.7 17.21 9.7 8.8 0 16.58-3.78 16.58-12.58 0-9.42-7.67-11.56-15.91-12.58-4.73-.56-8.79-1.52-8.79-5 0-2.93 2.65-5.25 8.17-5.25 4.29 0 8 2.15 9.37 4.4zm-53.34-6.55c-6.21-.05-12.41 0-18.62 0v39.54h7.45v-11.62h11.17c19.36 0 19.31-27.92.02-27.92zm-11.17 7.11h11.17c9.47 0 9.53 14 0 14h-11.15zm-18 32.43v-39.54h-7.39v39.54zm-44-39.54v39.54h27.75v-6.88h-20.25v-32.66zm-12.17 29.46c-2.67777 2.54619-6.22501 3.97653-9.92 4-9.76 0-13.54-6.82-13.6-13.37s4.06-13.7 13.6-13.7c3.54052-.05184 6.96088 1.28328 9.53 3.72l5-4.79c-3.8344-3.85559-9.05236-6.01624-14.49-6-14.27 0-21 10.49-20.93 20.81s6.26 20.33 20.89 20.33c5.58485.13394 10.9894-1.98105 15-5.87zm-39 2.76h-22.18v-8.92h21.38v-6.94h-21.38v-9.14h22.17v-7.22h-29.54v39.54h29.56z"
          fill="#333"
        />
        <path
          d="m10.66 18.52c9-14.1 27.15-19 42.25-12.25l-1-.69c-15.417-9.8859-35.9291-5.40203-45.815 10.015-9.8859 15.417-5.40203 35.9291 10.015 45.815l1.05.63c-12.47-10.9-15.55-29.41-6.5-43.52z"
          fill="#f79422"
        />
        <path
          d="m273 26.41c0-2.52946 2.05054-4.58 4.58-4.58s4.58 2.05054 4.58 4.58-2.05054 4.58-4.58 4.58-4.58-2.05054-4.58-4.58zm8.63 0c0-2.23675-1.81325-4.05-4.05-4.05s-4.05 1.81325-4.05 4.05c-.02176 1.08339.39696 2.12925 1.16035 2.89829s1.80613 1.19547 2.88965 1.18171c1.08986.00541 2.13636-.42652 2.90513-1.19905.76878-.77253 1.19559-1.82113 1.18487-2.91095zm-5.94-2.47h2.31c1.11 0 1.92.5 1.92 1.58.03177.68884-.42275 1.30598-1.09 1.48l1.17 1.67h-1.39l-1-1.5h-.74v1.5h-1.15zm2.15 2.31c.53 0 .82-.26.82-.65s-.32-.66-.82-.66h-1v1.31z"
          fill="#333"
        />
      </g>
    </svg>
  ),
  webstorm: () => (
    <svg
      className="h-12 w-auto"
      preserveAspectRatio="xMidYMid"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
    >
      <linearGradient id="a">
        <stop offset=".28" stop-color="#00cdd7" />
        <stop offset=".94" stop-color="#2086d7" />
      </linearGradient>
      <linearGradient
        id="b"
        x1="41.703097%"
        x2="71.876138%"
        y1="1.924883%"
        y2="95.234742%"
      />
      <linearGradient
        id="c"
        x1="22.489224%"
        x2="82.877155%"
        y1="15.127119%"
        y2="84.762712%"
      >
        <stop offset=".14" stop-color="#fff045" />
        <stop offset=".37" stop-color="#00cdd7" />
      </linearGradient>
      <linearGradient
        id="d"
        x1="11171%"
        x2="11907%"
        y1="-27691.7984%"
        y2="-28759.6256%"
      />
      <path
        d="m34.4 231.2-34.4-204.4 64-26.4 40.4 24 37.6-20 77.6 30-43.6 221.6z"
        fill="url(#b)"
      />
      <path
        d="m256 86.8-33.2-81.6-59.6-5.2-92.8 88.8 24.8 114.8 46.8 32.4 114-67.6-28-52.4z"
        fill="url(#c)"
      />
      <path d="m204.8 74.4 23.2 41.6 28-29.2-20.4-50.8z" fill="url(#d)" />
      <path d="m48 48h160v160h-160z" />
      <path
        d="m63.2 178h60v10h-60zm78.4-52.4 8.4-10.4c6 4.8 12 8 19.6 8 6 0 9.6-2.4 9.6-6.4 0-3.6-2.4-5.6-13.2-8.4-13.2-3.6-21.6-7.2-21.6-20.4v-.4c0-12 9.6-20 22.8-20 8.84879-.0372189 17.449333 2.9236236 24.4 8.4l-7.6 11.2c-4.829185-3.7738755-10.683911-6.0042472-16.8-6.4-5.2 0-8.4 2.4-8.4 6 0 4.4 2.8 6 14 8.8 13.2 3.6 20.8 8.4 20.8 20 0 13.2-10 20.8-24 20.8-10.276359-.37777-20.131699-4.179116-28-10.8zm-12.8-56.8-10 38.4-11.2-38.4h-11.2l-11.2 38.4-10-38.4h-15.6l19.2 66.4h12.4l10.8-38.4 10.8 38.4h12.4l19.2-66.4z"
        fill="#fff"
      />
    </svg>
  ),
  atom: () => (
    <svg className="h-12 w-auto" version="1.1" viewBox="0 0 131 120" id="svg2">
      <defs id="defs14" />
      <path
        d="M 103.96875,29.43727 C 106.08143,18.684552 104.89996,10.523975 99.90625,7.2810201 98.241679,6.2000351 96.24602,5.7270015 94,5.8122701 81.871494,6.2727205 62.301679,22.972344 46.3125,47.59352 27.362362,76.774173 20.627996,106.01897 31.28125,112.93727 c 5.056946,3.28402 13.115147,0.95604 22.21875,-5.53125"
        style={{
          fill: "none",
          stroke: "#000000",
          strokeWidth: "5",
          strokeLinecap: "round",
          strokeOpacity: "1",
        }}
        id="path4"
      />
      <path
        d="m 113.6875,77.15602 c 8.99437,-3.489189 14.52504,-8.265012 14.8125,-13.75 0.6648,-12.685141 -26.94124,-24.429026 -61.6875,-26.25 -3.257461,-0.170716 -6.460588,-0.260544 -9.59375,-0.25 -30.287234,0.101927 -53.9287749,8.410341 -54.53125,19.90625 -0.286892,5.474225 4.7004836,10.782383 13.25,15.1875"
        style={{
          fill: "none",
          stroke: "#000000",
          strokeWidth: "5",
          strokeLinecap: "round",
          strokeOpacity: "1",
        }}
        id="path6"
      />
      <path
        d="M 57,10.53102 C 50.846125,5.4251295 45.074552,2.683237 40.4375,3.0310201 39.20289,3.123617 38.061068,3.4278792 37,3.9685201 25.681946,9.7353567 29.297632,39.560643 45.09375,70.56227 c 15.796118,31.00163 37.775696,51.45434 49.09375,45.6875 10.8844,-5.54588 7.94666,-33.337754 -6.34375,-63.03125"
        style={{
          fill: "none",
          stroke: "#000000",
          strokeWidth: "5",
          strokeLinecap: "round",
          strokeOpacity: "1",
        }}
        id="path8"
      />
      <path
        d="m 73.5,61 a 7.5,7.5 0 0 1 -15,0 7.5,7.5 0 1 1 15,0 z"
        style={{ fill: "#000000", fillOpacity: "1" }}
        id="path10"
      />
    </svg>
  ),
};

export default function Supported() {
  const arr = [
    Logos.visualStudioCode,
    Logos.IntelliJIdea,
    Logos.pycharm,
    Logos.webstorm,
    Logos.atom,
  ];
  const ides = [
    "Visual StudioCode",
    "IntelliJ",
    "PyCharm",
    "WebStorm",
    "Sublime",
    "Atom",
    "Vim",
    "Eclipse",
  ];

  return (
    <section className="relative w-full">
      <div className="absolute inset-0 bg-yellow-400" />
      <div className="relative w-full flex flex-col items-center justify-center gap-12 py-16">
        <div className="flex flex-col items-center justify-center gap-8 text-center">
          <h2 className="text-6xl font-bold tracking-tight">
            Horizon Works With
          </h2>
          <div className="h-[50px] mt-8">
            <GooeyText
              texts={ides}
              morphTime={1}
              cooldownTime={0.25}
              className="font-bold"
              textClassName="text-4xl md:text-5xl font-bold text-black"
            />
          </div>
          <p className="text-muted-foreground text-xl max-w-[700px] leading-relaxed">
            Along with 90+ IDEs, letting you work in your preferred environment
            without interruptions.
          </p>
        </div>
        <Marquee className="w-full px-16">
          {arr.map((Logo, index) => (
            <div
              key={index}
              className="relative h-full w-fit mx-16 flex items-center justify-center"
            >
              <Logo />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

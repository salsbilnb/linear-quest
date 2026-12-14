import { useState } from "react";
import {
  Compass,
  Mountain,
  Trees,
  Castle,
  MapPin,
  BookOpen,
  Lightbulb,
  Trophy,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  LockKeyhole,
  Menu,
  X,
  RotateCcw,
  Calculator,
  Eye,
  Target,
  GraduationCap
} from "lucide-react";

const destinations = [
  {
    id: 0,
    name: "Desa Garis",
    subtitle: "Mengenal konsep garis lurus",
    icon: Trees,
    color: "#67b98b",
    topic: "Konsep Persamaan Garis Lurus",
    explanation:
      "Persamaan garis lurus merupakan persamaan matematika yang jika digambarkan pada bidang koordinat Cartesius akan membentuk sebuah garis lurus.",
    visual:
      "Perhatikan hubungan antara nilai x dan y pada grafik. Setiap pasangan nilai (x, y) merupakan titik yang dapat diletakkan pada bidang koordinat.",
    formula: "y = mx + c",
    points: [
      "x merupakan variabel bebas.",
      "y merupakan variabel terikat.",
      "m merupakan gradien atau kemiringan garis.",
      "c merupakan titik potong garis terhadap sumbu Y."
    ],
    question: "Bentuk umum persamaan garis lurus adalah ...",
    options: ["y = mx + c", "y = x² + c", "y = mx²", "x + y² = 0"],
    answer: 0,
    discussion:
      "Persamaan garis lurus memiliki variabel berpangkat satu. Bentuk yang umum digunakan adalah y = mx + c."
  },
  {
    id: 1,
    name: "Hutan Gradien",
    subtitle: "Memahami kemiringan garis",
    icon: Mountain,
    color: "#e4a34d",
    topic: "Gradien Garis",
    explanation:
      "Gradien adalah ukuran kemiringan suatu garis. Gradien menunjukkan perbandingan perubahan nilai y terhadap perubahan nilai x.",
    visual:
      "Perhatikan dua titik pada garis. Perubahan vertikal disebut perubahan y, sedangkan perubahan horizontal disebut perubahan x.",
    formula: "m = (y₂ - y₁) / (x₂ - x₁)",
    points: [
      "Gradien positif: garis naik dari kiri ke kanan.",
      "Gradien negatif: garis turun dari kiri ke kanan.",
      "Gradien nol: garis horizontal.",
      "Garis vertikal memiliki gradien yang tidak terdefinisi."
    ],
    question: "Diketahui titik A(1, 2) dan B(3, 6). Gradien garis AB adalah ...",
    options: ["1", "2", "3", "4"],
    answer: 1,
    discussion:
      "m = (6 - 2) / (3 - 1) = 4 / 2 = 2."
  },
  {
    id: 2,
    name: "Pegunungan Persamaan",
    subtitle: "Menentukan persamaan garis",
    icon: Mountain,
    color: "#9b8bd6",
    topic: "Menentukan Persamaan Garis",
    explanation:
      "Persamaan garis dapat ditentukan apabila diketahui gradien dan sebuah titik yang dilalui garis tersebut.",
    visual:
      "Gunakan titik (x₁, y₁) dan gradien m untuk membentuk persamaan garis. Titik yang diketahui harus memenuhi persamaan yang diperoleh.",
    formula: "y - y₁ = m(x - x₁)",
    points: [
      "Tentukan gradien garis.",
      "Identifikasi koordinat titik yang diketahui.",
      "Substitusikan nilai ke rumus.",
      "Sederhanakan persamaan."
    ],
    question: "Persamaan garis dengan gradien 2 melalui titik (1, 3) adalah ...",
    options: [
      "y = 2x + 1",
      "y = 2x - 1",
      "y = x + 2",
      "y = 3x + 2"
    ],
    answer: 0,
    discussion:
      "Gunakan y - 3 = 2(x - 1). Setelah disederhanakan, diperoleh y = 2x + 1."
  },
  {
    id: 3,
    name: "Kota Koordinat",
    subtitle: "Menghubungkan persamaan dan grafik",
    icon: MapPin,
    color: "#54a9d6",
    topic: "Grafik Persamaan Garis Lurus",
    explanation:
      "Grafik persamaan garis lurus dapat dibuat dengan menentukan beberapa pasangan nilai x dan y yang memenuhi persamaan.",
    visual:
      "Setiap pasangan koordinat dapat ditandai sebagai titik pada bidang Cartesius. Titik-titik tersebut kemudian dihubungkan untuk membentuk garis.",
    formula: "y = 2x + 1",
    points: [
      "Tentukan beberapa nilai x.",
      "Hitung nilai y menggunakan persamaan.",
      "Buat pasangan koordinat (x, y).",
      "Plot titik pada bidang Cartesius."
    ],
    question: "Jika y = 2x + 1 dan x = 2, nilai y adalah ...",
    options: ["3", "4", "5", "6"],
    answer: 2,
    discussion:
      "Substitusikan x = 2 ke persamaan y = 2(2) + 1 = 5."
  },
  {
    id: 4,
    name: "Kastil Tantangan",
    subtitle: "Menerapkan konsep",
    icon: Castle,
    color: "#e17d83",
    topic: "Penerapan Persamaan Garis Lurus",
    explanation:
      "Persamaan garis lurus dapat digunakan untuk menggambarkan hubungan dua besaran yang berubah secara teratur.",
    visual:
      "Contohnya, biaya perjalanan dapat bergantung pada jarak yang ditempuh apabila biaya bertambah secara tetap untuk setiap satuan jarak.",
    formula: "y = mx + c",
    points: [
      "Identifikasi dua besaran yang berhubungan.",
      "Tentukan perubahan tetap antarbesaran.",
      "Bentuk model matematika.",
      "Interpretasikan hasil dalam konteks masalah."
    ],
    question:
      "Sebuah layanan memiliki biaya awal Rp5.000 dan biaya tambahan Rp2.000 setiap kilometer. Model biayanya adalah ...",
    options: [
      "y = 5000x + 2000",
      "y = 2000x + 5000",
      "y = 7000x",
      "y = 5000x"
    ],
    answer: 1,
    discussion:
      "Biaya awal merupakan konstanta 5000, sedangkan biaya per kilometer merupakan gradien 2000. Jadi y = 2000x + 5000."
  }
];

function Header({ onMenu }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <Compass size={24} />
        </div>
        <div>
          <h1>LINEAR QUEST</h1>
          <span>MATHEMATICS ADVENTURE</span>
        </div>
      </div>

      <nav className="desktop-nav">
        <a href="#home">Beranda</a>
        <a href="#map">Peta Belajar</a>
        <a href="#about">Tentang</a>
      </nav>

      <button className="menu-button" onClick={onMenu}>
        <Menu size={22} />
      </button>
    </header>
  );
}

function Hero({ onStart, completed }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="pulse-dot"></span>
          MEDIA PEMBELAJARAN MATEMATIKA KELAS VIII
        </div>

        <h2>
          Jelajahi Dunia
          <br />
          <span>Persamaan Garis Lurus</span>
        </h2>

        <p>
          Temukan hubungan antara angka, persamaan, dan grafik melalui
          petualangan belajar interaktif.
        </p>

        <div className="hero-actions">
          <button className="primary-button" onClick={onStart}>
            Mulai Petualangan <ArrowRight size={18} />
          </button>
          <a href="#about" className="secondary-button">
            Pelajari Media
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>05</strong>
            <span>Wilayah Belajar</span>
          </div>
          <div>
            <strong>05</strong>
            <span>Tantangan</span>
          </div>
          <div>
            <strong>{completed}/5</strong>
            <span>Wilayah Selesai</span>
          </div>
        </div>
      </div>

      <div className="hero-art">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="planet">
          <div className="planet-land land-one"></div>
          <div className="planet-land land-two"></div>
          <div className="planet-land land-three"></div>
          <div className="planet-line"></div>
        </div>
        <div className="floating-card floating-top">
          <Calculator size={18} />
          <span>y = mx + c</span>
        </div>
        <div className="floating-card floating-bottom">
          <Target size={18} />
          <span>Explore & Learn</span>
        </div>
        <div className="star star-one">✦</div>
        <div className="star star-two">✧</div>
        <div className="star star-three">✦</div>
      </div>
    </section>
  );
}

function Progress({ completed }) {
  return (
    <div className="progress-card">
      <div className="progress-top">
        <div>
          <span className="small-label">PROGRES PEMBELAJARAN</span>
          <h3>Perjalanan Belajarmu</h3>
        </div>
        <div className="progress-number">{completed}/5</div>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${completed * 20}%` }}
        ></div>
      </div>

      <p>{completed === 5
        ? "Semua wilayah telah diselesaikan."
        : `Kamu telah menyelesaikan ${completed} dari 5 wilayah pembelajaran.`}
      </p>
    </div>
  );
}

function DestinationCard({ destination, completed, onClick }) {
  const Icon = destination.icon;

  return (
    <button className="destination-card" onClick={onClick}>
      <div
        className="destination-icon"
        style={{ background: `${destination.color}20`, color: destination.color }}
      >
        <Icon size={28} />
      </div>

      <div className="destination-info">
        <span className="destination-number">
          WILAYAH 0{destination.id + 1}
        </span>
        <h3>{destination.name}</h3>
        <p>{destination.subtitle}</p>
      </div>

      <div className="destination-status">
        {completed ? (
          <CheckCircle2 color="#55b98b" size={22} />
        ) : (
          <ArrowRight size={20} />
        )}
      </div>
    </button>
  );
}

function LearningMap({ completed, onSelect }) {
  return (
    <section className="map-section" id="map">
      <div className="section-heading">
        <div>
          <span className="small-label">YOUR LEARNING WORLD</span>
          <h2>Peta Petualangan</h2>
          <p>Pilih wilayah untuk memulai kegiatan pembelajaran.</p>
        </div>
        <div className="map-label">
          <Compass size={18} />
          <span>FREE EXPLORATION</span>
        </div>
      </div>

      <div className="destination-grid">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            completed={completed.includes(destination.id)}
            onClick={() => onSelect(destination.id)}
          />
        ))}
      </div>
    </section>
  );
}

function Graph({ slope, intercept }) {
  const width = 420;
  const height = 300;
  const min = -5;
  const max = 5;
  const scaleX = width / (max - min);
  const scaleY = height / (max - min);

  const x = (value) => (value - min) * scaleX;
  const y = (value) => height - (value - min) * scaleY;

  const y1 = slope * min + intercept;
  const y2 = slope * max + intercept;

  const clippedY1 = Math.max(min, Math.min(max, y1));
  const clippedY2 = Math.max(min, Math.min(max, y2));

  return (
    <div className="graph-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="graph"
        role="img"
        aria-label={`Grafik garis y sama dengan ${slope}x ditambah ${intercept}`}
      >
        {Array.from({ length: 11 }, (_, i) => {
          const value = i - 5;
          return (
            <g key={value}>
              <line
                x1={x(value)}
                y1="0"
                x2={x(value)}
                y2={height}
                stroke="#e5eaf1"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1={y(value)}
                x2={width}
                y2={y(value)}
                stroke="#e5eaf1"
                strokeWidth="1"
              />
              {value !== 0 && (
                <>
                  <text x={x(value)} y={y(0) + 17} textAnchor="middle">
                    {value}
                  </text>
                  <text x={x(0) - 12} y={y(value) + 4} textAnchor="end">
                    {value}
                  </text>
                </>
              )}
            </g>
          );
        })}

        <line
          x1={x(0)}
          y1="0"
          x2={x(0)}
          y2={height}
          stroke="#63758c"
          strokeWidth="2"
        />

        <line
          x1="0"
          y1={y(0)}
          x2={width}
          y2={y(0)}
          stroke="#63758c"
          strokeWidth="2"
        />

        <text x={width - 12} y={y(0) - 9} textAnchor="end">
          X
        </text>
        <text x={x(0) + 10} y="15">
          Y
        </text>

        <line
          x1={x(min)}
          y1={y(clippedY1)}
          x2={x(max)}
          y2={y(clippedY2)}
          stroke="#6475d9"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <circle cx={x(0)} cy={y(intercept)} r="5" fill="#e28c50" />
      </svg>

      <div className="graph-legend">
        <span><i className="legend-line"></i> Grafik garis</span>
        <span><i className="legend-dot"></i> Titik potong sumbu Y</span>
      </div>
    </div>
  );
}

function LearningContent({ destination, onBack, onComplete, isCompleted }) {
  const [slope, setSlope] = useState(2);
  const [intercept, setIntercept] = useState(1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const Icon = destination.icon;

  function submitAnswer() {
    if (selectedAnswer === null) return;
    setSubmitted(true);
  }

  function resetQuiz() {
    setSelectedAnswer(null);
    setSubmitted(false);
    setShowAnswer(false);
  }

  const correct = selectedAnswer === destination.answer;

  return (
    <main className="learning-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} /> Kembali ke Peta
      </button>

      <div className="learning-title">
        <div
          className="destination-icon large"
          style={{ background: `${destination.color}20`, color: destination.color }}
        >
          <Icon size={32} />
        </div>
        <div>
          <span className="small-label">
            WILAYAH 0{destination.id + 1}
          </span>
          <h2>{destination.name}</h2>
          <p>{destination.subtitle}</p>
        </div>
        {isCompleted && (
          <span className="completed-label">
            <CheckCircle2 size={16} /> Selesai
          </span>
        )}
      </div>

      <section className="learning-section">
        <div className="section-heading compact">
          <div>
            <span className="small-label">01 / PEMAHAMAN KONSEP</span>
            <h3>{destination.topic}</h3>
          </div>
          <BookOpen size={23} />
        </div>

        <div className="concept-grid">
          <article className="concept-card verbal-card">
            <div className="concept-heading">
              <BookOpen size={20} />
              <h4>Representasi Verbal</h4>
            </div>
            <p>{destination.explanation}</p>

            <div className="formula-box">
              <span>RUMUS UTAMA</span>
              <strong>{destination.formula}</strong>
            </div>

            <h4 className="points-title">Hal yang perlu dipahami</h4>
            <ul className="concept-list">
              {destination.points.map((point, index) => (
                <li key={index}>
                  <CheckCircle2 size={16} />
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <article className="concept-card visual-card">
            <div className="concept-heading">
              <Eye size={20} />
              <h4>Representasi Visual</h4>
            </div>

            <p>{destination.visual}</p>

            <div className="visual-example">
              <div className="visual-example-top">
                <span>SIMULASI GRAFIK</span>
                <span className="live-indicator">INTERAKTIF</span>
              </div>

              <Graph slope={slope} intercept={intercept} />

              <div className="slider-group">
                <div className="slider-label">
                  <label>Gradien (m)</label>
                  <strong>{slope}</strong>
                </div>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="1"
                  value={slope}
                  onChange={(event) => setSlope(Number(event.target.value))}
                />

                <div className="slider-label">
                  <label>Titik potong (c)</label>
                  <strong>{intercept}</strong>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={intercept}
                  onChange={(event) => setIntercept(Number(event.target.value))}
                />
              </div>

              <div className="dynamic-equation">
                <span>Persamaan saat ini</span>
                <strong>
                  y = {slope}x {intercept >= 0 ? "+" : "-"} {Math.abs(intercept)}
                </strong>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="learning-section activity-section">
        <div className="section-heading compact">
          <div>
            <span className="small-label">02 / AKTIVITAS BELAJAR</span>
            <h3>Amati dan Analisis</h3>
          </div>
          <Lightbulb size={23} />
        </div>

        <div className="activity-card">
          <h4>Petunjuk pengamatan</h4>
          <p>
            Ubah nilai gradien dan titik potong pada simulasi grafik.
            Amati perubahan posisi dan kemiringan garis. Hubungkan
            perubahan visual tersebut dengan bentuk persamaan.
          </p>

          <div className="reflection-points">
            <div>
              <span>01</span>
              Apa yang terjadi pada garis ketika nilai gradien berubah?
            </div>
            <div>
              <span>02</span>
              Bagaimana posisi garis ketika nilai titik potong berubah?
            </div>
            <div>
              <span>03</span>
              Bagian persamaan mana yang mewakili perubahan tersebut?
            </div>
          </div>
        </div>
      </section>

      <section className="learning-section quiz-section">
        <div className="section-heading compact">
          <div>
            <span className="small-label">03 / EVALUASI PEMAHAMAN</span>
            <h3>Tantangan Pengetahuan</h3>
          </div>
          <Trophy size={23} />
        </div>

        <div className="quiz-card">
          <div className="quiz-label">PERTANYAAN</div>
          <h4>{destination.question}</h4>

          <div className="answer-options">
            {destination.options.map((option, index) => (
              <button
                key={index}
                disabled={submitted}
                className={`answer-option ${
                  selectedAnswer === index ? "selected" : ""
                } ${
                  submitted && index === destination.answer ? "correct" : ""
                } ${
                  submitted && selectedAnswer === index && !correct
                    ? "incorrect"
                    : ""
                }`}
                onClick={() => setSelectedAnswer(index)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
                {submitted && index === destination.answer && (
                  <CheckCircle2 size={18} />
                )}
              </button>
            ))}
          </div>

          {submitted && (
            <div className={`feedback ${correct ? "success" : "error"}`}>
              <strong>{correct ? "Jawaban benar!" : "Jawaban belum tepat."}</strong>
              <p>{destination.discussion}</p>
            </div>
          )}

          <div className="quiz-actions">
            {!submitted ? (
              <button
                className="primary-button"
                onClick={submitAnswer}
                disabled={selectedAnswer === null}
              >
                Periksa Jawaban <ArrowRight size={17} />
              </button>
            ) : (
              <button className="secondary-button" onClick={resetQuiz}>
                <RotateCcw size={16} /> Ulangi
              </button>
            )}

            {submitted && correct && (
              <button
                className="primary-button"
                onClick={() => onComplete(destination.id)}
              >
                Selesaikan Wilayah <CheckCircle2 size={17} />
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-brand">
        <Compass size={23} />
        <strong>LINEAR QUEST</strong>
      </div>
      <p>Media Pembelajaran Matematika · Persamaan Garis Lurus · Kelas VIII</p>
      <span>Belajar melalui kata, visual, dan eksplorasi.</span>
    </footer>
  );
}

export default function App() {
  const [activeDestination, setActiveDestination] = useState(null);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("linear-quest-completed")) || [];
    } catch {
      return [];
    }
  });
  const [mobileMenu, setMobileMenu] = useState(false);

  function completeDestination(id) {
    setCompleted((previous) => {
      const updated = previous.includes(id) ? previous : [...previous, id];
      localStorage.setItem("linear-quest-completed", JSON.stringify(updated));
      return updated;
    });
  }

  function startExploration() {
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="app">
      <Header onMenu={() => setMobileMenu(!mobileMenu)} />

      {mobileMenu && (
        <div className="mobile-menu">
          <button onClick={() => setMobileMenu(false)}>
            <X size={20} />
          </button>
          <a href="#home" onClick={() => setMobileMenu(false)}>Beranda</a>
          <a href="#map" onClick={() => setMobileMenu(false)}>Peta Belajar</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>Tentang</a>
        </div>
      )}

      {activeDestination === null ? (
        <>
          <Hero onStart={startExploration} completed={completed.length} />

          <main className="main-content">
            <Progress completed={completed.length} />
            <LearningMap
              completed={completed}
              onSelect={setActiveDestination}
            />
          </main>
          <Footer />
        </>
      ) : (
        <>
          <LearningContent
            key={activeDestination}
            destination={destinations[activeDestination]}
            onBack={() => setActiveDestination(null)}
            onComplete={completeDestination}
            isCompleted={completed.includes(activeDestination)}
          />
          <Footer />
        </>
      )}
    </div>
  );
}

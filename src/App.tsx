import { useState } from "react";

import SkillGraph from "./components/SkillGraph";

import type {
  SkillLevel,
  SkillCategory,
  InterviewPriority,
} from "./types/skills";


function App() {

  const [level, setLevel] = useState<SkillLevel | "all">("all");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState<SkillCategory | "all">("all");

  const [interview, setInterview] = useState<InterviewPriority | "all">("all");


  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
      }}
    >

      <div
        style={{
          position: "absolute",
          top: 30,
          right: 30,
          zIndex: 10,

          width: "280px",

          background: "#040b14",
          border: "1px solid #0b4d99",
          borderRadius: "10px",

          padding: "22px",

          fontFamily: '"Courier New", monospace',
          color: "#aeb8c5",

          backdropFilter: "blur(6px)",
        }}
      >

        <div
          style={{
            color: "#1683ff",
            fontSize: "18px",
            marginBottom: "20px",
            letterSpacing: "1px",
          }}
        >
          SKILL MAP CONTROL
        </div>


        {/* ПОИСК */}

        <div style={{ marginBottom: "18px" }}>

          <div
            style={{
              fontSize: "13px",
              marginBottom: "8px",
              color: "#7f93aa",
            }}
          >
            ПОИСК
          </div>


          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="поиск навыка..."
            style={{
              width: "100%",
              boxSizing: "border-box",

              background: "transparent",

              border: "1px solid #0b4d99",
              borderRadius: "5px",

              padding: "10px",

              color: "#aeb8c5",

              fontFamily: '"Courier New", monospace',
              fontSize: "14px",

              outline: "none",
            }}
          /> 
          </div>

          {/* ГРЕЙД */}

        <div style={{ marginBottom: "18px" }}>

          <div
            style={{
              fontSize: "13px",
              marginBottom: "8px",
              color: "#7f93aa",
            }}
          >
            ГРЕЙД
          </div>


          <select
            value={level}
            onChange={(e) =>
              setLevel(e.target.value as SkillLevel | "all")
            }
            style={{
              width: "100%",

              background: "#040b14",

              border: "1px solid #0b4d99",
              borderRadius: "5px",

              padding: "10px",

              color: "#aeb8c5",

              fontFamily: '"Courier New", monospace',
              fontSize: "14px",
            }}
          >

            <option value="all">
              ВСЕ
            </option>

            <option value="junior">
              JUNIOR
            </option>

            <option value="middle">
              MIDDLE
            </option>

            <option value="senior">
              SENIOR
            </option>

            <option value="staff">
              STAFF
            </option>

          </select>

        </div>



        {/* СОБЕСЕДОВАНИЯ */}

        <div style={{ marginBottom: "18px" }}>

          <div
            style={{
              fontSize: "13px",
              marginBottom: "8px",
              color: "#7f93aa",
            }}
          >
            СОБЕСЕДОВАНИЯ
          </div>


          <select
            value={interview}
            onChange={(e) =>
              setInterview(
                e.target.value as InterviewPriority | "all"
              )
            }
            style={{
              width: "100%",

              background: "#040b14",

              border: "1px solid #0b4d99",
              borderRadius: "5px",

              padding: "10px",

              color: "#aeb8c5",

              fontFamily: '"Courier New", monospace',
              fontSize: "14px",
            }}
          >
          <option value="all">
              не выбрано
            </option>

            <option value="mandatory">
              ОБЯЗАТЕЛЬНЫЙ
            </option>

            <option value="recommended">
              РЕКОМЕНДУЕТСЯ
            </option>

          </select>

        </div>



        {/* КАТЕГОРИИ */}

        <div>

          <div
            style={{
              fontSize: "13px",
              marginBottom: "10px",
              color: "#7f93aa",
            }}
          >
            КАТЕГОРИИ
          </div>


          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >

            {[
              "SQL",
              "PYTHON",
              "BI",
              "EXCEL",
              "СТАТИСТИКА",
              "МЕТОДЫ АНАЛИЗА",
              "DATA PLATFORM",
              "ML",
              "ДОМЕН",
              "SOFT SKILLS",
            ].map((item) => (

              <label
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",

                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >

                <input
                  type="checkbox"
                />

                {item}

              </label>

            ))}

          </div>

        </div>



        {/* RESET */}

        <button
          style={{
            marginTop: "22px",

            width: "100%",

            background: "transparent",

            border: "1px solid #0b4d99",
            borderRadius: "5px",

            padding: "10px",

            color: "#aeb8c5",

            fontFamily: '"Courier New", monospace',
            fontSize: "14px",

            cursor: "pointer",
          }}
        >
          СБРОС ФИЛЬТРОВ
        </button>


      </div>


      <SkillGraph levelFilter={level} />

    </div>

  );
}


export default App;
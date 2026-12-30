
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function SQLCodeEditor() {
    const navigate = useNavigate();
    const dbRef = useRef(null);

    const [code, setCode] = useState(
        "CREATE TABLE students (\n" +
        "    id INTEGER PRIMARY KEY,\n" +
        "    name TEXT,\n" +
        "    course TEXT\n" +
        ");\n\n" +
        "INSERT INTO students VALUES (1, 'Basha', 'Python');\n" +
        "INSERT INTO students VALUES (2, 'Rahul', 'Java');\n\n" +
        "SELECT * FROM students;"
    );

    const [output, setOutput] = useState([]);
    const [error, setError] = useState("");
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let mounted = true;

        async function loadSQL() {
            try {
                if (!window.initSqlJs) {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement("script");
                        script.src =
                            "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/sql-wasm.js";
                        script.onload = resolve;
                        script.onerror = reject;
                        document.head.appendChild(script);
                    });
                }

                const SQL = await window.initSqlJs({
                    locateFile: (file) =>
                        `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/${file}`
                });
                window.SQL = SQL;

                if (mounted) {
                    dbRef.current = new SQL.Database();
                    setReady(true);
                }
            } catch (err) {
                if (mounted) {
                    setError("Unable to load SQL runtime. Check your internet connection.");
                }
            }
        }

        loadSQL();

        return () => {
            mounted = false;
        };
    }, []);

    const runCode = () => {
        if (!dbRef.current || !ready) return;

        setOutput([]);
        setError("");

        try {
            const results = dbRef.current.exec(code);
            setOutput(results);
            if (results.length === 0) {
                setOutput([]);
                setError("Query executed successfully. No rows returned.");
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const resetEditor = () => {
        if (dbRef.current) {
            dbRef.current.close();
            dbRef.current = new window.SQL.Database();
        }

        setCode("SELECT 'Hello, SQL!' AS message;");
        setOutput([]);
        setError("");
    };

    const loadExample = (query) => {
        setCode(query);
        setOutput([]);
        setError("");
    };

    return (
        <div className="editor-container">
            <nav className="editor-navbar">
                <h2>InterviewMate</h2>

                <button onClick={() => navigate("/learning/sql/beginner")}>
                    Back to Lessons
                </button>
            </nav>

            <main className="editor-content">
                <div className="editor-heading">
                    <div>
                        <span>SQL PLAYGROUND</span>
                        <h1>SQL Code Editor 🗄️</h1>
                        <p>Write, execute and practise SQL queries.</p>
                    </div>

                    <div className="runtime-status">
                        <span className={ready ? "status-ready" : "status-loading"}>
                            ● {ready ? "SQL Ready" : "Loading SQL..."}
                        </span>
                    </div>
                </div>

                <div className="editor-workspace">
                    <div className="editor-panel">
                        <div className="editor-toolbar">
                            <span>📄 query.sql</span>

                            <div>
                                <button onClick={resetEditor}>
                                    Reset
                                </button>

                                <button
                                    className="run-button"
                                    onClick={runCode}
                                    disabled={!ready}
                                >
                                    ▶ Run Query
                                </button>
                            </div>
                        </div>

                        <textarea
                            className="python-textarea"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck="false"
                            placeholder="Write your SQL query here..."
                        />
                    </div>

                    <div className="output-panel">
                        <h3>Query Results</h3>

                        {output.length > 0 ? (
                            output.map((result, index) => (
                                <div key={index}>
                                    <table>
                                        <thead>
                                            <tr>
                                                {result.columns.map((column, i) => (
                                                    <th key={i}>{column}</th>
                                                ))}
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {result.values.map((row, i) => (
                                                <tr key={i}>
                                                    {row.map((value, j) => (
                                                        <td key={j}>
                                                            {value === null ? "NULL" : String(value)}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))
                        ) : (
                            <pre>
                                {error || "Your query results will appear here..."}
                            </pre>
                        )}

                        {error && output.length > 0 && (
                            <p className="editor-error">{error}</p>
                        )}
                    </div>
                </div>

                <div className="editor-tips">
                    <h3>💡 Try these SQL queries</h3>

                    <button onClick={() =>
                        loadExample("CREATE TABLE employees (id INTEGER, name TEXT, salary INTEGER);")
                    }>
                        Create Table
                    </button>

                    <button onClick={() =>
                        loadExample(
                            "CREATE TABLE employees (id INTEGER, name TEXT, salary INTEGER);\n" +
                            "INSERT INTO employees VALUES (1, 'Basha', 30000);\n" +
                            "INSERT INTO employees VALUES (2, 'Rahul', 40000);\n" +
                            "SELECT * FROM employees;"
                        )
                    }>
                        Insert & Select
                    </button>

                    <button onClick={() =>
                        loadExample("SELECT 10 + 20 AS total;")
                    }>
                        Addition
                    </button>

                    <button onClick={() =>
                        loadExample(
                            "CREATE TABLE students (id INTEGER, name TEXT, marks INTEGER);\n" +
                            "INSERT INTO students VALUES (1, 'Basha', 85);\n" +
                            "INSERT INTO students VALUES (2, 'Rahul', 65);\n" +
                            "SELECT * FROM students WHERE marks > 70;"
                        )
                    }>
                        WHERE Condition
                    </button>
                </div>
            </main>
        </div>
    );
}

export default SQLCodeEditor;

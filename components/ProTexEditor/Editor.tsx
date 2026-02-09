import React, { useState, useEffect, useCallback } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { StreamLanguage } from '@codemirror/language';
import { stex } from '@codemirror/legacy-modes/mode/stex';
import { FontSelector } from './FontSelector';
import axios from 'axios';
import { Loader2, Save } from 'lucide-react';

const DEFAULT_LATEX = `\\documentclass{article}
\\usepackage{graphicx}
\\usepackage{geometry}
\\geometry{a4paper, margin=1in}

\\title{ProTex Example}
\\author{Your Name}
\\date{\\today}

\\begin{document}

\\maketitle

\\section{Introduction}
Welcome to ProTex! This is a custom LaTeX editor.
You can type your LaTeX code on the left and see the preview on the right.

\\section{Features}
\\begin{itemize}
    \\item Real-time compilation (debounced)
    \\item Custom Font Support
    \\item Secure Compilation
\\end{itemize}

\\section{Mathematics}
Here is an equation:
\\[ E = mc^2 \\]

\\end{document}
`;

export const ProTexEditor: React.FC = () => {
    const [code, setCode] = useState(DEFAULT_LATEX);
    const [font, setFont] = useState("Default");
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const compile = useCallback(async (latexCode: string, fontName: string) => {
        setLoading(true);
        setError(null);
        try {
            // In a real app, this URL should be configurable
            // We use a relative path assuming the backend is proxied or on same domain
            // If running separately, we might need a full URL
            const response = await axios.post('http://localhost:5000/api/compile', {
                latex_code: latexCode,
                font_name: fontName
            }, {
                responseType: 'blob'
            });

            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            setPdfUrl(url);
        } catch (err: any) {
            console.error(err);
            if (err.response && err.response.data instanceof Blob) {
                 // Try to read the blob error
                 const text = await err.response.data.text();
                 try {
                     const json = JSON.parse(text);
                     setError(json.log || json.error || "Compilation failed");
                 } catch {
                     setError("Compilation failed");
                 }
            } else {
                setError("Network error or server unavailable. Make sure the backend is running on port 5000.");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    // Debounce compilation
    useEffect(() => {
        const timer = setTimeout(() => {
            compile(code, font);
        }, 2000); // 2 seconds debounce

        return () => clearTimeout(timer);
    }, [code, font, compile]);

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 bg-white border-b shadow-sm">
                <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-bold text-gray-800">ProTex Editor</h1>
                    <FontSelector value={font} onChange={setFont} />
                </div>
                <div className="flex items-center space-x-4">
                     {loading && <span className="text-sm text-gray-500 flex items-center"><Loader2 className="animate-spin h-4 w-4 mr-1"/> Compiling...</span>}
                     {error && <span className="text-sm text-red-500 font-semibold" title={error}>Error (see logs below)</span>}
                     <button
                        onClick={() => compile(code, font)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 flex items-center text-sm"
                     >
                        <Save className="h-4 w-4 mr-1" /> Manual Compile
                     </button>
                </div>
            </div>

            {/* Split Screen */}
            <div className="flex flex-1 overflow-hidden">
                {/* Editor */}
                <div className="w-1/2 border-r flex flex-col">
                    <CodeMirror
                        value={code}
                        height="100%"
                        extensions={[StreamLanguage.define(stex)]}
                        onChange={(value) => setCode(value)}
                        className="flex-1 text-base overflow-auto"
                        theme="light"
                    />
                </div>

                {/* Preview */}
                <div className="w-1/2 bg-gray-200 flex items-center justify-center p-4">
                    {pdfUrl ? (
                        <iframe
                            src={pdfUrl}
                            className="w-full h-full border shadow-lg bg-white"
                            title="PDF Preview"
                        />
                    ) : (
                        <div className="text-gray-500 flex flex-col items-center">
                            {loading ? <Loader2 className="animate-spin h-8 w-8 mb-2" /> : null}
                            <span>{loading ? "Compiling..." : "Preview will appear here"}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Error Log Panel (Bottom, visible only on error) */}
            {error && (
                <div className="h-40 bg-red-50 border-t border-red-200 p-2 overflow-auto text-xs font-mono text-red-800">
                    <div className="flex justify-between sticky top-0 bg-red-50">
                        <h3 className="font-bold mb-1">Compilation Log:</h3>
                        <button onClick={() => setError(null)} className="text-red-600 font-bold hover:text-red-800">Close</button>
                    </div>
                    <pre className="whitespace-pre-wrap">{error}</pre>
                </div>
            )}
        </div>
    );
};

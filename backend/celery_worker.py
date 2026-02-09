from celery import Celery
import os
import subprocess
import shutil
import re

# Configure Celery
# Using env vars for configuration is better for Docker
REDIS_URL = os.environ.get('REDIS_URL', 'redis://localhost:6379/0')
celery_app = Celery('protex', broker=REDIS_URL, backend=REDIS_URL)

@celery_app.task
def compile_latex_task(latex_code, font_name, job_id):
    # Create a temporary directory for this job
    # Ensure absolute path
    base_dir = os.path.abspath("temp_uploads")
    work_dir = os.path.join(base_dir, job_id)
    os.makedirs(work_dir, exist_ok=True)

    tex_file = os.path.join(work_dir, "document.tex")
    pdf_file = os.path.join(work_dir, "document.pdf")

    # Font Injection Logic
    processed_code = latex_code
    if font_name and font_name != "Default":
        # Check if fontspec is already used
        if "fontspec" not in processed_code:
            # Try to inject after documentclass
            match = re.search(r'\\documentclass\[?.*?\]?\{.*?\}', processed_code)
            if match:
                end_pos = match.end()
                injection = f"\n\\usepackage{{fontspec}}\n\\setmainfont{{{font_name}}}\n"
                processed_code = processed_code[:end_pos] + injection + processed_code[end_pos:]
            else:
                # Fallback: Prepend (might fail if no documentclass)
                processed_code = f"\\usepackage{{fontspec}}\n\\setmainfont{{{font_name}}}\n" + processed_code
        else:
             # Just set the font if fontspec is present?
             # Simpler to just assume if user uses fontspec they handle it,
             # OR we inject the setmainfont command.
             # Let's try to inject setmainfont in preamble.
             if "\\begin{document}" in processed_code:
                 parts = processed_code.split("\\begin{document}")
                 processed_code = parts[0] + f"\n\\setmainfont{{{font_name}}}\n" + "\\begin{document}" + parts[1]

    # Write LaTeX code to file
    with open(tex_file, "w") as f:
        f.write(processed_code)

    # Compile
    # "Secure Hardening": Disable shell escape.
    # We use xelatex for better font support.
    cmd = [
        "xelatex",
        "-interaction=nonstopmode",
        "-no-shell-escape",
        "-output-directory", work_dir,
        tex_file
    ]

    try:
        # Run compilation
        # Timeout to prevent infinite loops
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)

        if result.returncode == 0 and os.path.exists(pdf_file):
            return {"status": "success", "pdf_path": pdf_file, "log": result.stdout}
        else:
            return {"status": "error", "log": result.stdout}

    except subprocess.TimeoutExpired:
        return {"status": "error", "message": "Compilation timed out."}
    except Exception as e:
        return {"status": "error", "message": str(e)}

import unittest
import json
import os
import sys

# Add backend directory to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import app

class TestAPI(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_index(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertEqual(data["message"], "ProTex LaTeX Editor Backend is running")

    def test_compile_no_data(self):
        response = self.client.post('/api/compile', json={})
        # If no json is sent, it might be None
        # If json is empty dict, data.get('latex_code') is None
        self.assertEqual(response.status_code, 400)

    def test_compile_missing_latex(self):
        response = self.client.post('/api/compile', json={"font_name": "Default"})
        self.assertEqual(response.status_code, 400)

    # We can't easily test actual compilation without xelatex, but we can test the logic flow
    def test_compile_flow(self):
        # This will try to run xelatex and fail because it's not installed
        # But it confirms the API logic reaches the execution point
        response = self.client.post('/api/compile', json={
            "latex_code": "\\documentclass{article}\\begin{document}Hello\\end{document}",
            "font_name": "Default"
        })

        # It should return 400 because compilation fails (xelatex not found)
        # The app returns 400 if result['status'] != 'success'
        self.assertEqual(response.status_code, 400)

        data = json.loads(response.data)
        self.assertIn("error", data)
        # The error log or message should mention xelatex or command not found
        # In python < 3.3 it was OSError, now FileNotFoundError (subclass of OSError)
        # The message will be in 'log'
        log = data.get("log") or ""
        error = data.get("error") or ""
        self.assertTrue("No such file or directory" in log or "error" in error.lower() or "failed" in error.lower() or "not found" in log.lower())

    @property
    def client(self):
        return self.app

if __name__ == '__main__':
    unittest.main()

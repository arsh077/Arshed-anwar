
from playwright.sync_api import sync_playwright

def verify_dashboard():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Login
            page.goto("http://localhost:3000/login")
            page.wait_for_selector("text=Sign in to your account", timeout=10000)

            # Click Demo Admin
            page.get_by_text("Admin", exact=True).click()
            # Wait for email to be populated
            page.wait_for_timeout(500)
            page.click("button:has-text('Sign in')")

            # Wait for dashboard
            # Try waiting for URL change or sidebar
            page.wait_for_url("**/admin", timeout=10000)
            page.wait_for_selector("text=Admin Overview", timeout=10000)
            page.screenshot(path="verification/admin_dashboard.png")
            print("Admin dashboard screenshot taken")

            # Logout
            page.click("button:has-text('Log Out')")

            # Login Employee
            page.wait_for_selector("text=Sign in to your account", timeout=10000)
            page.get_by_text("Employee", exact=True).click()
             # Wait for email to be populated
            page.wait_for_timeout(500)
            page.click("button:has-text('Sign in')")

            # Employee Dashboard
            page.wait_for_url("**/employee", timeout=10000)
            page.wait_for_selector("text=Today's Attendance", timeout=10000)
            page.screenshot(path="verification/employee_dashboard.png")
            print("Employee dashboard screenshot taken")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_dashboard()

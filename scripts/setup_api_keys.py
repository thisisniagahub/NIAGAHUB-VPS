import os
import sys
import subprocess
import time
import json
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def install_package(package):
    subprocess.check_call([sys.executable, "-m", "pip", "install", package])

def check_dependencies():
    required = ['selenium', 'webdriver_manager', 'colorama']
    for package in required:
        try:
            __import__(package)
        except ImportError:
            logger.info(f"Installing missing package: {package}")
            install_package(package)

check_dependencies()

from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
from colorama import Fore, Style, init

init(autoreset=True)

class APIGenerator:
    def __init__(self):
        self.driver = None
        self.wait = None

    def start_browser(self):
        print(f"{Fore.CYAN}🚀 Launching Browser...{Style.RESET_ALL}")
        options = Options()
        # options.add_argument("--headless") # distinct NOT headless so user can login
        options.add_argument("--disable-blink-features=AutomationControlled")
        options.add_argument("--start-maximized")
        # Keep browser open after script finishes? No, we need it for the session.
        options.add_experimental_option("detach", True) 
        
        self.driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
        self.wait = WebDriverWait(self.driver, 30)

    def print_step(self, msg):
        print(f"\n{Fore.YELLOW}👉 STEP: {msg}{Style.RESET_ALL}")

    def print_success(self, msg):
        print(f"{Fore.GREEN}✅ {msg}{Style.RESET_ALL}")
    
    def print_error(self, msg):
        print(f"{Fore.RED}❌ {msg}{Style.RESET_ALL}")

    def wait_for_user_login(self, platform_name, check_url_fragment):
        self.print_step(f"Please Log In to {platform_name}")
        print(f"{Fore.BLUE}ℹ️  The browser is open. Please log in manually if not already logged in.{Style.RESET_ALL}")
        print(f"{Fore.BLUE}ℹ️  Complete any 2FA or CAPTCHA challenges.{Style.RESET_ALL}")
        
        input(f"{Fore.MAGENTA}⌨️  Press ENTER here once you are logged in and verify you can see the dashboard...{Style.RESET_ALL}")
        
        # Basic check
        current = self.driver.current_url
        # if check_url_fragment not in current:
        #     print(f"{Fore.RED}⚠️  Warning: Current URL ({current}) does not look like the expected dashboard.{Style.RESET_ALL}")
        #     choice = input("Continue anyway? (y/n): ")
        #     if choice.lower() != 'y':
        #         return False
        return True

    def setup_facebook(self):
        self.print_step("Setting up Facebook/Meta App")
        self.driver.get("https://developers.facebook.com/apps/")
        
        if not self.wait_for_user_login("Facebook Developers", "developers.facebook.com"):
            return

        print(f"{Fore.CYAN}🤖 Attempting to automate App Creation...{Style.RESET_ALL}")
        
        try:
            # This is a 'best effort' automation as their UI changes frequently
            print("1. Click 'Create App' button manually if script fails to find it.")
            
            # Suggest manual steps if automation is too risky/brittle
            print(f"\n{Fore.WHITE}--------------------------------------------------")
            print("MANUAL INSTRUCTION FALLBACK:")
            print("1. Click 'Create App'")
            print("2. Select 'Other' -> Next")
            print("3. Select 'Business' -> Next")
            print("4. Enter App Name: 'TheFamousMarket'")
            print("5. Click 'Create App'")
            print("6. Go to Settings -> Basic")
            print("--------------------------------------------------{Style.RESET_ALL}\n")
            
            input(f"{Fore.MAGENTA}⌨️  Perform the above steps in the browser, then Press ENTER...{Style.RESET_ALL}")
            
            # Scrape Helper
            print(f"{Fore.CYAN}🕵️  Attempting to scrape App ID and Secret from current page...{Style.RESET_ALL}")
            
            app_id = "UNKNOWN"
            app_secret = "UNKNOWN"
            
            # Try to find elements (These selectors are guesses based on common structures, hence the manual fallback)
            try:
                # Common inputs for App ID
                inputs = self.driver.find_elements(By.TAG_NAME, "input")
                for inp in inputs:
                    val = inp.get_attribute("value")
                    label = inp.get_attribute("aria-label") or ""
                    id_attr = inp.get_attribute("id") or ""
                    
                    if val and val.isdigit() and len(val) > 10:
                        print(f"   Found potential App ID: {val}")
                        app_id = val
                        
            except Exception as e:
                pass
                
            print(f"\n{Fore.GREEN}FOUND CREDENTIALS (Verify them):{Style.RESET_ALL}")
            app_id = input(f"Enter App ID (Found: {app_id}): ") or app_id
            app_secret = input("Enter App Secret (Copy from browser): ")
            
            self.save_env("NEXT_PUBLIC_FACEBOOK_APP_ID", app_id)
            self.save_env("FACEBOOK_CLIENT_SECRET", app_secret)
            
        except Exception as e:
            self.print_error(f"Automation failed: {e}")

    def setup_google(self):
        self.print_step("Setting up YouTube/Google Project")
        self.driver.get("https://console.cloud.google.com/apis/dashboard")
        
        if not self.wait_for_user_login("Google Cloud Console", "console.cloud.google.com"):
            return
            
        print(f"\n{Fore.WHITE}--------------------------------------------------")
        print("MANUAL INSTRUCTION:")
        print("1. Create a New Project (e.g., 'thefamousmarket')")
        print("2. Go to 'Library' -> Search 'YouTube Data API v3' -> Enable")
        print("3. Go to 'Credentials' -> 'Create Credentials' -> 'OAuth client ID'")
        print("4. (If asked) Configure Consent Screen (User Type: External)")
        print("5. Application Type: 'Web application'")
        print("6. Authorized redirect URIs: http://localhost:3000/api/social/youtube/callback")
        print("--------------------------------------------------{Style.RESET_ALL}\n")
        
        input(f"{Fore.MAGENTA}⌨️  Perform the above steps, then Press ENTER to capture credentials...{Style.RESET_ALL}")

        client_id = input("Enter Client ID: ")
        client_secret = input("Enter Client Secret: ")
        
        self.save_env("NEXT_PUBLIC_YOUTUBE_CLIENT_ID", client_id)
        self.save_env("YOUTUBE_CLIENT_SECRET", client_secret)

    def save_env(self, key, value):
        env_path = os.path.join(os.getcwd(), 'apps', 'thefamousmarket', '.env')
        
        # Read existing
        lines = []
        if os.path.exists(env_path):
            with open(env_path, 'r') as f:
                lines = f.readlines()
        
        # Update or Add
        updated = False
        new_lines = []
        for line in lines:
            if line.startswith(f"{key}="):
                new_lines.append(f'{key}="{value}"\n')
                updated = True
            else:
                new_lines.append(line)
        
        if not updated:
            if new_lines and not new_lines[-1].endswith('\n'):
                new_lines.append('\n')
            new_lines.append(f'{key}="{value}"\n')
            
        with open(env_path, 'w') as f:
            f.writelines(new_lines)
            
        self.print_success(f"Saved {key} to .env")

    def run(self):
        print(f"{Fore.GREEN}============================================")
        print("   SOCIAL MEDIA API CREDENTIAL AUTOMATOR    ")
        print("============================================{Style.RESET_ALL}")
        print("This script will guide you through creating API keys.")
        print("Note: You must manually log in to platforms due to security.")
        
        choice = input("\nWhich platform to setup?\n1. Facebook/Instagram\n2. YouTube/Google\n3. Both\nChoice (1-3): ")
        
        self.start_browser()
        
        if choice in ['1', '3']:
            self.setup_facebook()
        if choice in ['2', '3']:
            self.setup_google()
            
        print(f"\n{Fore.GREEN}🎉 Setup Complete! Don't forget to restart your Next.js server.{Style.RESET_ALL}")
        self.driver.quit()

if __name__ == "__main__":
    gen = APIGenerator()
    gen.run()

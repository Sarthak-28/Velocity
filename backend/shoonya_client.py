import logging
import pyotp
import os
from dotenv import load_dotenv
import threading

load_dotenv()

class ShoonyaClient:
    def __init__(self):
        self.api = None
        self.logged_in = False
        
    def login(self):
        user = os.getenv("SHOONYA_USER")
        pwd = os.getenv("SHOONYA_PWD")
        api_key = os.getenv("SHOONYA_API_KEY")
        imei = os.getenv("SHOONYA_IMEI")
        totp_secret = os.getenv("SHOONYA_TOTP_SECRET")

        if not all([user, pwd, api_key, imei, totp_secret]) or user == "your_client_id":
            logging.warning("Shoonya integration skipped: missing or mock credentials in .env")
            return False

        try:
            # We strictly inject their custom API class natively
            from api_shoonya import NorenApi
            
            # Setup base hooks internally 
            self.api = NorenApi(
                host='https://api.shoonya.com/NorenWClientTP/',
                websocket='wss://api.shoonya.com/NorenWSTP/'
            )
            
            # Autogenerating TOTP internally to bypass manual login friction
            totp = pyotp.TOTP(totp_secret)
            factor2 = totp.now()

            # Execute authentication
            response = self.api.login(
                userid=user,
                password=pwd,
                twoFA=factor2,
                vendor_code=user + '_U',
                api_secret=api_key,
                imei=imei
            )

            if response and response.get('stat') == 'Ok':
                logging.info(f"Shoonya TOTP Auto-Login Successful for user {user}!")
                self.logged_in = True
                return True
            else:
                logging.error(f"Shoonya Auto-Login Rejected: {response}")
                return False

        except ImportError:
            logging.warning("api_shoonya package was not found. Cannot proceed with Shoonya auth natively.")
            return False
        except Exception as e:
            logging.error(f"Shoonya automated login exception: {e}")
            return False

def init_shoonya_background():
    client = ShoonyaClient()
    def run():
        client.login()
    t = threading.Thread(target=run, daemon=True)
    t.start()
    return client

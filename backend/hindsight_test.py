
import os
from dotenv import load_dotenv
from hindsight_client import Hindsight

load_dotenv()

BASE_URL = os.getenv("HINDSIGHT_BASE_URL")
API_KEY = os.getenv("HINDSIGHT_API_KEY")
BANK_ID = os.getenv("HINDSIGHT_BANK_ID")

if not all([BASE_URL, API_KEY, BANK_ID]):
    raise ValueError("Missing Hindsight settings in .env")

client = Hindsight(base_url=BASE_URL, api_key=API_KEY)

try:
    client.retain(
        bank_id=BANK_ID,
        content="SEO test: We recommended improving the page title for organic skincare Hyderabad. This is simulated demo data."
    )

    print("SUCCESS: Memory stored!")

    result = client.recall(
        bank_id=BANK_ID,
        query="What SEO improvement did we recommend?"
    )

    print("Retrieved memories:")
    print(result)

except Exception as error:
    print("Hindsight error:", error)

finally:
    client.close()

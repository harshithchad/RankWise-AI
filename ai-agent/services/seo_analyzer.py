
import requests
from bs4 import BeautifulSoup

def analyze_website(url):

    try:
        response = requests.get(
            url,
            timeout=10,
            headers={"User-Agent": "SEO-AI-Agent/1.0"}
        )

        response.raise_for_status()

        soup = BeautifulSoup(response.text, "html.parser")

        title = soup.title.string if soup.title else "No title found"

        description = soup.find(
            "meta",
            attrs={"name": "description"}
        )

        description = (
            description.get("content", "")
            if description else "No description found"
        )

        return {
            "url": url,
            "title": title.strip(),
            "description": description,
            "status_code": response.status_code
        }

    except requests.RequestException as e:
        return {"error": str(e)}

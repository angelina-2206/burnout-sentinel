import requests

def test_api_connection():
    try:
        # Test the API endpoint
        url = "http://localhost:8000/api/analyze"
        data = {"dataset_choice": "sample"}
        
        print("Testing API connection...")
        print(f"URL: {url}")
        print(f"Data: {data}")
        
        response = requests.post(url, data=data)
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text[:200]}...")  # First 200 characters
        
        if response.status_code == 200:
            print("✅ API connection successful!")
            return True
        else:
            print("❌ API connection failed!")
            return False
            
    except Exception as e:
        print(f"❌ Error testing API connection: {e}")
        return False

if __name__ == "__main__":
    test_api_connection()
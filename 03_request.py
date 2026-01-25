import requests

# Send GET request
response = requests.get("https://api.github.com/users/codewithharry")

# Write response text to file
with open("codewithharry.txt", "w") as f:
    f.write(response.text)
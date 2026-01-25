Python Virtual Environment (venv) – Correct Steps ✅
1️⃣ Create a virtual environment
Copy code
Bash
python -m venv env1
👉 This creates a virtual environment named env1
2️⃣ Activate the virtual environment

.\env1\Scripts\Activate.ps

✔ After activation, you’ll see (env1) in the terminal

3️⃣ Install packages inside env1

Package 1 – pandas
Copy code
Bash
pip install pandas

Package 2 – numpy
pip install num

Package 3 – moviepy
pip install moviepy

📌 Important: Install packages after activating the environment

4️⃣ Use packages in Python file (01_venv.py)
Copy code
Python
import pandas
import numpy
import moviepy

✔ If no error comes → package installed correctly

5️⃣ Create another environment (optional)
Copy code
Bash
python -m venv env2
Activate env2:

.\env2\Scripts\Activate.ps1
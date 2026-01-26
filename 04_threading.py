import threading
import time

def worker(num):
    print(f"Thread {num}: Starting")
    time.sleep(2)   # Simulate some work
    print(f"Thread {num}: Finishing")

threads = []

# Create and start threads
for i in range(3):
    thread = threading.Thread(target=worker, args=(i,))
    threads.append(thread)
    thread.start()

# Wait for all threads to finish
for thread in threads:
    thread.join()

print("All threads completed.")
#!/usr/bin/env python3
"""Display statistics for Nginx logs stored in MongoDB."""

from pymongo import MongoClient


def main():
    """Print the total logs, method counts, and GET /status count."""
    with MongoClient("mongodb://127.0.0.1:27017") as client:
        nginx = client.logs.nginx

        print(f"{nginx.count_documents({})} logs")
        print("Methods:")
        for method in ("GET", "POST", "PUT", "PATCH", "DELETE"):
            count = nginx.count_documents({"method": method})
            print(f"\tmethod {method}: {count}")

        status = nginx.count_documents({"method": "GET", "path": "/status"})
        print(f"{status} status check")


if __name__ == "__main__":
    main()

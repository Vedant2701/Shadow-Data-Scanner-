API_KEY = "YOUR_GEMINI_API_KEY_HERE"
# PROMPT = """Analyze the following log file and extract the following information:

# 1.  Potential Credentials: Identify and extract any strings that appear to be usernames, passwords, API keys, or authentication tokens. Output the results in a JSON format with keys 'usernames', 'passwords', 'api_keys', and 'tokens'.
# 2.  IP Addresses and Network Information: Identify and list all IP addresses, hostnames, and network port numbers. Output each item on a new line.
# 3.  Email Addresses and Personal Identifiers: Scan for email addresses, phone numbers, and any other strings that could be used to personally identify an individual. Output the results as a comma-separated list.
# 4.  File Paths and System Information: Extract all file paths, directory names, and system-specific information (e.g., operating system versions). Output the results in a list format, where each item is on a new line.
# 5.  Database Queries and Sensitive SQL: If there are any database queries within the log file, extract them. Pay special attention to any queries that contain sensitive information such as user data or table names. Output the queries in a code block.

# Output Format:
# Potential Credentials: JSON
# IP Addresses and Network Information: Each item in new line
# Email Addresses and Personal Identifiers: Comma separated list
# File Paths and System Information: List
# Database Queries and Sensitive SQL: Code Blocks

# Log File: %s"""

PROMPT = """Analyze the following log file. Return the exact same log file, but with all identified sensitive information enclosed within '<# #>' tags. Sensitive information includes, but is not limited to:

1.  Potential Credentials: Usernames, passwords, API keys, and authentication tokens.
2.  IP Addresses and Network Information: IP addresses, hostnames, and network port numbers.
3.  Email Addresses and Personal Identifiers: Email addresses, phone numbers, and any other strings that could be used to personally identify an individual.
4.  File Paths and System Information: File paths, directory names, and system-specific information (e.g., operating system versions).
5.  Database Queries and Sensitive SQL: Database queries, especially those containing user data or table names.

Maintain the original structure and formatting of the log file. Do not add or remove any lines or characters except for the '<# #>' tags around the identified sensitive information.

Log File: %s"""
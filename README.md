# Shadow Data Scanner

An AI-powered solution to detect, classify, and secure sensitive data (PII/PHI/Financial) hidden within unstructured sources like logs, emails, and chat systems. The system leverages **Large Language Models (LLMs)** and **NLP** to scan data in real time, enforce access control, and ensure compliance with standards like **GDPR** and **HIPAA**.

---

## Problem Statement

Organizations store large volumes of unstructured and forgotten "dark data" in logs, emails, and communication tools, which often contain sensitive information (PII, PHI, financial records). This data:

- Lacks proper classification and access control.
- Presents serious security and compliance risks.
- Is often missed by traditional rule-based data protection tools.

---

## Proposed Solution

**Shadow Data Scanner** uses AI and NLP to automate detection, classification, and protection of sensitive data in real time. Key capabilities include:

- **PII Detection & Classification**  
  Identifies names, emails, phone numbers, and financial data in unstructured text.

- **Automated Access Control**  
  Flags unauthorized exposure and applies role-based restrictions.

- **Auto-Sanitization & Policy Enforcement**  
  Redacts or masks sensitive data and logs violations for compliance.

---

## Key Differentiator

Unlike traditional regex-based scanning tools, our solution:

- Understands **context** using LLMs, not just patterns.
- Applies **real-time**, risk-based policy enforcement.
- Enables **end-to-end automation**, reducing manual review.

---

## Use Case: PII Exposure in System Logs

### Scenario
A financial services company stores system logs containing API activity and debug info. Due to poor practices, sensitive customer PII is logged in plaintext, violating GDPR.

### How Shadow Data Scanner Solves It:

1. **AI-Powered Scanning & Classification**
   - Continuously scans logs for PII (names, credit cards, SSNs, etc.).
   - Assigns risk levels to each detection (low/moderate/high).

2. **Automated Access Control**
   - Flags unauthorized access to sensitive logs.
   - Applies role-based restrictions (e.g., compliance team only).

3. **Auto-Sanitization**
   - Automatically redacts or encrypts high-risk data.
   - Logs and reports violations for audits.

4. **Real-Time Alerts & Compliance Reporting**
   - Sends alerts for high-risk data detection.
   - Generates compliance-ready reports for GDPR/HIPAA audits.

---

## Outcome

- Prevents **data leaks** through real-time detection and redaction.
- Ensures **compliance** with GDPR, HIPAA, and internal policies.
- Reduces **manual overhead** with AI-driven automation.

---

## Tech Stack

- **Backend:** Python, NLP, LLM integration
- **Frontend:** React.js (or similar)
- **Security Automation:** Data classification engine, role-based access control
- **Deployment:** GitHub, Docker (optional for future scale)

---

## Contributors

- **Divyanshu Singh**
- **Vaibhav Pundir**
- **Vedantsingh Pardeshi**
- **Divya Shreshta**

---

## License

This project is currently private and for educational/demo use only.


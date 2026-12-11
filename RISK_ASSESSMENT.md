# Qualitative Risk Assessment Plan — AEROVAULT

## 1. Purpose & Context

This Qualitative Risk Assessment Plan identifies, evaluates, and prioritizes information security risks within the **AEROVAULT** system.

AEROVAULT is an employee information management system built using React, TypeScript, Vite, Chakra UI, and Supabase. It handles employee personal information, user accounts, authentication sessions, and administrative permissions.

Because the system processes personal information such as employee names, email addresses, phone numbers, and user roles, appropriate security controls are necessary to protect data confidentiality, integrity, and availability.

This assessment uses a 5×5 Likelihood–Impact Matrix to evaluate possible threats, identify vulnerabilities, and recommend appropriate security controls.

### 5×5 Likelihood–Impact Rating Scale

- **Risk Score:** `Likelihood (1–5) × Impact (1–5) = 1–25`

**Likelihood:**
- 1 — Rare
- 2 — Unlikely
- 3 — Possible
- 4 — Likely
- 5 — Almost Certain

**Impact:**
- 1 — Insignificant
- 2 — Minor
- 3 — Moderate
- 4 — Major
- 5 — Catastrophic

**Action Thresholds:**
- **Low (1–4):** Accept or monitor during routine maintenance.
- **Medium (5–9):** Remediate within the standard development cycle.
- **High (10–15):** Prioritize remediation within 30 days and strengthen security controls.
- **Critical (16–25):** Immediate remediation required before production use.

---

## 2. Asset Identification

1. **Employee Records (Supabase Database)**
   - Stores employee information, including names, email addresses, and phone numbers.
   - Requires protection against unauthorized viewing, modification, and deletion.

2. **Employee Contact Information (`email` and `phone`)**
   - Contains personal contact information that may be exposed if access restrictions or encryption are insufficient.

3. **User Accounts and Administrative Roles (`ems-users`)**
   - Stores or manages user-related information and administrative role assignments.
   - Determines which users are authorized to access administrative features.

4. **Authentication and Protected Routes**
   - Manages authenticated sessions and access to `/login`, `/dashboard`, `/employees`, and `/users`.
   - Helps prevent unauthorized access to protected system pages.

5. **Supabase Authentication, API, and Configuration**
   - Connects the frontend to Supabase services.
   - Uses environment variables such as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

6. **Employee Management Forms**
   - Accepts employee information during record creation and modification.
   - Requires proper input validation to maintain accurate and consistent records.

7. **Source Code and GitHub Repository**
   - Contains the application's source code and configuration files.
   - Must be protected from accidental exposure of credentials and sensitive configuration.

---

## 3. Threat, Vulnerability & 5×5 Risk Scoring Matrix

| Asset & Threat Scenario | Vulnerability | Likelihood | Impact | Score | Rating & Action | Security Control / Recommended Treatment |
|---|---|---:|---:|---:|---|---|
| **Employee Records:** Unauthorized database access exposes employee personal information. | Insufficient database access restrictions or improperly configured RLS policies. | 3 (Possible) | 4 (Major) | **12** | **High** — Prioritize remediation | Apply Supabase Row Level Security (RLS) policies to restrict database operations to authorized users. |
| **Employee Contact Information (`phone`):** Unauthorized database access exposes phone numbers stored in plaintext. | Phone numbers are not encrypted before database insertion or updates. | 3 (Possible) | 4 (Major) | **12** | **High** — Prioritize remediation | Implement field-level encryption before both INSERT and UPDATE operations. Protect the encryption key and never expose it in frontend code or public repositories. |
| **Employee Contact Information (`email` and `phone`):** Non-admin staff access sensitive employee contact details. | Missing or inconsistent role-based column restrictions. | 4 (Likely) | 3 (Moderate) | **12** | **High** — Prioritize remediation | Enforce RBAC so authorized administrators can view sensitive contact columns while non-admin staff are restricted. |
| **User Accounts (`ems-users`) and `/users` Route:** A non-admin user directly accesses the Users page through its URL. | Navigation links are hidden without sufficient route-level authorization. | 3 (Possible) | 5 (Catastrophic) | **15** | **High** — Prioritize remediation | Implement route-level role checks and enforce database permissions through Supabase RLS policies. |
| **Authentication and Protected Routes:** An unauthenticated visitor accesses the Dashboard or Employees page. | Missing, incomplete, or bypassable authentication session checks. | 4 (Likely) | 4 (Major) | **16** | **Critical** — Immediate remediation | Validate the Supabase authentication session and redirect unauthenticated users to the Login page. |
| **Employee Management Forms:** Invalid or incomplete employee information is saved to the database. | Insufficient validation of required fields, email addresses, and phone number formats. | 4 (Likely) | 2 (Minor) | **8** | **Medium** — Standard development cycle | Implement structured form validation with clear error messages before submitting records. |
| **Supabase API and Environment Variables:** Unauthorized individuals obtain access to sensitive project credentials. | Accidentally committing environment files or exposing privileged keys in frontend code. | 2 (Unlikely) | 5 (Catastrophic) | **10** | **High** — Prioritize remediation | Exclude `.env` and `.env.local` from Git using `.gitignore`. Use only the appropriate Supabase publishable key in the frontend and never expose service-role credentials. |
| **GitHub Repository:** Unauthorized changes or accidental deletion affect the application's source code. | Weak account security, insufficient repository access controls, or unreviewed changes. | 2 (Unlikely) | 4 (Major) | **8** | **Medium** — Standard development cycle | Use strong GitHub account security, limit repository access, and review changes before merging or deploying. |

**Note:** Risk scores represent qualitative estimates for the assessment, not measured incident probabilities. Recommended treatments must be verified against the actual implementation before being described as completed security controls.

---

## 4. Justification & Defense Summary

### 1. Why This Plan Was Created

- AEROVAULT processes employee information and user account details that require appropriate security protection.
- Unauthorized access to employee contact information may result in privacy violations and misuse of personal data.
- The system uses authentication and role-based permissions, making proper session validation and access restrictions essential.
- A structured risk assessment helps identify security weaknesses and prioritize improvements before production deployment.

### 2. Scoring Rationale

- **Authentication and Protected Routes (Score 16 — Critical):** Unauthorized access to protected pages may expose employee information and administrative features.
- **Unauthorized Users Page Access (Score 15 — High):** Improper role restrictions may allow staff members to access administrative information or perform unauthorized actions.
- **Employee Contact Information Exposure (Score 12 — High):** Exposure of email addresses and phone numbers may lead to privacy violations, unwanted contact, or phishing attempts.
- **Plaintext Phone Storage (Score 12 — High):** If phone numbers are stored without encryption, unauthorized database access may expose sensitive contact information.
- **Employee Form Validation (Score 8 — Medium):** Missing validation can result in incomplete, inconsistent, or incorrectly formatted employee records.
- **Credential Exposure (Score 10 — High):** Exposed project credentials may allow unauthorized access to connected Supabase resources, depending on the permissions of the exposed key.

### 3. Prioritization & Control Defense

Security improvements should be prioritized according to their risk scores:

1. **Secure authentication and protected routes (Critical):**
   - Verify active Supabase sessions.
   - Restrict access to protected pages.
   - Ensure logout properly terminates the user's session.

2. **Strengthen role-based access control (High):**
   - Restrict administrative pages to authorized administrators.
   - Apply appropriate database RLS policies.
   - Restrict sensitive employee information based on user roles.

3. **Protect employee contact information (High):**
   - Implement phone field encryption before database INSERT and UPDATE operations.
   - Protect encryption keys and avoid exposing them in public repositories.
   - Verify that stored phone values are encrypted.

4. **Protect Supabase credentials (High):**
   - Keep environment files out of GitHub.
   - Use appropriate publishable credentials in the frontend.
   - Never expose privileged service-role keys.

5. **Improve employee form validation (Medium):**
   - Validate required employee fields.
   - Check email and phone number formats.
   - Provide clear validation messages before database submission.

### 4. Continuous Monitoring and Review

AEROVAULT's security controls should be reviewed regularly to ensure that authentication, authorization, database policies, and employee information handling remain effective.

Any new features, changes to user permissions, or modifications to database operations should be evaluated for possible security risks before deployment.

---

## 5. Conclusion

The qualitative risk assessment identifies authentication security, role-based access control, employee information protection, and credential management as important security priorities for AEROVAULT.

By implementing and continuously reviewing the recommended controls, AEROVAULT can improve the confidentiality, integrity, and availability of employee information while providing a more secure environment for authorized users.
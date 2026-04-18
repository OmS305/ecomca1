import AdminShell from '../components/AdminShell';
import Card from '../components/Card';

const securityCards = [
  {
    icon: '🔐',
    title: 'Data Encryption',
    content: (
      <>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h5 className="mb-2 text-sm font-bold text-gray-900">🌐 In Transit</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• HTTPS / TLS 1.3 on all API endpoints</li>
              <li>• Browser ↔ Server communication fully encrypted</li>
              <li>• SSL Certificate: <span className="font-bold text-emerald-600">A+ Rating</span></li>
            </ul>
          </div>
          <div>
            <h5 className="mb-2 text-sm font-bold text-gray-900">💾 At Rest</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Passwords hashed using <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs">bcrypt (12 salt rounds)</span></li>
              <li>• Financial data (BNPL records, payment history) encrypted using <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs">AES-256</span></li>
              <li>• Database backups encrypted before storage</li>
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Encryption Flow</p>
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-gray-50 px-4 py-3">
            {['Browser', '🔒 TLS 1.3', 'API Server', '🔒 AES-256', 'Database'].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <span className={`rounded-lg px-3 py-2 text-xs font-bold ${
                  item.includes('🔒') ? 'bg-emerald-100 text-emerald-700' : 'bg-white border border-gray-200 text-gray-700 shadow-sm'
                }`}>
                  {item}
                </span>
                {i < 4 && !item.includes('🔒') && <span className="text-emerald-400 font-bold">→</span>}
              </div>
            ))}
          </div>
        </div>
      </>
    ),
  },
  {
    icon: '🛡️',
    title: 'Authentication & Authorization',
    content: (
      <>
        <ul className="space-y-2 text-sm text-gray-600 mb-5">
          <li>• <span className="font-semibold text-gray-800">JWT Tokens:</span> Signed with RS256 algorithm, expire after 24 hours</li>
          <li>• <span className="font-semibold text-gray-800">Role-Based Access Control:</span> 3 roles — Buyer, Supplier, Admin</li>
        </ul>

        <div className="overflow-x-auto mb-5">
          <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-50">
                <th className="py-2.5 px-4 text-left font-semibold text-gray-600">Feature</th>
                <th className="py-2.5 px-4 text-center font-semibold text-gray-600">Buyer</th>
                <th className="py-2.5 px-4 text-center font-semibold text-gray-600">Supplier</th>
                <th className="py-2.5 px-4 text-center font-semibold text-gray-600">Admin</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Browse Catalog', '✅', '✅', '✅'],
                ['Place Orders', '✅', '❌', '✅'],
                ['Manage Listings', '❌', '✅', '✅'],
                ['View Analytics', '❌', 'Limited', '✅'],
                ['Admin Dashboard', '❌', '❌', '✅'],
              ].map(([feature, buyer, supplier, admin]) => (
                <tr key={feature} className="border-t border-gray-50">
                  <td className="py-2.5 px-4 text-gray-700 font-medium">{feature}</td>
                  <td className="py-2.5 px-4 text-center">{buyer}</td>
                  <td className="py-2.5 px-4 text-center">{supplier}</td>
                  <td className="py-2.5 px-4 text-center">{admin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 text-sm text-gray-600">
          <div>
            <p className="font-semibold text-gray-800">OTP Verification required for:</p>
            <p className="text-gray-500 mt-1">Registration, password reset, BNPL credit activation, orders above ₹50,000</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Session invalidation on:</p>
            <p className="text-gray-500 mt-1">Logout, password change, suspicious location change</p>
          </div>
        </div>
      </>
    ),
  },
  {
    icon: '✅',
    title: 'Data Validation & Injection Prevention',
    content: (
      <>
        <ul className="space-y-3 text-sm text-gray-600 mb-5">
          <li>
            <span className="font-semibold text-gray-800">Frontend validation:</span> All forms validated with regex before API call (email format, GST number format, phone number, file type/size)
          </li>
          <li>
            <span className="font-semibold text-gray-800">Backend validation:</span> Every API endpoint re-validates inputs independently (frontend validation is never trusted alone)
          </li>
          <li>
            <span className="font-semibold text-gray-800">SQL Injection:</span> All database queries use parameterized statements — raw SQL with user input is never used
          </li>
          <li>
            <span className="font-semibold text-gray-800">XSS Prevention:</span> All user-generated content (product descriptions, reviews) is sanitized using DOMPurify before rendering
          </li>
          <li>
            <span className="font-semibold text-gray-800">CSRF Protection:</span> All state-changing requests require CSRF token in header
          </li>
        </ul>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">Example: SQL Injection Attempt</p>
          <div className="rounded-lg bg-gray-900 p-4 text-sm font-mono">
            <p className="text-red-400">User types: <span className="text-white">&quot;; DROP TABLE users; --&quot;</span> in search box</p>
            <p className="mt-2 text-emerald-400">System response: Input rejected at validation layer.</p>
            <p className="text-emerald-400">Query never reaches database. Incident logged.</p>
          </div>
        </div>
      </>
    ),
  },
  {
    icon: '🇮🇳',
    title: 'Data Privacy — DPDP Act 2023 Compliant',
    content: (
      <>
        <p className="mb-4 text-sm text-gray-600">
          Full compliance with India&rsquo;s Digital Personal Data Protection Act 2023:
        </p>
        <div className="grid gap-3 sm:grid-cols-2 mb-5">
          {[
            { label: 'Consent', desc: 'Explicit opt-in consent collected during registration for each data use case (orders, marketing, analytics)' },
            { label: 'Data Minimization', desc: 'We only collect data necessary for platform operation' },
            { label: 'Right to Access', desc: 'Buyers can download all their data from account settings' },
            { label: 'Right to Erasure', desc: 'Account deletion removes all PII within 30 days' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
              <p className="text-sm font-bold text-emerald-800">{item.label}</p>
              <p className="mt-1 text-xs text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800 font-medium mb-5">
          🚫 We NEVER sell customer data to third parties. Anonymized aggregate data only used for internal analytics.
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Consent Flow</p>
          <div className="flex flex-wrap items-center gap-2">
            {['User registers', 'Consent form shown', 'User selects permissions', 'Preferences saved', 'Can update anytime in settings'].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-xl bg-white border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm whitespace-nowrap">
                  {step}
                </span>
                {i < 4 && <span className="text-emerald-400 font-bold">→</span>}
              </div>
            ))}
          </div>
        </div>
      </>
    ),
  },
  {
    icon: '💳',
    title: 'Payment Security',
    content: (
      <>
        <div className="space-y-4 text-sm text-gray-600">
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <p className="font-bold text-blue-800">PCI-DSS Compliance</p>
            <p className="mt-1 text-gray-600">We do not store card numbers anywhere on our servers. Payment processing delegated entirely to Razorpay (PCI-DSS Level 1).</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">BNPL Audit Trail</p>
            <p className="text-gray-500 mt-1">Every credit transaction has immutable audit log with timestamp, amount, approver, and IP address.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Fraud Detection</p>
            <p className="text-gray-500 mt-1">Orders above ₹1 Lakh trigger additional verification. Unusual purchase patterns flagged for manual review.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Payment Failure Handling</p>
            <p className="text-gray-500 mt-1">Failed payments never partially deduct funds. Idempotency keys prevent duplicate charges.</p>
          </div>
        </div>
      </>
    ),
  },
  {
    icon: '🖥️',
    title: 'Infrastructure Security & Monitoring',
    content: (
      <>
        <div className="space-y-3 text-sm text-gray-600 mb-6">
          <div>
            <p className="font-semibold text-gray-800">Rate Limiting</p>
            <p className="text-gray-500 mt-1">100 API requests/minute per IP. Brute force login attempts blocked after 5 failures (15-min lockout).</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">DDoS Protection</p>
            <p className="text-gray-500 mt-1">Cloudflare WAF (Web Application Firewall) protects all traffic before it reaches our servers.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Security Monitoring</p>
            <p className="text-gray-500 mt-1">Real-time alerts for: failed login spikes, unusual data export volumes, admin actions outside business hours.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Penetration Testing</p>
            <p className="text-gray-500 mt-1">Quarterly security audits by third-party firm.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-800">Vulnerability Disclosure</p>
            <p className="text-gray-500 mt-1">Responsible disclosure program active at <span className="font-mono text-emerald-600">security@stylestock.pro</span></p>
          </div>
        </div>

        {/* live status dashboard */}
        <div className="rounded-xl bg-gray-900 p-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/50">Security Status Dashboard</p>
          <div className="space-y-3">
            {[
              { status: '🟢', label: 'SSL Certificate', value: 'Valid (expires Dec 2025)' },
              { status: '🟢', label: 'Last Security Scan', value: 'April 17, 2025 — 0 critical issues' },
              { status: '🟢', label: 'API Rate Limiting', value: 'Active' },
              { status: '🟢', label: 'DDoS Protection', value: 'Active (Cloudflare)' },
              { status: '🟢', label: 'Backup Encryption', value: 'Active — Last backup: 2 hours ago' },
              { status: '🟡', label: 'Pending', value: 'Q2 Penetration Test (scheduled May 2025)' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <span>{item.status}</span>
                <span className="font-medium text-white/80">{item.label}:</span>
                <span className="text-white/50">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    ),
  },
];

const SecurityPage = () => (
  <AdminShell
    title="Security & Compliance"
    subtitle="Platform security practices, data privacy compliance, and infrastructure monitoring"
    eyebrow="Security Center"
  >
    <div className="space-y-6">
      {securityCards.map((card) => (
        <Card key={card.title}>
          <div className="flex items-center gap-3 mb-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
              {card.icon}
            </span>
            <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
          </div>
          {card.content}
        </Card>
      ))}
    </div>
  </AdminShell>
);

export default SecurityPage;

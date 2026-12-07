export type AdminRoleType = "SUPER_ADMIN" | "BRANCH_ADMIN" | "SECRETARIAT_ADMIN";

export interface AdminMemberRecord {
  id: string;
  fullName: string;
  branch: "Family Branch A" | "Family Branch B" | "Family Branch C" | "Family Branch D";
  location: string;
  lineageHead: string;
  joinedDate: string;
  status: "VERIFIED" | "PENDING" | "REVIEW";
}

export interface AdminInquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: "UNREAD" | "REVIEWED" | "ARCHIVED";
}

export interface ContributionDriveRecord {
  id: string;
  title: string;
  targetAmount: number;
  raisedAmount: number;
  contributorsCount: number;
  deadline: string;
  status: "ACTIVE" | "COMPLETED";
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  role: AdminRoleType;
  action: string;
  target: string;
  timestamp: string;
  severity: "INFO" | "IMPORTANT" | "SECURITY";
}

export interface BranchSummaryMetric {
  branchId: string;
  name: string;
  verifiedMembers: number;
  pendingCount: number;
  contributionRate: number;
  branchAdmin: string;
}

// ---------------------------------------------------------------------------
// SUPER ADMIN DEMONSTRATION DATASET (Prepared for Phase 2 PostgreSQL + RBAC)
// ---------------------------------------------------------------------------

export const ADMIN_KPI_METRICS = {
  totalMembers: 684,
  verifiedMembers: 642,
  pendingVerifications: 18,
  activeBranches: 4,
  welfareFundTotal: "₦14,850,000",
  welfareFundTarget: "₦20,000,000",
  welfarePercent: 74,
  unreadInquiries: 4,
  upcomingEvents: 3,
};

export const BRANCH_SUMMARY_METRICS: BranchSummaryMetric[] = [
  {
    branchId: "branch-a",
    name: "Family Branch A",
    verifiedMembers: 196,
    pendingCount: 4,
    contributionRate: 88,
    branchAdmin: "Chief C. O. Ndefo",
  },
  {
    branchId: "branch-b",
    name: "Family Branch B",
    verifiedMembers: 174,
    pendingCount: 5,
    contributionRate: 79,
    branchAdmin: "Mrs. N. E. Ezeikeoha",
  },
  {
    branchId: "branch-c",
    name: "Family Branch C",
    verifiedMembers: 148,
    pendingCount: 6,
    contributionRate: 72,
    branchAdmin: "Dr. K. C. Ndefo (Diaspora)",
  },
  {
    branchId: "branch-d",
    name: "Family Branch D",
    verifiedMembers: 124,
    pendingCount: 3,
    contributionRate: 64,
    branchAdmin: "Engr. T. A. Ndefo",
  },
];

export const ADMIN_MEMBER_RECORDS: AdminMemberRecord[] = [
  {
    id: "MEM-2026-041",
    fullName: "Chukwudi Emmanuel Ndefo",
    branch: "Family Branch C",
    location: "London, United Kingdom",
    lineageHead: "Elder O. Ndefo Lineage",
    joinedDate: "Nov 22, 2026",
    status: "PENDING",
  },
  {
    id: "MEM-2026-042",
    fullName: "Adaeze Ngozi Ezeikeoha",
    branch: "Family Branch B",
    location: "Enugu, Nigeria",
    lineageHead: "Chief M. Ezeikeoha Lineage",
    joinedDate: "Nov 20, 2026",
    status: "PENDING",
  },
  {
    id: "MEM-2026-043",
    fullName: "Obinna Victor Ndefo",
    branch: "Family Branch D",
    location: "Lagos, Nigeria",
    lineageHead: "Dr. A. Ndefo Lineage",
    joinedDate: "Nov 18, 2026",
    status: "REVIEW",
  },
  {
    id: "MEM-2026-038",
    fullName: "Ifeoma Grace Okafor-Ndefo",
    branch: "Family Branch A",
    location: "Awka, Anambra State",
    lineageHead: "Patriarch Homestead House",
    joinedDate: "Nov 12, 2026",
    status: "VERIFIED",
  },
  {
    id: "MEM-2026-035",
    fullName: "Kelechi Samuel Ndefo",
    branch: "Family Branch C",
    location: "Houston, TX, USA",
    lineageHead: "Elder O. Ndefo Lineage",
    joinedDate: "Nov 05, 2026",
    status: "VERIFIED",
  },
  {
    id: "MEM-2026-031",
    fullName: "Nnamdi Patrick Ezeikeoha",
    branch: "Family Branch A",
    location: "Abuja, FCT",
    lineageHead: "Patriarch Homestead House",
    joinedDate: "Oct 29, 2026",
    status: "VERIFIED",
  },
];

export const ADMIN_INQUIRIES: AdminInquiryRecord[] = [
  {
    id: "INQ-904",
    fullName: "Dr. Uchechukwu Ndefo",
    email: "uche.ndefo@example.org",
    phone: "+44 7700 900412",
    subject: "Diaspora Delegation Registration for Dec 2026 Assembly",
    message:
      "Warm greetings to the Central Secretariat. Our UK chapter has 18 family members travelling home for the December General Assembly. Please share the official schedule and accommodation liaison details.",
    date: "2 hours ago",
    status: "UNREAD",
  },
  {
    id: "INQ-903",
    fullName: "Chinelo Maryann Ezeikeoha",
    email: "chinelo.m@example.org",
    phone: "+234 803 555 0198",
    subject: "2026 Educational Grant Documentation",
    message:
      "I have submitted my university admission letter and branch endorsement for the undergraduate grant scheme. Kindly confirm receipt by the Education Committee.",
    date: "Yesterday",
    status: "UNREAD",
  },
  {
    id: "INQ-902",
    fullName: "Elder Matthias Okonkwo-Ndefo",
    email: "m.okonkwo@example.org",
    phone: "+234 809 221 4401",
    subject: "Historical Photographs for Oral Archive Project",
    message:
      "I have 14 archival photographs from the 1978 and 1984 family reunions in good condition. How can the Heritage Committee arrange high-resolution scanning?",
    date: "Nov 21, 2026",
    status: "REVIEWED",
  },
  {
    id: "INQ-901",
    fullName: "Somtochukwu David Ndefo",
    email: "somto.d@example.org",
    phone: "+1 713 555 0144",
    subject: "Youth Mentorship Summit Speaker Volunteering",
    message:
      "I would be honored to host a virtual career session on software engineering and product leadership for our NextGen youths.",
    date: "Nov 18, 2026",
    status: "ARCHIVED",
  },
];

export const CONTRIBUTION_DRIVES: ContributionDriveRecord[] = [
  {
    id: "DRV-01",
    title: "Central Civic Secretariat & Archive Complex (Phase II)",
    targetAmount: 12000000,
    raisedAmount: 9450000,
    contributorsCount: 248,
    deadline: "December 20, 2026",
    status: "ACTIVE",
  },
  {
    id: "DRV-02",
    title: "2026 Educational Excellence & Scholarship Endowment",
    targetAmount: 5000000,
    raisedAmount: 3800000,
    contributorsCount: 185,
    deadline: "December 15, 2026",
    status: "ACTIVE",
  },
  {
    id: "DRV-03",
    title: "Annual General Assembly & Elders Welfare Levy",
    targetAmount: 3000000,
    raisedAmount: 1600000,
    contributorsCount: 142,
    deadline: "December 27, 2026",
    status: "ACTIVE",
  },
];

export const AUDIT_LOGS: AuditLogRecord[] = [
  {
    id: "AUD-501",
    actor: "Chief Executive Secretary",
    role: "SUPER_ADMIN",
    action: "Approved Public Event",
    target: "Ezeikeoha Ndefo Annual General Assembly (Dec 28)",
    timestamp: "Today, 09:42 AM",
    severity: "IMPORTANT",
  },
  {
    id: "AUD-500",
    actor: "Branch C Secretariat",
    role: "BRANCH_ADMIN",
    action: "Submitted Lineage Verification",
    target: "Chukwudi Emmanuel Ndefo (MEM-2026-041)",
    timestamp: "Yesterday, 04:15 PM",
    severity: "INFO",
  },
  {
    id: "AUD-499",
    actor: "Central Records Officer",
    role: "SECRETARIAT_ADMIN",
    action: "Published Public Announcement",
    target: "2026 Educational Excellence Grant Scheme",
    timestamp: "Nov 10, 2026",
    severity: "INFO",
  },
  {
    id: "AUD-498",
    actor: "Chief Executive Secretary",
    role: "SUPER_ADMIN",
    action: "Updated RBAC Policy Matrix",
    target: "Branch Admin Financial Read-Only Permissions",
    timestamp: "Nov 04, 2026",
    severity: "SECURITY",
  },
];

/**
 * Auto-generated definitions file ("pnpm i18n")
 */
import type { Languages } from "./languages.ts";

export type I18nNav = { features: string; pricing: string; docs: string };

export type I18nHero = {
  label: string;
  title: string[];
  badge: string;
  ledger: { debit: string; credit: string; balance: string };
  assistant: { question: string; thinking: string; thought: string; detail: string };
};

export type I18nVideo = { label: string; description: string };

export type I18nDemo = {
  label: string;
  description: string;
  nav: {
    assistant: string;
    billing: string;
    clients: string;
    invoices: string;
    banking: string;
    bankAccounts: string;
    payroll: string;
    employees: string;
    insurances: string;
    payslips: string;
    salaryDeclaration: string;
    accounting: string;
    journal: string;
    balanceSheet: string;
    incomeStatement: string;
    accountLedger: string;
    vat: string;
    organization: string;
    team: string;
    settings: string;
    migrations: string;
  };
  chat: { placeholder: string; readOnly: string; history: string; new: string };
  turns: { question: string; thinking: string; answer: string[] }[];
  labels: {
    search: string;
    all: string;
    type: string;
    name: string;
    city: string;
    email: string;
    phone: string;
    company: string;
    individual: string;
    createClient: string;
    issueDate: string;
    dueDate: string;
    client: string;
    status: string;
    currency: string;
    total: string;
    remaining: string;
    paidStatus: string;
    createInvoice: string;
    number: string;
    amount: string;
    iban: string;
    balance: string;
    reconciliation: string;
    upToDate: string;
    createBankAccount: string;
    date: string;
    reference: string;
    account: string;
    description: string;
    debit: string;
    credit: string;
    invoicePayment: string;
    invoiceOpening: string;
    createEntry: string;
    employee: string;
    title: string;
    paidOn: string;
    bank: string;
    receivable: string;
    services: string;
    rent: string;
    lastName: string;
    firstName: string;
    employment: string;
    since: string;
    addEmployee: string;
    dates: string;
    gross: string;
    toPay: string;
    payslipPaid: string;
    generatePayslips: string;
  };
};

export type I18nBuild = {
  label: string;
  title: string;
  punchline: string;
  steps: { title: string; text: string; source: string }[];
  target: string;
};

export type I18nBoring = {
  label: string;
  title: string;
  punchline: string;
  groups: { name: string; items: string[] }[];
};

export type I18nLessBoring = {
  label: string;
  title: string;
  punchline: string;
  prompt: string;
  cards: { title: string; text: string }[];
};

export type I18nSwiss = { title: string; text: string }[];

export type I18nFeatures = {
  payrollNotCertified: { link: string; text: string };
  groups: { name: string; items: { title: string; text: string }[] }[];
};

export type I18nContact = {
  label: { name: string; email: string; company: string; message: string };
  action: { send: string };
  status: { sent: string; error: string; limit: string };
};

export type I18nPricing = {
  billing: { label: string; year: string; month: string };
  perMonth: string;
  perMonthBilledYearly: string;
  customPricing: string;
  vatExcluded: string;
  payrollNotCertified: string;
  cloud: { description: string; features: string[]; action: string };
  instance: { description: string; features: string[]; action: string };
  onPrem: { description: string; features: string[]; action: string };
};

export type I18nFooter = {
  product: string;
  getStarted: string;
  features: string;
  pricing: string;
  becomeTester: string;
  changelog: string;
  data: string;
  status: string;
  migrate: string;
  docs: string;
  assistant: string;
  billing: string;
  templates: string;
  banking: string;
  payroll: string;
  accounting: string;
  developers: string;
  selfHosting: string;
  about: string;
  contact: string;
  legal: string;
  terms: string;
  privacy: string;
  impressum: string;
};

export type I18nStructuredData = { keywords: string[] };

export interface I18n {
  lang: Languages;
  nav: I18nNav;
  hero: I18nHero;
  video: I18nVideo;
  demo: I18nDemo;
  build: I18nBuild;
  boring: I18nBoring;
  lessBoring: I18nLessBoring;
  swiss: I18nSwiss;
  features: I18nFeatures;
  contact: I18nContact;
  pricing: I18nPricing;
  footer: I18nFooter;
  structuredData: I18nStructuredData;
}

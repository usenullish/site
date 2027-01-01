import type { AstroComponentFactory } from "astro/runtime/server/render/astro/factory.js";
import {
  Calculator,
  DatabaseArrowUp,
  Landmark,
  ReceiptText,
  Settings,
  Sparkles,
  UsersRound,
  Wallet,
} from "@lucide/astro";
import type { I18nDemo } from "../../i18n/i18n.types.ts";
import type { Languages } from "../../i18n/languages.ts";

export const organization = "Studio Alpenglow GmbH";

const VELO = "Velo Rapido AG";
const CHOCOLATERIE = "Chocolaterie Lumière SA";
const NEBBIA = "Studio Nebbia Sagl";

export const selectedClient: Record<Languages, string> = {
  en: VELO,
  de: VELO,
  fr: CHOCOLATERIE,
  it: NEBBIA,
};

export const clients = [
  {
    name: "Alpenblick Design GmbH",
    company: true,
    city: "Zürich",
    email: "hello@alpenblick.example",
    phone: "+41 44 000 00 01",
  },
  {
    name: "Anna Muster",
    company: false,
    city: "Luzern",
    email: "anna.muster@example.com",
    phone: "+41 79 000 00 05",
  },
  {
    name: CHOCOLATERIE,
    company: true,
    city: "Lausanne",
    email: "info@lumiere.example",
    phone: "+41 21 000 00 02",
  },
  {
    name: NEBBIA,
    company: true,
    city: "Lugano",
    email: "ciao@nebbia.example",
    phone: "+41 91 000 00 04",
  },
  {
    name: VELO,
    company: true,
    city: "Bern",
    email: "office@velorapido.example",
    phone: "+41 31 000 00 03",
  },
];

export const invoices = ({ client }: { client: string }) => {
  const [second, third] = [NEBBIA, VELO, CHOCOLATERIE].filter((name) => name !== client);

  return [
    { issued: "01.10.2027", due: "31.10.2027", client, total: 1297.2 },
    { issued: "18.08.2027", due: "17.09.2027", client: second, total: 2486.3 },
    { issued: "02.06.2027", due: "02.07.2027", client: third, total: 10269.5 },
    { issued: "20.04.2027", due: "20.05.2027", client: "Anna Muster", total: 702.65 },
    { issued: "03.03.2027", due: "02.04.2027", client, total: 7783.2 },
    { issued: "15.01.2027", due: "14.02.2027", client: "Alpenblick Design GmbH", total: 5188.8 },
  ];
};

export const paid = [
  { title: "Website redesign", date: "25.03.2027", amount: 7783.2 },
  { title: "Maintenance Q3", date: "27.10.2027", amount: 1297.2 },
];

export const employees = [
  { last: "Doe", first: "John", workload: "100 %", since: "01.01.2024", gross: 8500, toPay: 7529 },
  {
    last: "Keller",
    first: "Lena",
    workload: "80 %",
    since: "01.03.2025",
    gross: 6400,
    toPay: 5653.6,
  },
  {
    last: "Rossi",
    first: "Marco",
    workload: "60 %",
    since: "01.09.2027",
    gross: 4200,
    toPay: 3685.8,
  },
];

export const rail: { id: string; icon: AstroComponentFactory }[][] = [
  [
    { id: "assistant", icon: Sparkles },
    { id: "billing", icon: ReceiptText },
    { id: "banking", icon: Landmark },
    { id: "payroll", icon: Wallet },
    { id: "accounting", icon: Calculator },
  ],
  [
    { id: "team", icon: UsersRound },
    { id: "settings", icon: Settings },
    { id: "migrations", icon: DatabaseArrowUp },
  ],
];

export const views = ({ nav: n, month }: { nav: I18nDemo["nav"]; month: string }) =>
  ({
    chat: { nav: "assistant", crumbs: [n.assistant] },
    clients: { nav: "billing", crumbs: [n.clients] },
    invoices: { nav: "billing", crumbs: [n.invoices] },
    bank: { nav: "banking", crumbs: [n.bankAccounts] },
    journal: { nav: "accounting", crumbs: [n.journal] },
    employees: { nav: "payroll", crumbs: [n.employees] },
    payslips: { nav: "payroll", crumbs: [n.payslips, month] },
  }) as const;

export const journal = ({ labels: t }: { labels: I18nDemo["labels"] }) => {
  const bank = `1020 · ${t.bank}`;
  const receivable = `1100 · ${t.receivable}`;
  const services = `3400 · ${t.services}`;
  const rent = `6000 · ${t.rent}`;

  return [
    {
      number: "13",
      date: "27.10.2027",
      reference: t.invoicePayment,
      tag: true,
      debit: bank,
      credit: receivable,
      text: "Maintenance Q3",
      amount: 1297.2,
    },
    {
      number: "23",
      date: "01.10.2027",
      reference: `${t.rent} 10/2027`,
      tag: false,
      debit: rent,
      credit: bank,
      text: t.rent,
      amount: 1500,
    },
    {
      number: "12",
      date: "01.10.2027",
      reference: t.invoiceOpening,
      tag: true,
      debit: receivable,
      credit: services,
      text: "Maintenance Q3",
      amount: 1297.2,
    },
    {
      number: "11",
      date: "11.09.2027",
      reference: t.invoicePayment,
      tag: true,
      debit: bank,
      credit: receivable,
      text: "Product photography",
      amount: 2486.3,
    },
    {
      number: "22",
      date: "01.09.2027",
      reference: `${t.rent} 09/2027`,
      tag: false,
      debit: rent,
      credit: bank,
      text: t.rent,
      amount: 1500,
    },
    {
      number: "10",
      date: "18.08.2027",
      reference: t.invoiceOpening,
      tag: true,
      debit: receivable,
      credit: services,
      text: "Product photography",
      amount: 2486.3,
    },
  ].map((entry) => ({
    ...entry,
    match: entry.debit === bank || entry.credit === bank,
  }));
};

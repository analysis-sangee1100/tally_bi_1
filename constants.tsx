
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Receipt, 
  Database, 
  Terminal,
  TrendingUp,
  Wallet,
  Users,
  Briefcase,
  Truck,
  PieChart,
  BrainCircuit,
  Map,
  Link2
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { id: 'EXECUTIVE', label: 'Executive Summary', icon: <PieChart size={20} /> },
  { id: 'PREDICTIVE_SALES', label: 'AI Predictions', icon: <BrainCircuit size={20} /> },
  { id: 'SALES_TRACKER', label: 'Geo Sales Tracker', icon: <Map size={20} /> },
  { id: 'DASHBOARD', label: 'Sales & Finance', icon: <LayoutDashboard size={20} /> },
  { id: 'INVENTORY', label: 'Inventory BI', icon: <Package size={20} /> },
  { id: 'SUPPLIERS', label: 'Supplier Perf', icon: <Briefcase size={20} /> },
  { id: 'LOGISTICS', label: 'Logistics', icon: <Truck size={20} /> },
  { id: 'GST', label: 'GST Analytics', icon: <Receipt size={20} /> },
  { id: 'DATA_MODEL', label: 'Data Model', icon: <Database size={20} /> },
  { id: 'DJANGO_BRIDGE', label: 'Django Bridge', icon: <Link2 size={20} /> },
  { id: 'SETUP_GUIDE', label: 'Setup Guide', icon: <Terminal size={20} /> },
];

export const TALLY_XML_ENVELOPES = {
  EXPORT_LEDGERS: `
<ENVELOPE>
    <HEADER>
        <TALLYREQUEST>Export Data</TALLYREQUEST>
    </HEADER>
    <BODY>
        <EXPORTDATA>
            <REQUESTDESC>
                <REPORTNAME>List of Accounts</REPORTNAME>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    <ACCOUNTTYPE>All Ledger Accounts</ACCOUNTTYPE>
                </STATICVARIABLES>
            </REQUESTDESC>
        </EXPORTDATA>
    </BODY>
</ENVELOPE>`,
  EXPORT_VOUCHERS: `
<ENVELOPE>
    <HEADER>
        <TALLYREQUEST>Export Data</TALLYREQUEST>
    </HEADER>
    <BODY>
        <EXPORTDATA>
            <REQUESTDESC>
                <REPORTNAME>Voucher Register</REPORTNAME>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    <VOUCHERTYPENAME>Sales</VOUCHERTYPENAME>
                </STATICVARIABLES>
            </REQUESTDESC>
        </EXPORTDATA>
    </BODY>
</ENVELOPE>`
};

export const DJANGO_SETUP_STEPS = [
  {
    title: "Project Init",
    cmd: "pip install django djangorestframework xmltodict requests",
    desc: "Install core dependencies for the bridge."
  },
  {
    title: "CORS Setup",
    cmd: "pip install django-cors-headers",
    desc: "Crucial for allowing this React dashboard to talk to your Django server."
  }
];

export const TALLY_SQL_QUERIES = {
  SALES: `SELECT $Date, $Amount, $PartyLedgerName, $VoucherNumber FROM Voucher WHERE $VoucherTypeName = 'Sales'`,
  LEDGER: `SELECT $Name, $Parent, $OpeningBalance, $ClosingBalance FROM Ledger`,
  STOCK: `SELECT $Name, $BaseUnits, $OpeningBalance, $ClosingBalance FROM StockItem`,
  RECEIVABLES: `SELECT $Name, $ClosingBalance FROM Ledger WHERE $Parent = 'Sundry Debtors'`,
  AGING: `SELECT $Name, $ClosingBalance, $OpeningBalance FROM Ledger WHERE $Parent = 'Sundry Debtors'`,
  SUPPLIERS: `SELECT $Name, $ClosingBalance FROM Ledger WHERE $Parent = 'Sundry Creditors'`,
};

export const PIPELINE_STEPS = [
  {
    title: "Tally HTTP Server",
    description: "Enable 'Tally is acting as an HTTP Server' in F12: Advanced Configuration. Default Port: 9000."
  },
  {
    title: "Django API Layer",
    description: "Set up a Django View to receive frontend requests and forward XML envelopes to Tally."
  },
  {
    title: "XML Parsing",
    description: "Use 'xmltodict' in Django to convert Tally's complex XML responses into clean JSON for Recharts."
  },
  {
    title: "Frontend Polling",
    description: "Trigger the Django sync endpoint from this dashboard to refresh real-time KPIs."
  }
];

import React from 'react';
import { CourseCategory } from './types';

// SVG Icon Components
const CalculatorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-6m-3 6v-6m7-3a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h14z" />
  </svg>
);

const DollarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4v1m-7 6h7m-7 4h7m-7 4h7M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const MegaphoneIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.364-5.516l.08.08c.293.293.536.65.73 1.054l.513 1.536c.204.612.204 1.272 0 1.884l-.513 1.536c-.194.404-.437.761-.73 1.054l-.08.08c-1.739-3.28-5.264-5.516-9.364-5.516H7a4.001 4.001 0 01-1.564 7.683z" />
  </svg>
);

const GearsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ScaleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.737 9.045a2.5 2.5 0 013.436-3.436l1.04-1.04a2.5 2.5 0 013.536 3.536l-1.04 1.04a2.5 2.5 0 01-3.436 3.436L10.5 12.5m-2.763-3.455l-4.42 4.42a2.5 2.5 0 01-3.536-3.536l4.42-4.42a2.5 2.5 0 013.536 3.536z" />
  </svg>
);

const PeopleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.176-5.97m5.176 5.97v-1a6 6 0 00-9-5.197m9 5.197c-3.333 0-6-1.343-6-3s2.667-3 6-3 6 1.343 6 3-2.667 3-6 3z" />
  </svg>
);

const ChessIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.354l-1.455-1.317C5.402 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.402 6.86-8.545 11.536L12 21.354z" transform="scale(1, -1) translate(0, -24)" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v9m0 0l-3-3m3 3l3-3m-3 6h.01" />
    </svg>
);

const ComputerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const ChatBubbleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const LightbulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const PodiumIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21v-4h10v4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 3v4h4" />
    </svg>
);

const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const BriefcaseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

export const COURSE_CATEGORIES: CourseCategory[] = [
    {
        id: 'business',
        name: 'Business Courses',
        description: 'These give you broad business knowledge and are useful regardless of specific industry.',
        icon: BriefcaseIcon,
        courses: [
            {
                id: 1,
                title: 'Accounting / Financial Accounting',
                description: 'Master the language of business and learn to prepare and analyze financial statements.',
                icon: CalculatorIcon,
                longDescription: "This foundational course demystifies the world of financial accounting. You'll learn the essential principles and practices for recording, analyzing, and communicating financial information. Whether you're an aspiring entrepreneur, a manager seeking to understand business performance, or simply looking to improve your financial literacy, this course will provide you with the critical skills to read and interpret the language of business.",
                learningObjectives: [
                    'Understand the fundamental accounting equation and its components.',
                    'Grasp the principles of the double-entry accounting system, including debits and credits.',
                    'Learn to record common business transactions in a general journal and post to a general ledger.',
                    'Prepare and interpret the three core financial statements: the Income Statement, the Balance Sheet, and the Statement of Cash Flows.',
                    'Distinguish between different types of assets, liabilities, equity, revenues, and expenses.',
                    'Gain a solid foundation for more advanced accounting and finance topics.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Introduction: The Language of Business',
                        description: 'Learn what accounting is, who uses it, and the fundamental equation that governs it all: Assets = Liabilities + Equity.',
                        content: `### What is Accounting?

Accounting is often called the "language of business." It's the system of recording, summarizing, and reporting financial transactions to provide key information to decision-makers. These decision-makers can be internal, like managers, or external, like investors, creditors, and government agencies.

### The Three Core Activities
- **Identifying:** Selecting the economic events (transactions) relevant to the business.
- **Recording:** Keeping a chronological diary of these events in an orderly way.
- **Communicating:** Preparing financial reports and communicating them to users.

### The Fundamental Accounting Equation
The entire system of accounting is built on one simple but powerful equation:

**Assets = Liabilities + Equity**
- **Assets:** Resources a business owns that have future economic value (e.g., cash, inventory, equipment).
- **Liabilities:** Claims against assets; these are existing debts and obligations (e.g., loans, accounts payable).
- **Equity:** The ownership claim on total assets. It's the residual interest in the assets of an entity that remains after deducting its liabilities. Think of it as what the business owes to its owners.

This equation must *always* be in balance after every transaction.`
                    },
                    {
                        id: 2,
                        title: 'Debits and Credits: The Double-Entry System',
                        description: 'Unlock the core mechanism of accounting. Understand how debits and credits work to ensure the accounting equation always stays in balance.',
                        content: `### The Foundation of Modern Accounting

Every business transaction has a dual effect on the accounting equation. For example, if a company buys a truck (an asset) with cash (another asset), one asset goes up, and another goes down. If it buys the truck on credit, an asset goes up, and a liability goes up. The double-entry system is how we record these two sides of every transaction.

### T-Accounts, Debits, and Credits
An account is an individual record of increases and decreases in a specific asset, liability, or equity item. We often visualize this as a "T-account":

**Account Name**
_________________
Debit (Dr) | Credit (Cr)
           |          

- **Debit (Dr):** Simply means the LEFT side of an account.
- **Credit (Cr):** Simply means the RIGHT side of an account.

Whether a debit or a credit is an increase or decrease depends on the type of account.

### The Golden Rules
This is the most important concept to memorize:
- **Assets, Expenses, and Dividends (AED):** Increase with a Debit, Decrease with a Credit.
- **Liabilities, Equity, and Revenue (LER):** Increase with a Credit, Decrease with a Debit.

For every transaction, the total debits must equal the total credits. This is what keeps the accounting equation in balance!`
                    },
                    {
                        id: 3,
                        title: 'Recording Transactions: Journal & Ledger',
                        description: 'Follow the lifecycle of a transaction from its initial occurrence to being recorded in the general journal and posted to the general ledger.',
                        content: `### Step 1: Analyze the Transaction

The first step is always to analyze the transaction to see which accounts are affected. For example, let's say MySkills Academy provides a training service for a client and receives $1,000 in cash.

The two accounts affected are **Cash** (an asset) and **Service Revenue** (revenue, which increases equity).

### Step 2: Create a Journal Entry
The general journal is the "book of original entry." Transactions are recorded here chronologically. The entry for our example would look like this:
- **Debit:** Cash for $1,000 (An asset is increasing).
- **Credit:** Service Revenue for $1,000 (Revenue is increasing).

Notice that Debits = Credits. The entry is in balance.

### Step 3: Post to the General Ledger
The general ledger contains all the individual accounts for a company (all the T-accounts). Posting means transferring the debit and credit information from the journal to the correct T-accounts in the ledger.

The Cash T-account would be debited for $1,000, increasing its balance.

The Service Revenue T-account would be credited for $1,000, increasing its balance.

This process is repeated for every single transaction the company makes.`
                    },
                    {
                        id: 4,
                        title: 'The Income Statement',
                        description: "Learn to prepare and understand the Income Statement, which shows a company's financial performance over a period of time.",
                        content: `### Performance Over Time

The Income Statement, also known as the Profit and Loss (P&L) statement, reports a company's revenues and expenses for a specific period (e.g., a month, a quarter, or a year). Its purpose is to show how profitable the company was during that time.

### Key Components
- **Revenues:** The income generated from the normal business operations. This includes sales of goods or services.
- **Expenses:** The costs incurred to generate those revenues. This includes things like salaries, rent, utilities, and marketing.

### The Formula for Net Income
The structure of the Income Statement is straightforward:

**Revenues - Expenses = Net Income (or Net Loss)**

If revenues are greater than expenses, the company has a net income (profit). If expenses are greater than revenues, it has a net loss.

Net income is a critical number for investors and managers as it indicates the company's ability to generate profit.`
                    },
                    {
                        id: 5,
                        title: 'The Balance Sheet',
                        description: "Construct a Balance Sheet, the financial statement that provides a snapshot of a company's financial position at a single point in time.",
                        content: `### A Snapshot in Time

Unlike the Income Statement, which covers a period of time, the Balance Sheet shows a company's financial position on a *specific day* (e.g., as of December 31, 2023). It's a detailed presentation of the accounting equation.

### Structure of the Balance Sheet
The Balance Sheet has two main sections that must balance out:
1.  Assets
2.  Liabilities and Equity

The statement is structured to prove that **Assets = Liabilities + Equity**.

### Classifications
To provide more useful information, we classify accounts on the balance sheet:
- **Current Assets:** Assets expected to be converted to cash or used up within one year (e.g., Cash, Accounts Receivable, Inventory).
- **Non-Current Assets:** Long-term assets not expected to be converted to cash within one year (e.g., Equipment, Buildings, Land).
- **Current Liabilities:** Obligations due within one year (e.g., Accounts Payable, Short-term Loans).
- **Non-Current Liabilities:** Obligations due after one year (e.g., Long-term Debt, Bonds Payable).

This "classified" balance sheet helps users analyze the company's liquidity (ability to pay short-term debts) and solvency (ability to survive over the long term).`
                    }
                ]
            },
            {
                id: 2,
                title: 'Business Finance',
                description: 'Understand financial decision-making, investment analysis, and corporate finance principles.',
                icon: DollarIcon,
                longDescription: 'This course provides a foundational understanding of corporate finance, focusing on the core principles that drive value creation. You will learn how managers make investment and financing decisions, how to value assets, and how to manage risk to achieve the financial goals of a firm.',
                learningObjectives: [
                    'Understand the primary goal of financial management and the key decisions financial managers make.',
                    'Analyze a company\'s financial health and performance using financial statements and ratio analysis.',
                    'Master the concept of the time value of money to evaluate cash flows occurring at different points in time.',
                    'Grasp the relationship between risk and return and how it applies to financial assets.',
                    'Apply capital budgeting techniques, such as Net Present Value (NPV) and Internal Rate of Return (IRR), to make sound investment decisions.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Introduction to Business Finance',
                        description: 'Explore the goals of a firm, the role of the financial manager, and the three key decisions in finance.',
                        content: `### What is Business Finance?

Business Finance (or Corporate Finance) is the area of finance that deals with the sources of funding and the capital structure of corporations, the actions that managers take to increase the value of the firm to the shareholders, and the tools and analysis used to allocate financial resources.

### The Primary Goal: Maximize Shareholder Wealth
While a company has many goals (e.g., satisfying customers, creating great products), the primary financial goal is to maximize the wealth of its owners, the shareholders. In a public company, this translates to maximizing the company's stock price over the long term. This goal provides a clear, objective benchmark for making financial decisions.

### The Three Key Decisions of the Financial Manager
1.  **Investment (Capital Budgeting):** What long-term investments should the firm undertake? This involves deciding which projects (like building a new factory or launching a new product line) will create the most value.
2.  **Financing (Capital Structure):** How should the firm raise the money to fund these investments? This involves choosing the right mix of debt (loans) and equity (ownership) to finance operations.
3.  **Working Capital Management:** How should the firm manage its day-to-day financial activities? This includes managing cash, inventory, and accounts receivable to ensure the firm has enough liquidity to operate smoothly.`
                    },
                    {
                        id: 2,
                        title: 'Financial Statement Analysis',
                        description: 'Learn to dissect financial statements to evaluate a company\'s performance and financial health using ratio analysis.',
                        content: `### Using the Past to Predict the Future

Financial statements report on a company's past performance, but we can analyze them to gain insights into its current health and future prospects. Ratio analysis is a key tool for this. It involves standardizing numbers from the financial statements to make them comparable across different companies and over time.

### Key Categories of Financial Ratios
- **Liquidity Ratios:** Measure a company's ability to meet its short-term obligations.
  - *Example: Current Ratio = Current Assets / Current Liabilities*
- **Profitability Ratios:** Measure how effectively the company is generating profit from its sales and assets.
  - *Example: Net Profit Margin = Net Income / Sales*
- **Debt Management Ratios:** Measure the extent to which a company uses debt financing and its ability to service its debt obligations.
  - *Example: Debt-to-Equity Ratio = Total Debt / Total Equity*
- **Asset Management Ratios:** Measure how efficiently a company is using its assets to generate sales.
  - *Example: Inventory Turnover = Cost of Goods Sold / Inventory*
- **Market Value Ratios:** Relate the company's stock price to its earnings and book value.
  - *Example: Price/Earnings (P/E) Ratio = Market Price per Share / Earnings per Share*

By calculating and comparing these ratios to industry averages and historical trends, we can identify a company's strengths and weaknesses.`
                    },
                    {
                        id: 3,
                        title: 'The Time Value of Money (TVM)',
                        description: 'Master the fundamental principle that a dollar today is worth more than a dollar tomorrow, and learn to calculate present and future values.',
                        content: `### The Cornerstone of Finance

The concept of the Time Value of Money (TVM) is arguably the single most important idea in finance. It recognizes that money available at the present time is worth more than the identical sum in the future due to its potential earning capacity. This core principle allows us to compare cash flows that occur at different points in time.

### Future Value (FV): Compounding
Future Value is the value of a current asset at a specified date in the future based on an assumed rate of growth. This is the process of compounding.
- **Formula:** FV = PV * (1 + r)^n
- **PV:** Present Value (the initial amount)
- **r:** Interest rate per period
- **n:** Number of periods

For example, $100 invested today at 5% per year for 1 year will be worth FV = $100 * (1 + 0.05)^1 = $105.

### Present Value (PV): Discounting
Present Value is the current value of a future sum of money, given a specified rate of return. This is the process of discounting.
- **Formula:** PV = FV / (1 + r)^n

For example, if you are promised $105 in one year and the discount rate is 5%, its present value is PV = $105 / (1 + 0.05)^1 = $100. This is a critical concept for valuing investments.`
                    },
                    {
                        id: 4,
                        title: 'Risk and Return',
                        description: 'Understand the fundamental trade-off between risk and return and how diversification can help manage risk.',
                        content: `### The Fundamental Trade-off

In finance, there is a direct relationship between risk and expected return. To earn a higher potential return, an investor must be willing to accept a higher potential risk.

- **Return:** The gain or loss on an investment over a certain period. It is typically expressed as a percentage of the initial investment.
- **Risk:** The uncertainty associated with the return on an investment. It's the chance that the actual return will differ from the expected return. We often measure this with a statistical concept called standard deviation.

### Diversification: The Only Free Lunch in Finance
Diversification is the strategy of investing in a variety of assets to reduce the overall risk of a portfolio.
- **Systematic Risk (Market Risk):** This is risk that affects the entire market, such as changes in interest rates or economic recessions. It cannot be eliminated through diversification.
- **Unsystematic Risk (Specific Risk):** This is risk that affects a specific company or industry, such as a strike or a failed product launch. This type of risk *can* be significantly reduced by holding a well-diversified portfolio.

By combining assets that do not move perfectly together, the volatility (risk) of the overall portfolio can be lower than the risk of its individual components.`
                    },
                    {
                        id: 5,
                        title: 'Capital Budgeting Techniques',
                        description: 'Learn to evaluate long-term investment projects using methods like Net Present Value (NPV), Internal Rate of Return (IRR), and Payback Period.',
                        content: `### Making Profitable Investment Decisions

Capital budgeting is the process a business uses to determine whether long-term investment projects such as new machinery, replacement machinery, new plants, new products, and research development projects are worth pursuing.

### Key Evaluation Methods
- **Net Present Value (NPV):** NPV is the difference between the present value of future cash inflows and the present value of cash outflows over a period of time.
  - **Decision Rule:** If NPV is positive, accept the project. If NPV is negative, reject it.
  - **Why it's the best:** NPV directly measures how much value a project is expected to add to the firm.

- **Internal Rate of Return (IRR):** IRR is the discount rate that makes the NPV of all cash flows from a particular project equal to zero.
  - **Decision Rule:** If IRR is greater than the company's required rate of return (cost of capital), accept the project.
  - **Potential Problems:** IRR can sometimes give misleading results for non-conventional projects or when comparing mutually exclusive projects.

- **Payback Period:** This is the length of time it takes for an investment to generate cash flows sufficient to recover its initial cost.
  - **Decision Rule:** Accept the project if its payback period is less than some pre-specified maximum number of years.
  - **Major Flaws:** It ignores the time value of money and any cash flows that occur after the payback period. It is a measure of liquidity, not profitability.

While all methods can provide some information, the NPV method is considered the gold standard in finance for making capital budgeting decisions.`
                    }
                ]
            },
            {
                id: 3,
                title: 'Marketing Principles',
                description: 'Explore the fundamentals of marketing, from market research to brand management and digital strategies.',
                icon: MegaphoneIcon,
                longDescription: 'This course introduces the core concepts of marketing with a special focus on the unique, dynamic, and challenging environment of Papua New Guinea. From the bustling streets of Port Moresby to remote highland villages, you will learn how to understand customer needs, build strong brands, and deliver value in a culturally diverse and logistically complex market.',
                learningObjectives: [
                    'Understand the Marketing Mix (the 4 Ps) and how to adapt it for the PNG context.',
                    'Learn to conduct basic market research to understand diverse consumer behaviors across different provinces.',
                    'Develop strategies for branding and product packaging that resonate with local cultures and values.',
                    'Analyze the unique distribution challenges in PNG and explore effective channel strategies.',
                    'Evaluate both traditional and digital promotional tools suitable for reaching urban and rural audiences.',
                    'Grasp the importance of building relationships and trust in a Melanesian business context.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Marketing Foundations in a PNG Context',
                        description: 'Learn the core principles of marketing and the 4 Ps, and how they apply to PNG\'s unique economic and cultural landscape.',
                        content: `### What is Marketing?

Marketing is much more than just advertising. It's the entire process of understanding what customers need and want, and then creating and delivering a product or service to satisfy them. In Papua New Guinea, this means understanding the needs of a customer at the Gordons Market in Port Moresby just as much as a customer in a small village in the Sepik.

### The Marketing Mix: The 4 Ps
This is the classic framework for making marketing decisions:
- **Product:** What are you selling? It could be a physical good (like Ox & Palm) or a service (like a Digicel mobile plan). The product must meet a real need.
- **Price:** How much does it cost? The price must be affordable for your target customer, cover your costs, and be competitive.
- **Place (Distribution):** Where and how will customers buy your product? This is a major challenge in PNG, involving complex logistics to reach cities, towns, and remote areas.
- **Promotion:** How will you tell people about your product? This includes advertising, social media, and sales promotions.

**In PNG, a fifth 'P' is often crucial: _People_.** Building strong relationships with customers, suppliers, and community leaders is fundamental to long-term business success.`
                    },
                    {
                        id: 2,
                        title: 'Understanding the PNG Customer',
                        description: 'Explore how to segment the market and understand consumer behavior in a nation of incredible diversity.',
                        content: `### One Size Does Not Fit All

Papua New Guinea is not one single market; it is a collection of many diverse markets. A marketing strategy that works in Lae might fail completely in Goroka. **Market segmentation** is the process of dividing this large, diverse market into smaller groups of consumers with similar needs or characteristics.

### Key Segmentation Factors in PNG
- **Geographic:** Urban (Port Moresby, Lae), Regional Towns (Madang, Wewak), Rural & Remote Villages. Access to services, media, and cash income varies dramatically.
- **Demographic:** Age, income level, education. For example, marketing to university students is different from marketing to village elders.
- **Psychographic:** Lifestyle, values, and social class. The rise of a new urban middle class creates new opportunities for different kinds of products and services.

### Cultural Influences on Buying Decisions
- **Community and Family:** Decisions are often made collectively, not individually. The opinion of family members and community leaders is highly influential.
- **Trust and Relationships:** People are more likely to buy from someone they know and trust. This is why word-of-mouth is so powerful.
- **Aspirational Buying:** Many consumers, especially in urban areas, are highly aspirational and are drawn to brands that signify success and modernity.
- **Brand Loyalty:** Once trust is established, PNG consumers can be very loyal to brands they know, like SP Lager or Trukai Rice.`
                    },
                    {
                        id: 3,
                        title: 'Product and Pricing Strategies',
                        description: 'Learn to develop and price products that meet the needs and purchasing power of the local market.',
                        content: `### Designing Products for PNG

The most successful products in PNG are those that are designed with the local context in mind.
- **Affordability & Accessibility:** The "sachet economy" is a prime example. Selling products in small, single-use packets (like for coffee, sugar, or washing powder) makes them affordable for people with low or infrequent cash incomes.
- **Durability:** Given the tough conditions, products need to be robust and reliable.
- **Branding and Packaging:** Packaging must be visually appealing and clearly communicate what the product is, often using images for those with lower literacy. Colours and symbols must be culturally appropriate. _For example, the colours of a provincial flag could be used to build a local connection._

### Setting the Right Price
Pricing in PNG is complex and must account for several factors:
- **Cost-Plus Pricing:** Calculating your costs (production, transport, etc.) and adding a markup for profit. This is the most basic method.
- **Value-Based Pricing:** Setting a price based on what the customer believes the product is worth.
- **The High Cost of Logistics:** The price of a product in a remote village will be much higher than in Port Moresby because of the enormous cost of transportation. This must be factored in.
- **Competition:** You must be aware of the prices of your competitors, including those in the informal market.`
                    },
                    {
                        id: 4,
                        title: 'Place: Navigating the Distribution Maze',
                        description: 'Tackle one of the biggest marketing challenges in PNG: getting your product to the customer.',
                        content: `### The Last Mile Challenge

"Place," or distribution, is arguably the most difficult part of the marketing mix in PNG. How do you get your product from the factory or wharf to a trade store in a village that is only accessible by a long dinghy ride or a mission flight?

### Common Distribution Channels in PNG
- **Wholesalers/Retailers:** Large companies like CPL Group (Stop & Shop), Brian Bell, and City Pharmacy act as major distributors and retailers in urban centers.
- **Local Distributors:** Working with smaller, local PNG businesses who have the networks and knowledge to move products into specific regions.
- **Trade Stores:** The thousands of small, often family-run "trade stores" are the lifeblood of retail in rural areas. Reaching them is key to achieving mass-market penetration.
- **Direct Sales:** Some companies use their own teams of sales agents who travel to different communities.

### Overcoming Logistical Hurdles
- **Transportation:** This can involve ships, trucks, planes (like MAF), and even dinghies or people carrying goods on foot. The cost and reliability of transport are constant challenges.
- **Warehousing:** Secure and reliable storage is needed at various points in the supply chain.
- **Communication:** Keeping in touch with a distributed network of sellers can be difficult where mobile network coverage is poor.`
                    },
                    {
                        id: 5,
                        title: 'Promotion: Getting Your Message Heard',
                        description: 'Explore a mix of traditional and digital promotional tools to effectively reach your target audience.',
                        content: `### A Mix of Old and New

Promoting your product in PNG requires a creative mix of communication channels to reach a diverse audience.

### Traditional Media (Still Very Powerful)
- **Radio:** With its wide reach into rural areas, radio (especially stations like NBC, Nau FM, and Yumi FM) remains one of the most effective mass-media channels. Jingles and ads in Tok Pisin are very common.
- **Newspapers:** The Post-Courier and The National are important for reaching business and government audiences in urban centers.
- **Outdoor Advertising:** Billboards and signs are common in towns and along major roads.

### Community-Level Promotion
- **Word-of-Mouth:** This is the most trusted form of promotion. A recommendation from a friend or family member is more powerful than any advertisement.
- **Promotional Teams & Events:** Companies often send teams to local markets or host community events (like sports days) to promote their products directly to consumers. This builds relationships and trust.

### The Digital Revolution
- **Facebook:** For the millions of Papua New Guineans with a smartphone, Facebook is the internet. It is an incredibly powerful and targeted tool for advertising, especially for urban and younger audiences.
- **Mobile Marketing:** SMS marketing campaigns through providers like Digicel can reach a huge number of people directly on their phones.

**The most effective promotional strategy combines these elements, ensuring the message is consistent, culturally appropriate, and delivered through a channel that your target customer actually uses.**`
                    }
                ]
            },
            {
                id: 4,
                title: 'Operations Management',
                description: 'Learn how to manage and optimize business processes for efficiency and quality.',
                icon: GearsIcon,
                longDescription: 'This course provides practical strategies for managing business operations in one of the most challenging and rewarding environments in the world: Papua New Guinea. From managing complex supply chains across rugged terrain to ensuring quality control with a diverse workforce, you will learn the core principles of operations management and how to adapt them to the unique logistical, cultural, and economic realities of PNG.',
                learningObjectives: [
                    'Analyze the key operational challenges in PNG, including infrastructure, logistics, and supply chain security.',
                    'Develop process maps and quality control measures suitable for PNG-based businesses.',
                    'Create effective strategies for managing inventory and logistics in a high-cost, high-risk environment.',
                    'Understand the principles of procurement and supplier management within the local context.',
                    'Apply project management fundamentals to deliver projects on time and on budget in PNG.',
                    'Integrate principles of workplace safety and sustainability into operational planning.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'The PNG Operational Landscape',
                        description: 'Understand what operations management means in the unique context of Papua New Guinea\'s geography, culture, and economy.',
                        content: `### What is Operations Management?

Operations Management (OM) is the engine room of a business. It's the administration of business practices to create the highest level of efficiency possible within an organization. It is concerned with converting materials and labor into goods and services as efficiently as possible to maximize the profit of an organization.

### The Unique PNG Challenge: "The Tyranny of Distance"
In PNG, OM is a constant battle against immense challenges that don't exist in many other countries:
- **Infrastructure Gaps:** Limited and often poorly maintained roads, unreliable power grids, and inconsistent telecommunications. A simple truck journey that might take hours elsewhere could take days in PNG.
- **Logistical Complexity:** A supply chain might involve international shipping to Port Moresby, coastal shipping to another province, trucking up a mountain, and finally a dinghy or a person on foot to reach the final destination.
- **Security Concerns:** The risk of theft or damage to goods in transit is a significant operational cost that must be managed.
- **Diverse Workforce:** Managing teams from different cultural backgrounds with varying skill levels requires a flexible and patient approach.

An effective Operations Manager in PNG is a master problem-solver, a skilled logistician, and a cultural navigator.`
                    },
                    {
                        id: 2,
                        title: 'Process & Quality Management',
                        description: 'Learn to map your business processes and implement simple, effective quality control measures that work in a PNG setting.',
                        content: `### Seeing Your Business Clearly: Process Mapping

A business process is a series of steps taken to achieve a particular end. Process mapping is simply drawing a picture of these steps. This is a powerful tool to identify bottlenecks, inefficiencies, and areas for improvement.

_Example: Mapping the process for a small coffee cooperative from cherry collection to bagging the green beans._
1.  Farmer brings coffee cherries to the collection point.
2.  Cherries are weighed and recorded.
3.  Cherries are put into the pulping machine.
4.  Beans are fermented.
5.  Beans are washed.
6.  Beans are laid out on drying beds.
7.  ...and so on.

By mapping this, you might identify a bottleneck at the single pulping machine and decide to invest in a second one.

### Quality Control: Keeping Standards High
Quality control doesn't need to be complicated. It's about setting a standard and checking that you are meeting it.
- **Visual Standards:** Use pictures and diagrams to show what is "good quality" and what is "bad quality." This overcomes language and literacy barriers. For example, a poster showing the ideal colour of a dried coffee bean.
- **Simple Checklists:** Create checklists for key processes to ensure no steps are missed.
- **Empower the Team:** Train your team to be your quality controllers. Reward them for identifying problems early. **"Quality is everyone's responsibility."**`
                    },
                    {
                        id: 3,
                        title: 'Supply Chain & Logistics Survival',
                        description: 'Master the art of moving goods around PNG, from the main ports to the most remote villages.',
                        content: `### The Lifeblood of Your Business

Your supply chain is the network between your company and your suppliers to produce and distribute a specific product. In PNG, managing this chain is a core competency for survival.

### Key Components of the PNG Supply Chain
- **Inbound Logistics (Getting things IN):** This involves managing international shipping, customs clearance at ports like Lae and Port Moresby, and moving goods from the port to your main warehouse.
- **Outbound Logistics (Getting things OUT):** This is the "last mile" challenge. Moving your product from your warehouse to the final customer.

### Strategies for Success
- **Build Strong Relationships:** Your relationships with shipping companies, trucking firms, and local transport providers are critical. Trust and reliability are everything.
- **Multi-modal Transport:** You will almost always need to use a combination of transport modes: ships, planes, trucks, and even dinghies. Plan for this complexity.
- **Buffer Stock:** Because of the unreliability of transport, you must hold more inventory (buffer stock) than you would in other countries to avoid running out of products.
- **Risk Management:** Have a "Plan B" for everything. What happens if the Highlands Highway is closed by a landslide? What if a ship is delayed? A good operations manager is always thinking about what could go wrong.`
                    },
                    {
                        id: 4,
                        title: 'Inventory and Procurement',
                        description: 'Learn to manage your stock effectively and source your supplies smartly in a high-cost, high-risk environment.',
                        content: `### Managing Your Biggest Asset

For many businesses, inventory (stock) is their largest and most valuable asset. Managing it well is critical for cash flow and profitability.

### The Inventory Balancing Act
- **Holding too much stock:** Ties up your cash, increases storage and security costs, and risks goods expiring or being damaged.
- **Holding too little stock:** Risks "stock-outs," where you run out of product to sell. This leads to lost sales and unhappy customers.

In PNG, most businesses lean towards holding *more* stock to protect against supply chain disruptions. The key is to know your "re-order point" – the stock level at which you must place a new order, factoring in PNG's long and unpredictable lead times.

### Smart Procurement (Buying)
- **Local vs. International Suppliers:** Sourcing locally can support the PNG economy and sometimes be faster, but may come with quality and consistency challenges. Importing may offer higher quality but involves complex logistics and foreign exchange risk. A good strategy often involves a mix of both.
- **Supplier Due Diligence:** Do your research on potential suppliers. Do they have a good reputation? Are they reliable? This helps avoid "ghost suppliers" and other forms of fraud.
- **Tender Processes:** For large purchases, use a transparent tender process to ensure you get the best value for money and to protect against corruption.`
                    },
                    {
                        id: 5,
                        title: 'Project Management on the Ground',
                        description: 'Learn the fundamentals of managing projects in PNG, with a focus on community engagement and risk management.',
                        content: `### Delivering Results

A project is a temporary effort to create a unique product, service, or result. Whether you are building a new trade store, launching a new product, or implementing a new IT system, using project management principles will increase your chances of success.

### The Project Lifecycle
1.  **Initiation:** Define the project's goals. What are we trying to achieve?
2.  **Planning:** Work out the details. What are the tasks? Who will do them? What is the budget? What is the timeline?
3.  **Execution:** Do the work. This is where the project plan is put into action.
4.  **Monitoring & Control:** Track progress against the plan. Are we on time and on budget? If not, what adjustments do we need to make?
5.  **Closure:** The project is finished. Hand over the deliverables and conduct a "lessons learned" session.

### Critical Success Factors in PNG
- **Social License to Operate:** This is the most important factor for any major project. You must have the support and consent of the local community and landowners. This requires genuine consultation and engagement from the very beginning. **Do not skip this step.**
- **Realistic Planning:** Be honest about the challenges. Timelines and budgets need to have a significant "contingency" built in to account for unexpected delays.
- **On-the-Ground Supervision:** You cannot manage a remote project from an office in Port Moresby. Regular site visits and strong local supervisors are essential.`
                    }
                ]
            },
            {
                id: 5,
                title: 'Business Law & Ethics',
                description: 'Navigate the legal landscape of business and build a strong ethical framework for decision-making.',
                icon: ScaleIcon,
                longDescription: 'This essential course provides a practical guide to navigating the complex legal and ethical landscape of doing business in Papua New Guinea. You will explore the foundations of PNG\'s dual legal system, understand key commercial laws, and develop a robust ethical framework for making decisions that build trust and ensure long-term sustainability. We will tackle real-world issues, from company registration with the IPA to managing employment contracts and confronting corruption.',
                learningObjectives: [
                    'Understand the basics of PNG\'s legal system, including the roles of customary law and common law.',
                    'Identify the correct legal structure for a business and understand the registration process.',
                    'Grasp the essential elements of a legally binding contract in PNG.',
                    'Learn key obligations under PNG\'s Employment Act, including minimum wage and OHS requirements.',
                    'Develop strategies for making ethical decisions regarding the Wantok system, gift-giving, and conflicts of interest.',
                    'Recognize and apply principles of fair competition and consumer protection.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Foundations: Navigating Law and Custom',
                        description: 'Understand PNG\'s unique dual legal system, key business legislation, and the foundational role of ethics.',
                        content: `### The Two Rivers of Law in PNG
Papua New Guinea has a unique **dual legal system**, which means two systems of law operate side-by-side. The first is the **common law** system, inherited from England and Australia, which includes all the written Acts of Parliament and court precedents. The second, and equally important, is **customary law** (_kastom_), the traditional rules and norms of our hundreds of different indigenous communities. The _Underlying Law Act 2000_ directs courts to develop a 'home-grown' law based on custom, making it a vital part of our legal landscape.

### Key Institutions and Laws
- **The Constitution of PNG:** This is the supreme law of the land. All other laws must be consistent with it.
- **Investment Promotion Authority (IPA):** The primary government body for registering businesses (companies, business names) and certifying foreign enterprises.
- **Companies Act 1997:** The main legislation governing the incorporation, operation, and administration of companies in PNG.
- **Independent Consumer and Competition Commission (ICCC):** The regulator responsible for ensuring fair competition and protecting consumer rights.

### Why Ethics Matter More Than Ever
In a developing nation like PNG, a strong ethical foundation is crucial for attracting foreign investment, building local businesses, and fostering sustainable growth. Ethics is about the trust that holds our economy together. When that trust is broken by corruption or unfair dealing, it harms everyone.`
                    },
                    {
                        id: 2,
                        title: 'Setting Up for Success: Structures and Contracts',
                        description: 'Learn how to legally structure your business in PNG and create enforceable contracts.',
                        content: `### Choosing Your Business Structure
The way you structure your business has significant legal and financial implications. The main options in PNG are:
- **Sole Trader:** The simplest form. You are the business. It's easy to set up, but you are **personally liable** for all business debts.
- **Partnership:** Two or more people carrying on a business together. A written **Partnership Agreement** is highly recommended to avoid future disputes.
- **Company:** A separate legal entity from its owners (the shareholders). This is the most common structure for formal businesses as it provides **limited liability**, meaning personal assets are protected from business debts. Companies must be registered with the IPA.

### The Art of the Contract in PNG
A contract is a legally binding agreement. In PNG, contracts can be verbal, written, or a mix of both. However, **written contracts are always safer** as they provide clear evidence of what was agreed. For a contract to be valid, it must have:
- **Offer and Acceptance:** One party makes a clear offer, and the other party accepts it.
- **Intention:** Both parties must intend for the agreement to be legally binding.
- **Consideration:** Each party must give something of value (e.g., money for goods, a service for payment).

### Cultural Considerations
While formal contracts are key, remember that in PNG, business is built on **relationships**. A handshake and your word still carry significant weight. The best approach is to combine a clear, simple written agreement with a strong, trust-based relationship.`
                    },
                    {
                        id: 3,
                        title: 'Managing Your People: Employment Law Essentials',
                        description: 'Understand your rights and obligations as an employer under PNG\'s Employment Act.',
                        content: `### The Employment Act 1978
This is the primary law governing employment relationships in PNG. It is vital for any business with employees to understand its key provisions:
- **Contracts of Service:** A written contract is required for any employee who will be working for more than one month. It must state the key terms like job title, wages, and hours of work.
- **Minimum Wages:** The Minimum Wages Board sets minimum rates of pay for different categories of workers in urban and rural areas. It is illegal to pay below these minimums.
- **Hours of Work & Overtime:** The Act defines the standard working week (typically 44 hours) and specifies the rates for overtime pay.
- **Leave Entitlements:** It outlines requirements for annual leave, sick leave, and compassionate leave.
- **Termination:** The Act sets out the legal procedures and notice periods for lawfully terminating an employee.

### Occupational Health and Safety (OHS)
Employers have a legal **duty of care** to provide a safe and healthy workplace. This is a serious responsibility. It includes providing safe equipment, proper training, personal protective equipment (PPE), and clear safety procedures to prevent accidents and injuries.

### Hiring and the Wantok System
While there are strong social obligations in PNG, the law requires employers to hire based on **merit**. Anti-discrimination laws protect against unfair treatment. The most ethical and legally sound approach is to use a fair, transparent hiring process with a selection panel to ensure the best candidate is chosen for the job.`
                    },
                    {
                        id: 4,
                        title: 'Marketplace Integrity: Competition & Consumer Law',
                        description: 'Learn the rules of fair play in the marketplace to protect your business and your customers.',
                        content: `### The Role of the ICCC
The **Independent Consumer and Competition Commission (ICCC)** acts as the referee for the PNG marketplace. Their job is to ensure a level playing field for businesses and to protect consumers from unfair or deceptive practices.

### Competing Fairly
Certain types of anti-competitive behaviour are illegal under the _ICCC Act_. These include:
- **Price Fixing:** Colluding with your competitors to artificially set prices high.
- **Bid Rigging:** Agreeing with competitors on who will win a tender, which undermines the competitive process.
- **Misuse of Market Power:** A large, dominant company using its power to unfairly eliminate smaller competitors.
- **Resale Price Maintenance:** Forcing a retailer to sell your product at a set price, preventing them from offering discounts.

### Protecting Your Customers
The law requires businesses to be honest and fair in their dealings with consumers. Key principles include:
- **No Misleading or Deceptive Conduct:** Your advertising and product claims must be truthful. You cannot promise things your product cannot do.
- **Product Safety:** Goods sold must be safe for their intended use and meet any relevant safety standards.
- **Warranties and Guarantees:** You must honor any promises or warranties made about your product's quality or performance.`
                    },
                    {
                        id: 5,
                        title: 'The Moral Compass: Navigating Ethical Minefields',
                        description: 'Apply your knowledge to tackle common ethical challenges in PNG, from "lunch money" to conflicts of interest.',
                        content: `### The "Grease Payment" Dilemma
You might be asked for 'lunch money' or a small payment to speed up a routine government process. This is a form of bribery and is illegal under the _Criminal Code Act_. While the pressure can be immense, the only correct ethical and legal path is to politely refuse and insist on following the official, transparent process.

### Gift-Giving vs. Bribery
Gift-giving is an important part of Melanesian culture, used to build relationships. However, in a business context, it can be perceived as a bribe. **A good rule of thumb:** Is the gift small, given openly (not in secret), and not intended to influence a specific decision? If so, it may be an acceptable cultural gesture. If it is large, secret, or timed to influence a contract award, it is almost certainly a bribe. Many companies have a clear **Gifts and Hospitality Policy** to guide employees.

### Managing Conflicts of Interest
A conflict of interest occurs when your personal interests could potentially interfere with your professional duties. _For example, if you are on a procurement committee and your brother's company submits a bid._ The key to managing this is **Disclosure and Recusal**.
- **Disclose:** You must immediately and openly disclose the potential conflict to your supervisor and the committee.
- **Recuse:** You must then remove yourself from the decision-making process to ensure fairness.

Building a reputation for **integrity** is the most valuable asset you can have in your professional career in PNG.`
                    }
                ]
            },
            {
                id: 6,
                title: 'Organizational Behaviour / HR',
                description: 'Dive into the dynamics of people at work and learn key human resources management practices.',
                icon: PeopleIcon,
                longDescription: 'This course provides a deep dive into managing your organization\'s most valuable asset—its people—within the unique cultural context of Papua New Guinea. Learn how to apply the principles of organizational behaviour and human resources to build a motivated, productive, and harmonious workforce that respects cultural diversity and drives business success.',
                learningObjectives: [
                    'Understand how Melanesian cultural values influence workplace behaviour, communication, and motivation.',
                    'Develop culturally appropriate strategies for motivating and engaging employees beyond financial incentives.',
                    'Implement fair and transparent recruitment and selection processes that navigate the complexities of the Wantok system.',
                    'Master techniques for performance management and feedback that are respectful and effective in a high-context culture.',
                    'Foster a positive and safe workplace culture that enhances team unity and reduces conflict.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'The PNG Workplace: People and Culture',
                        description: 'Explore how cultural dimensions like collectivism, hierarchy, and communication styles shape the PNG workplace.',
                        content: `### Understanding the Human Landscape

Organizational Behaviour (OB) is the study of how people act within groups, while Human Resources (HR) is the functional application of these insights. In Papua New Guinea, you cannot understand one without a deep appreciation for culture.

### Key Cultural Dimensions in the PNG Workplace
- **Collectivism vs. Individualism:** PNG is a highly **collectivist** society. An individual's identity is deeply tied to their group (family, clan, province). This means that team harmony and group goals can be more motivating than individual ambition.
- **Power Distance:** There is generally a high respect for hierarchy and authority, particularly for elders and those in leadership positions. This means communication is often formal and indirect when speaking to a superior.
- **High-Context Communication:** People often rely on non-verbal cues, shared context, and relationships to convey meaning. What is *not* said can be as important as what is said. A manager must learn to "read between the lines."

### The "Work Family"
Effective workplaces in PNG often feel like a strong community or a "work family." This means building genuine, trust-based relationships is not just a "soft skill" but a core management competency. Showing care for your employees' well-being fosters loyalty and commitment.`
                    },
                    {
                        id: 2,
                        title: 'Motivation in a Melanesian Context',
                        description: 'Discover what truly drives and motivates employees in PNG, moving beyond standard Western theories.',
                        content: `### What Makes People Want to Work Well?

While a fair wage is a basic requirement, it is often not the primary long-term motivator for many Papua New Guineans. Understanding deeper drivers is key to building a committed team.

### Motivators Beyond the Paycheck
- **Recognition and Respect:** Publicly acknowledging a job well done gives an employee status and shows they are valued. Being treated with respect by supervisors is paramount.
- **Responsibility and Trust:** Giving an employee ownership of a task or project is a powerful sign of trust that can be highly motivating.
- **Opportunity for Learning and Growth:** Investing in training and development shows the company is committed to the employee's future, not just their current job.
- **Contributing to the Community:** Many employees are motivated by the knowledge that their work helps their family and community. Link their role to the bigger picture.
- **Strong Team Relationships:** A positive and supportive team environment where people feel a sense of belonging is a major reason people stay with a job.

An effective manager in PNG creates an environment where these intrinsic motivators can flourish.`
                    },
                    {
                        id: 3,
                        title: 'Fair Recruitment and Development',
                        description: 'Learn to balance meritocracy with social obligations and develop your team for success.',
                        content: `### Hiring the Best, Building the Rest

Recruitment and training are foundational HR functions that must be adapted for the PNG context.

### A Merit-Based Approach to Hiring
The pressure to hire based on wantok connections is immense. The most effective way to ensure fairness and get the best person for the job is through a **transparent and structured process**.
- **Use a selection panel:** A panel of 2-3 interviewers makes the decision-making more objective.
- **Clear job descriptions:** Define the required skills and experience for the role.
- **Standardized interview questions:** Ask all candidates the same core questions.
- **Skills tests:** Where appropriate, use a simple practical test to assess ability.

This process allows you to respectfully explain your decision-making, demonstrating that it was fair and based on merit.

### Training for a Diverse Workforce
- **Use Visual Aids:** Incorporate pictures, diagrams, and demonstrations, which can be more effective than text-heavy manuals.
- **Hands-On, Practical Learning:** "Learning by doing" is often the most effective method.
- **The "Buddy System":** Pairing a new employee with an experienced mentor helps them learn the job and the workplace culture.`
                    },
                    {
                        id: 4,
                        title: 'Performance, Discipline, and Grievances',
                        description: 'Master the art of managing performance and handling workplace issues in a culturally sensitive manner.',
                        content: `### Managing Performance with Dignity

Performance management must be handled carefully to avoid causing a "loss of face," which can be deeply demotivating.

### The Golden Rule: Praise in Public, Correct in Private
- **Public Recognition:** Acknowledge good work during team meetings. This reinforces positive behaviour and motivates others.
- **Private Coaching:** Address areas for improvement in a one-on-one, confidential setting.

### A Coaching Approach to Feedback
Instead of direct criticism, use questions to guide the employee to a solution:
- *"I noticed the report was late. What challenges did you run into?"*
- *"How can I support you to make sure the next deadline is met?"*
This is a more collaborative and respectful way to manage performance.

### Handling Grievances and Discipline
- **Follow a Clear Process:** Your company should have a written disciplinary policy that is applied consistently to everyone.
- **Focus on Mediation:** When conflicts arise between employees, your first role is to act as a neutral mediator. The goal is to restore a harmonious working relationship, not just to punish someone. Listen to both sides and help them find a mutually agreeable solution.`
                    },
                    {
                        id: 5,
                        title: 'Creating a Thriving Work Environment',
                        description: 'Learn your role in building a safe, respectful, and unified workplace culture.',
                        content: `### The Manager's Most Important Job

Ultimately, a manager's role is to create an environment where people can do their best work. This is about building a positive organizational culture.

### Occupational Health & Safety (OHS)
- **Safety is Non-Negotiable:** In any industry in PNG, ensuring a safe work environment is a manager's legal and moral responsibility.
- **"Safety Moments":** Start meetings with a brief "safety moment" to keep it top of mind.
- **Provide Training and PPE:** Ensure all employees have the right training and Personal Protective Equipment for their jobs.

### Building a Culture of "Olgeta Yumi Wanbel"
This Tok Pisin phrase means "we are all of one heart/mind." It captures the essence of a unified team.
- **Lead by Example:** Demonstrate the values you want to see in your team: respect, honesty, and hard work.
- **Communicate Openly:** Keep your team informed about company goals and challenges.
- **Celebrate Diversity:** Actively foster respect among employees from different backgrounds. A manager who can unite a diverse team is a true leader.
- **Have Zero Tolerance for Bullying or Harassment:** Create a workplace where everyone feels psychologically safe and respected.`
                    }
                ]
            },
            {
                id: 7,
                title: 'Strategic Management',
                description: 'Develop skills in analyzing competitive environments and formulating winning business strategies.',
                icon: ChessIcon,
            },
            {
                id: 8,
                title: 'Information Systems for Business',
                description: 'Understand how information technology drives business value and innovation.',
                icon: ComputerIcon,
            },
            {
                id: 9,
                title: 'Negotiation Skills',
                description: 'Master the art of negotiation to achieve win-win outcomes in any professional situation.',
                icon: ScaleIcon,
            },
        ]
    },
    {
        id: 'communication',
        name: 'Communication Courses',
        description: 'Enhance your ability to connect, convey ideas, and collaborate effectively.',
        icon: ChatBubbleIcon,
        courses: [
            {
                id: 10,
                title: 'Effective Workplace Communication',
                description: 'Learn to convey ideas clearly, listen actively, and build stronger professional relationships.',
                longDescription: 'In today\'s dynamic work environment, clear and effective communication is more than a soft skill—it\'s a critical driver of success. This course provides you with the foundational strategies and practical techniques to enhance your professional interactions, reduce misunderstandings, and foster a more collaborative and productive workplace.',
                icon: ChatBubbleIcon,
                learningObjectives: [
                    'Master active listening techniques to fully understand others.',
                    'Write clear, concise, and professional emails and reports.',
                    'Adapt your communication style to different audiences and situations.',
                    'Provide and receive constructive feedback effectively.',
                    'Navigate difficult conversations and conflicts with confidence.',
                    'Understand the nuances of non-verbal communication and body language.'
                ],
                modules: [
                    { 
                        id: 1, 
                        title: 'Foundations of Communication', 
                        description: 'Understanding the communication process, identifying common barriers, and the importance of emotional intelligence.',
                        content: `### Welcome to the Foundations of Communication!

Communication is the cornerstone of all human interaction, and in the workplace, its importance is magnified. It's the process of passing information and understanding from one person to another. However, it's not as simple as just speaking or writing. Effective communication involves a sender, a message, a channel, a receiver, and feedback.

**The Communication Loop:**
1.  **Sender:** The person who initiates the message. They encode their thoughts into a message.
2.  **Message:** The information being conveyed, both verbal and non-verbal.
3.  **Channel:** The medium through which the message is sent (e.g., email, face-to-face conversation, phone call).
4.  **Receiver:** The person who decodes the message. Their interpretation is influenced by their own experiences and biases.
5.  **Feedback:** The receiver's response, which lets the sender know if the message was understood. This closes the loop.

**Common Barriers to Effective Communication:**
- **Physical Barriers:** Noise, distance, uncomfortable environments.
- **Perceptual Barriers:** Different interpretations of the same information based on personal experiences.
- **Emotional Barriers:** Feelings like anger, fear, or defensiveness can cloud judgment and prevent objective listening.
- **Language Barriers:** Jargon, slang, or complex terminology can lead to confusion.

In this module, we will explore each of these elements in detail and discuss strategies to overcome these barriers to ensure your message is always received as intended.`
                    },
                    { 
                        id: 2, 
                        title: 'Verbal and Non-Verbal Skills', 
                        description: 'Mastering tone of voice, body language, and active listening to build rapport and trust.',
                        content: `### The Power of unspoken words

Did you know that the majority of communication is non-verbal? What you *don't* say can often be more powerful than what you do. This module focuses on harnessing both your verbal and non-verbal skills to become a more persuasive and trustworthy communicator.

**Verbal Communication: It's Not Just What You Say, But How You Say It**
- **Tone of Voice:** Your tone can convey confidence, uncertainty, enthusiasm, or boredom. We'll practice modulating your tone to match your message and audience.
- **Pacing and Pitch:** Speaking too quickly can make you seem nervous, while speaking too slowly can lose your audience's interest. We'll find the right balance.
- **Clarity and Conciseness:** Using clear language and avoiding jargon is key. Learn to get your point across efficiently and effectively.

**Non-Verbal Communication: The Body Language Advantage**
- **Posture:** Standing or sitting tall conveys confidence.
- **Eye Contact:** Maintaining appropriate eye contact builds trust and shows you're engaged.
- **Gestures:** Using hand gestures can help emphasize points, but they should be natural and not distracting.
- **Facial Expressions:** Your face is a powerful tool for conveying emotions. A simple smile can make you seem more approachable and open.

**Active Listening: The Most Important Skill**
Active listening means concentrating fully on what is being said rather than just passively 'hearing' the message of the speaker. It involves listening with all senses. We will practice the three A's of active listening: Attitude, Attention, and Adjustment.`
                    },
                    { 
                        id: 3, 
                        title: 'Written Communication Excellence', 
                        description: 'Techniques for writing professional emails, reports, and messages that get results.',
                        content: `### Writing for Impact

In the digital age, much of our professional communication happens in writing. A poorly written email can cause confusion, waste time, and damage your professional reputation. This module will equip you with the skills to write clearly, concisely, and professionally.

**The Three C's of Professional Writing:**
1.  **Clear:** Is your main point easy to understand? Avoid ambiguity and complex sentences.
2.  **Concise:** Are you using as few words as possible to make your point? Cut out filler words and unnecessary jargon.
3.  **Correct:** Have you checked for spelling and grammar errors? Proofreading is non-negotiable.

**Email Etiquette:**
- **Subject Lines:** Always use a clear and descriptive subject line.
- **Salutations and Sign-offs:** Use professional greetings and closings.
- **Formatting:** Use short paragraphs, bullet points, and white space to make your emails easy to read.
- **Response Time:** Aim to respond to emails within 24 hours, even if it's just to acknowledge receipt.

**Structuring Reports and Memos:**
For longer documents, structure is key. We'll cover how to use headings, subheadings, and summaries to organize your information logically. An executive summary at the beginning is often crucial for busy stakeholders. By the end of this module, you'll be able to craft written communication that commands respect and gets the results you want.`
                    },
                    { 
                        id: 4, 
                        title: 'Feedback and Difficult Conversations', 
                        description: 'Strategies for giving and receiving feedback constructively and handling workplace conflict.',
                        content: `### Navigating Challenging Interactions

Difficult conversations are an inevitable part of any workplace. Whether it's giving constructive feedback, addressing underperformance, or resolving conflict, handling these situations with skill and empathy is crucial for maintaining healthy professional relationships.

**Giving Constructive Feedback:**
- **The SBI Model (Situation-Behavior-Impact):** This is a powerful framework for providing specific and actionable feedback.
  - **Situation:** Describe the specific context. "In the team meeting this morning..."
  - **Behavior:** Describe the observable behavior. "...you interrupted Sarah several times."
  - **Impact:** Describe the impact of the behavior. "...and it seemed to shut down the brainstorming session."
- **Focus on the issue, not the person.** Keep the feedback centered on actions and outcomes.

**Receiving Feedback Gracefully:**
- **Listen without interrupting.** Let the person finish their thoughts.
- **Ask clarifying questions.** "Could you give me an example of what you mean?"
- **Thank the person for their input.** Even if it's hard to hear, feedback is a gift.

**Managing Conflict:**
Conflict isn't necessarily bad; unresolved conflict is. We will learn a five-step process for conflict resolution:
1. Acknowledge the conflict.
2. Discuss the impact.
3. Agree on the problem.
4. Brainstorm solutions.
5. Agree on a path forward.

Mastering these skills will empower you to turn potentially negative interactions into opportunities for growth and stronger collaboration.`
                    },
                    { 
                        id: 5, 
                        title: 'Communicating in a Digital World', 
                        description: 'Best practices for virtual meetings, instant messaging, and maintaining a professional online presence.',
                        content: `### Mastering Digital Communication

Remote and hybrid work models mean we're communicating through screens more than ever. The rules of engagement in a digital world can be different, and this module covers the best practices to ensure you remain a polished and effective communicator online.

**Virtual Meeting Best Practices:**
- **Prepare an Agenda:** A clear agenda keeps the meeting on track and respects everyone's time.
- **Be on Time:** Punctuality is just as important online.
- **Mute Yourself:** Mute your microphone when you're not speaking to reduce background noise.
- **Engage and Participate:** Use the chat, raise your hand feature, and turn on your camera to show you are present and engaged.

**Instant Messaging (IM) Etiquette:**
- **Know Your Audience:** IM is typically more informal, but maintain a professional tone.
- **Be Concise:** Get to the point quickly.
- **Respect Status Indicators:** If someone's status is "Busy" or "In a meeting," avoid messaging them unless it's urgent.
- **Don't Use IM for Complex Issues:** If a conversation requires a lot of back-and-forth, a call or meeting is often more efficient.

**Your Professional Online Presence:**
From your LinkedIn profile to your email signature, every digital touchpoint contributes to your professional brand. We'll discuss how to curate a consistent and professional online presence that aligns with your career goals. This includes social media etiquette and the importance of a clean digital footprint.`
                    },
                ]
            },
        ]
    },
    {
        id: 'leadership',
        name: 'Leadership Courses',
        description: 'Develop the skills to inspire, motivate, and guide teams towards success.',
        icon: LightbulbIcon,
        courses: [
             {
                id: 11,
                title: 'Leadership Fundamentals',
                description: 'Discover your leadership style and learn to motivate and inspire teams to achieve greatness.',
                icon: LightbulbIcon,
                longDescription: 'This course explores the core principles of effective leadership within the unique and diverse cultural landscape of Papua New Guinea. We will examine both traditional Melanesian leadership concepts and modern management theories to equip you with a holistic understanding of what it means to lead in PNG today. Learn to navigate the complexities of the Wantok system, inspire diverse teams, and drive positive change with integrity and vision.',
                learningObjectives: [
                    'Understand the key differences between traditional "Big Man" leadership and modern leadership styles.',
                    'Identify your personal leadership style and learn how to adapt it to different situations and cultural contexts in PNG.',
                    'Develop strong communication skills to motivate and unify teams from diverse linguistic and provincial backgrounds.',
                    'Apply principles of ethical leadership to navigate challenges like corruption and nepotism.',
                    'Master techniques for delegation, team-building, and conflict resolution that respect Melanesian values.',
                    'Create a personal leadership development plan to guide your growth as a leader in your community and workplace.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Leadership in the PNG Context',
                        description: 'Explore traditional leadership models like the "Big Man" system and understand the influence of the "Wantok system" on modern workplaces.',
                        content: `### Understanding Leadership in Melanesia

Leadership in Papua New Guinea is a blend of ancient traditions and modern demands. To be an effective leader here, one must understand the cultural foundations that shape how people interact and perceive authority.

### The "Big Man" System
Traditionally, in many PNG societies, leadership was not inherited. It was earned. A "Big Man" was a highly influential individual who gained status through his ability to organize large-scale events (like feasts or exchanges), his speaking skills, his perceived spiritual power, and his generosity. He led by influence and consensus, not by command. While this system is changing, the expectation that leaders should be generous and provide for their people remains strong.

### The Wantok System
The "Wantok system" refers to the deep sense of obligation and loyalty among people who speak the same language ("wan tok") or come from the same village or region. It is a powerful social safety net and a source of identity.
- **Strengths:** It fosters strong community bonds, cooperation, and mutual support.
- **Challenges in the Workplace:** It can lead to nepotism (hiring family or friends over more qualified candidates), favoritism, and pressure to distribute resources unevenly.

A modern PNG leader must learn to harness the positive, communal aspects of the Wantok system while establishing clear, fair, and professional boundaries to ensure meritocracy and organizational success.`
                    },
                    {
                        id: 2,
                        title: 'Your Personal Leadership Style',
                        description: 'Identify your own leadership tendencies and learn about situational leadership to adapt your approach to your team\'s needs.',
                        content: `### Finding Your Authentic Style

There is no single "best" way to lead. The most effective leaders are those who understand their own strengths and weaknesses and can adapt their style to the situation at hand. This module is about self-discovery and flexibility.

### Common Leadership Styles
- **Autocratic (Directive):** The leader makes decisions alone. This can be effective in a crisis or when a team is inexperienced, but it can demotivate skilled and creative team members.
- **Democratic (Participative):** The leader involves the team in decision-making. This builds ownership and morale but can be slow. It often works well in PNG, where consensus is culturally valued.
- **Laissez-Faire (Delegative):** The leader gives the team a lot of freedom. This is suitable for highly skilled and motivated teams but can lead to a lack of direction if not managed well.
- **Transformational:** The leader inspires and motivates the team to a higher purpose, connecting their individual roles to a larger vision. This is a powerful style for driving change and innovation.

### Situational Leadership
The key is not to pick one style, but to be flexible. Situational leadership means assessing the needs of your team and the task at hand, and then applying the most effective style. For a new employee from a remote province, you might need to be more directive initially. For an experienced team brainstorming a new project, a democratic approach is better. We will work through scenarios to practice this adaptability.`
                    },
                    {
                        id: 3,
                        title: 'Communication Across Cultures',
                        description: 'Learn to communicate clearly and respectfully in a nation of over 800 languages. Master active listening and providing constructive feedback.',
                        content: `### Bridging the Communication Gap

With over 800 languages and countless cultural protocols, effective communication is a leader's most critical skill in PNG. What is considered polite in the Highlands might be interpreted differently in the Islands.

### The Role of Tok Pisin and English
While English is the language of business and government, Tok Pisin is the nation's heart language, a true lingua franca. A leader who can effectively communicate in both has a significant advantage in connecting with their teams on a deeper level.

### Key Communication Skills for PNG Leaders
- **Active Listening:** Communication is not just about talking. It's about truly hearing and understanding. We will practice techniques to listen for both the spoken words and the unspoken cultural context.
- **High-Context vs. Low-Context:** PNG is generally a high-context culture, where *how* something is said (body language, tone, relationships) is as important as *what* is said. This is different from many Western cultures which are low-context (direct and explicit). Leaders must learn to "read the air."
- **Giving Constructive Feedback:** Directly criticizing an individual in front of others can cause a great loss of face and damage relationships. We will learn culturally appropriate ways to provide feedback, often indirectly or in private, focusing on the task and the team's goals rather than personal blame.`
                    },
                    {
                        id: 4,
                        title: 'Ethical Leadership and Integrity',
                        description: 'Discuss the challenges of corruption and nepotism, and develop a framework for making principled decisions that build trust.',
                        content: `### Leading with a Moral Compass

Trust is the foundation of leadership. In a context where corruption and misuse of funds are significant national challenges, leaders of integrity are more important than ever. Ethical leadership is not just about following rules; it's about building a culture of transparency, fairness, and accountability.

### The Transparency International PNG Survey
Consistently, surveys show that Papua New Guineans view corruption as a major obstacle to development. An ethical leader has a responsibility to be part of the solution.

### A Framework for Ethical Decisions
When faced with a difficult choice, a leader can ask:
1.  **Is it legal?** Does it comply with the laws of PNG and company policy?
2.  **Is it fair?** Is it equitable to all stakeholders involved, or does it unfairly benefit one group (e.g., my wantoks)?
3.  **How will it make me feel about myself?** Can I be proud of this decision? Would I be happy to see it reported on the front page of the Post-Courier?

### Practical Steps for Building an Ethical Culture
- **Lead by Example:** Your actions speak louder than words.
- **Create Clear Policies:** Have written policies on conflicts of interest, gift-giving, and hiring.
- **Promote and Reward Integrity:** Recognize and celebrate employees who demonstrate ethical behavior.
- **Protect Whistleblowers:** Create a safe environment for people to speak up about wrongdoing without fear of retaliation.`
                    },
                    {
                        id: 5,
                        title: 'Building High-Performing Teams',
                        description: 'Learn to foster unity in diversity, delegate effectively, and manage conflict in a way that strengthens your team and achieves results.',
                        content: `### Unity in Diversity: "Olgeta Yumi Wanples"

Papua New Guinea's diversity is its greatest strength, but it can also be a challenge for team cohesion. A great leader knows how to bring people from different provinces, with different languages and customs, together to work towards a common goal.

### Key Strategies for Team Building in PNG
- **Create a Shared Vision:** Ensure every team member understands and believes in the team's purpose. This vision must be bigger than any one individual or provincial group.
- **Foster Mutual Respect:** Actively create opportunities for team members to learn about each other's cultures. Celebrate different provincial days or share stories. This builds understanding and breaks down stereotypes.
- **Delegate and Empower:** Trust your team members with responsibility. This shows respect for their abilities and helps them grow. Provide the necessary resources and support, but avoid micromanaging.
- **Manage Conflict Constructively:** When conflicts arise, especially if they have a cultural dimension, address them quickly and impartially. Act as a mediator, focusing on the problem, not the people. Seek a "win-win" solution that allows both parties to maintain their dignity.
- **Celebrate Success Together:** When the team achieves a goal, celebrate as a group. A shared meal, public recognition, or a team-building activity can reinforce a sense of collective identity and success.`
                    }
                ]
            },
            {
                id: 12,
                title: 'Team Management',
                description: 'Gain practical skills for managing teams, delegating tasks, and fostering a collaborative environment in PNG.',
                icon: PeopleIcon,
                longDescription: 'Managing a team in Papua New Guinea presents unique opportunities and challenges. This course provides practical, culturally-aware strategies for building a cohesive, motivated, and high-performing team. You will learn to navigate the complexities of a multi-cultural workforce, manage performance respectfully, and foster a collaborative environment that leverages the incredible diversity of PNG.',
                learningObjectives: [
                    'Implement fair and transparent recruitment and onboarding processes that build trust and minimize Wantok-related conflicts.',
                    'Set clear, achievable team goals and manage performance using culturally sensitive feedback techniques.',
                    'Develop strategies to foster collaboration and team unity among members from diverse provincial and linguistic backgrounds.',
                    'Apply Melanesian-style conflict resolution techniques to address disputes constructively and maintain team harmony.',
                    'Master delegation and empowerment to build capacity and motivate your team for long-term success.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'The PNG Team: Foundations for Success',
                        description: 'Understand the unique dynamics of a PNG team, including the influence of culture, diversity, and the Wantok system.',
                        content: `### What Makes a PNG Team Unique?

Managing a team in Papua New Guinea is unlike anywhere else in the world. The defining characteristic is its immense diversity. Your team members may come from the Highlands, the coast, or the islands, each with their own customs, communication styles, and social obligations. A successful manager must be an astute cultural navigator.

### The Concept of a "Work Family"
In PNG, relationships are paramount. The most effective teams often operate like a "work family" or a strong community. This means building genuine relationships based on trust and mutual respect. This goes beyond simple professional courtesy; it involves showing an interest in your team members' well-being and acknowledging their lives outside of the office.

### Navigating the "Wantok System" in a Team
As a manager, you cannot ignore the Wantok system. It is a fundamental part of the social fabric. The key is to manage it transparently.
- **Set Clear Policies:** Establish and communicate clear rules about hiring, promotions, and resource allocation that are based on merit.
- **Promote a "One Team" Identity:** Create a team culture where loyalty is to the team's shared goals and to the organization, not just to one's own Wantok group. This can be achieved through team-building activities, celebrating collective successes, and ensuring fairness in all decisions.`
                    },
                    {
                        id: 2,
                        title: 'Building the Team: Hiring and Onboarding',
                        description: 'Learn to recruit the best talent on merit while managing cultural expectations, and how to effectively integrate new members.',
                        content: `### Hiring on Merit, Managing Expectations

Recruitment is one of the most challenging areas for managers in PNG due to social pressures. Adopting a transparent, merit-based process is essential for building a capable and respected team.

### Strategies for Fair Recruitment
- **Use a Selection Panel:** Never make hiring decisions alone. A diverse panel of 2-3 people can help ensure impartiality and reduce the pressure on any one individual.
- **Standardized Interviews:** Ask all candidates the same set of questions based on the key competencies for the job. This allows for a fair comparison.
- **Skills-Based Assessments:** Where possible, use a practical test or a short work-sample exercise to see a candidate's abilities in action. This provides objective data for your decision.

### Onboarding: Welcoming New Members
The first few weeks are critical for a new employee. Your goal is to integrate them into the "work family."
- **Assign a "Buddy":** Pair the new hire with an experienced team member (from a different province, if possible) to help them learn the ropes and answer informal questions.
- **Cultural Orientation:** Don't just explain the job; explain the team's culture and how things are done. Introduce them to everyone and facilitate informal conversations.
- **Set Clear Expectations Early:** Have a clear discussion about their role, responsibilities, and performance expectations in the first week.`
                    },
                    {
                        id: 3,
                        title: 'Performance Management with Respect',
                        description: 'Discover how to set goals and give feedback in a way that motivates employees and avoids causing a "loss of face."',
                        content: `### Motivating Performance, Melanesian Style

Performance management in PNG must be handled with great care for an individual's dignity and standing within the group. Public criticism or overly direct negative feedback can be deeply demotivating and may damage relationships permanently.

### Setting Collective and Individual Goals
While individual performance is important, framing goals in a collective context can be very powerful.
- **Team Goals First:** Start by setting clear goals for the entire team. This fosters a sense of shared purpose.
- **Connect Individual Roles:** Show each team member how their specific tasks and responsibilities contribute directly to the team's success. This helps them see the bigger picture.

### The Art of Giving Feedback
- **Praise in Public, Correct in Private:** This is a golden rule. Acknowledge and celebrate achievements in front of the team. Address areas for improvement in a one-on-one setting.
- **Use the "Sandwich" Method:** Start with a positive comment, provide the constructive feedback, and end with another positive or encouraging remark.
- **Focus on the Action, Not the Person:** Instead of saying "You were wrong," try "There might be a different way to approach this task to get a better result."
- **Ask, Don't Tell:** Engage the employee in the solution. Ask questions like, "What challenges did you face with this project?" or "How can we ensure this goes more smoothly next time?" This is a more collaborative and respectful approach.`
                    },
                    {
                        id: 4,
                        title: 'Managing Conflict, Finding the Middle Path',
                        description: 'Learn a step-by-step process for resolving team conflicts that is based on Melanesian principles of consensus and restoration of harmony.',
                        content: `### Harmony is the Goal

In Melanesian culture, the primary goal of conflict resolution is not to decide a "winner" and a "loser," but to restore harmony and balance to the group. As a manager, you are a mediator, not just a judge.

### A PNG-Centric Conflict Resolution Process
1.  **Acknowledge the Issue Promptly:** Do not let tensions simmer. Address conflicts as soon as you become aware of them, but do so privately.
2.  **Listen to All Sides Separately:** Meet with each individual involved to hear their story without interruption. This allows them to speak freely and feel heard.
3.  **Bring the Parties Together:** Facilitate a meeting between the individuals. Your role is to keep the conversation respectful and focused on the problem, not on personal attacks.
4.  **Focus on Shared Interests:** Guide the conversation towards the team's common goals. "We all want this project to succeed. How can we move past this disagreement to make that happen?"
5.  **Seek a "Win-Win" or Compromise:** Encourage the parties to find a "middle path" or a solution that allows both to feel their concerns have been addressed. This may involve an apology or a mutual agreement to change behavior.
6.  **Confirm the Resolution:** End the meeting by summarizing the agreed-upon solution and getting a verbal commitment from both parties to move forward positively.`
                    },
                    {
                        id: 5,
                        title: 'Delegation, Empowerment, and Motivation',
                        description: 'Master the art of delegating to build your team\'s skills and learn what truly motivates employees in the PNG context.',
                        content: `### Growing Your People is Your Job

Effective delegation is a critical skill for any manager, but it's especially important in PNG for building the capacity of your team. It is a sign of trust and respect.

### How to Delegate Effectively
- **Choose the Right Person for the Right Task:** Consider their skills and their development goals.
- **Be Clear About the "What," Not Just the "How":** Explain the desired outcome and the deadline, but give them the autonomy to figure out the best way to do it. This builds problem-solving skills.
- **Provide the Necessary Resources and Authority:** Ensure they have everything they need to succeed.
- **Check In, But Don't Micromanage:** Schedule regular check-ins to offer support and guidance, but resist the urge to take over.
- **Accept That Mistakes are Learning Opportunities:** If a mistake happens, use it as a coaching moment, not a moment for blame.

### Motivation Beyond the Paycheck
While a fair salary is important, many other factors motivate employees in PNG.
- **Public Recognition:** Acknowledging someone's hard work in a team meeting can be a powerful motivator.
- **Opportunities for Training:** Investing in your team's skills shows you care about their career growth.
- **Responsibility and Trust:** Giving an employee ownership of a project is a strong sign of faith in their abilities.
- **A Positive Team Environment:** Creating a supportive and respectful "work family" is perhaps the most sustainable motivator of all.`
                    }
                ]
            },
        ]
    },
    {
        id: 'public-speaking',
        name: 'Public Speaking',
        description: 'Build the confidence and skills to deliver powerful and persuasive presentations.',
        icon: PodiumIcon,
        courses: [
             {
                id: 13,
                title: 'Public Speaking Mastery',
                description: 'Conquer stage fright and deliver compelling presentations with confidence and clarity.',
                icon: PodiumIcon,
                longDescription: 'In Papua New Guinea, the ability to speak well in public is a highly respected skill that is central to leadership, community life, and professional success. This course is designed to build your confidence and equip you with practical techniques to become a clear, compelling, and culturally-aware speaker, whether you are addressing a village meeting, a church congregation, a professional boardroom, or a national event.',
                learningObjectives: [
                    'Understand the cultural importance of oratory and storytelling in the PNG context.',
                    'Structure a speech that is logical, memorable, and easy for a diverse audience to follow.',
                    'Manage public speaking anxiety and transform it into positive energy.',
                    'Use your voice, body language, and gestures effectively to convey confidence and engage your listeners.',
                    'Adapt your presentation style for different occasions and audiences, from formal to informal.',
                    'Handle questions and interact with an audience respectfully and effectively.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Foundations: Speaking the Melanesian Way',
                        description: 'Understand the cultural roots of public speaking in PNG and how to overcome initial fears.',
                        content: `### The Power of "Tok Save"

In Papua New Guinea, public speaking is more than just sharing information; it is a cornerstone of our culture. From the village green to the Haus Tambaran, the ability to speak with wisdom and clarity has always been the mark of a leader. This is the tradition of **"tok save"** (giving important information or wisdom) and compelling oratory.

_Good public speaking is about connecting with your community and earning their respect._

### Overcoming "Shame" and Fear
One of the biggest challenges for new speakers is the feeling of "shame" or fear of making a mistake in front of others. This is normal! The key is to reframe this feeling:
- **It's not about being perfect:** The audience wants to understand your message, not to judge your grammar. Authenticity is more important than perfection.
- **Preparation is your best friend:** The more you know your topic and have practiced, the more confident you will feel.
- **Focus on your message:** Concentrate on the important information you want to share with your audience, not on yourself. Your message is a gift to them.

**Remember: your voice has value, and your community wants to hear it.**`
                    },
                    {
                        id: 2,
                        title: 'Structuring Your Message for Impact',
                        description: 'Learn a simple, powerful framework for organizing your speech to be clear and memorable.',
                        content: `### The Three-Part Structure: A Clear Road Map

A good speech is like a well-planned journey. It has a clear beginning, a middle, and an end. This simple structure helps your audience follow your ideas easily, which is especially important in a nation with so many different languages and educational backgrounds.

### Part 1: The Introduction (The Hook)
Your introduction has one main job: **get the audience's attention and tell them what you're going to talk about.**
- **Start with a hook:** This could be a surprising statistic, a rhetorical question, a short personal story, or a relevant local proverb. _For example: "Oli toktok olsem, wanpela bun nating em i no save bruk. Why am I starting with this proverb today?"_
- **State your purpose:** Clearly say what your main message is.

### Part 2: The Body (The Main Points)
This is the core of your speech. Focus on **two or three main points** at most. More than that, and you risk confusing your audience.
- **One point at a time:** Dedicate a section to each main point.
- **Use examples and stories:** For each point, provide a real-life example, a story, or evidence to make it understandable and relatable. This is where the power of storytelling, so central to our culture, comes alive.
- **Use transition words:** Help your audience follow along with words like _"My second point is..."_ or _"Now that we've talked about the problem, let's look at the solution."_

### Part 3: The Conclusion (The Takeaway)
Your conclusion should **summarize your main points and leave a lasting impression.**
- **Signal the end:** Use a phrase like _"In conclusion..."_ or _"To sum up..."_
- **Restate your main message:** Remind the audience of the single most important idea you want them to remember.
- **End with a strong call to action:** Tell the audience what you want them to *do*, *think*, or *feel* after your speech. End with passion and conviction.`
                    },
                    {
                        id: 3,
                        title: 'Delivery: Your Voice and Body Language',
                        description: 'Master the non-verbal aspects of speaking to project confidence and build trust with your audience.',
                        content: `### It's Not Just What You Say, It's How You Say It

In our high-context culture, non-verbal cues are extremely important. Your body and your voice are powerful tools that can either strengthen your message or undermine it.

### Your Voice is Your Instrument
- **Volume:** Speak loudly enough for everyone to hear you clearly, especially if you don't have a microphone. Project your voice from your stomach, not your throat.
- **Pace:** Vary your speaking speed. Slow down to emphasize an important point, and speed up slightly when telling an exciting story. **Avoid speaking too fast**, as it can be difficult for people to follow.
- **Pauses:** The pause is one of the most powerful tools in public speaking. Pause for a few seconds before a key point or after a powerful statement to let it sink in.

### Your Body Language
- **Posture:** Stand tall with your shoulders back. This projects confidence and respect for the occasion.
- **Eye Contact:** Make eye contact with different people across the audience. In PNG, it's important to be respectful; don't stare, but connect with a gentle, inclusive gaze. This shows you are speaking to everyone.
- **Gestures:** Use your hands to help explain your points. Gestures should be natural and purposeful. Keep your hands open and visible to build trust. Avoid pointing directly at people, which can be seen as aggressive.
- **Appearance ("Bilas"):** Dress appropriately for the occasion. Your appearance shows respect for your audience. A clean, neat presentation matters.`
                    },
                    {
                        id: 4,
                        title: 'Engaging Your Audience',
                        description: 'Learn techniques to connect with your listeners, hold their attention, and handle questions with grace.',
                        content: `### From Monologue to Dialogue

The best speeches feel like a conversation. Your goal is to connect with your audience and make them feel involved.

### Techniques for Connection
- **Know Your Audience:** Before you speak, think about who you are talking to. What are their concerns? What do they already know? Tailor your message to them. _Speaking to village elders requires a different approach than speaking to university students._
- **Acknowledge Protocols:** Begin by respectfully acknowledging any chiefs, pastors, community leaders, or special guests who are present. This is a crucial sign of respect in PNG culture.
- **Use "You" and "We":** Frame your speech in terms of your shared interests. Using "we" and "us" creates a sense of unity.
- **Ask Rhetorical Questions:** Ask questions that make the audience think, even if you don't expect a verbal answer. _"How many of us want to see a better future for our children?"_
- **Tell Stories:** Stories are the most powerful way to connect with the human heart. Share a short, relevant story to illustrate your point.

### Handling Questions
- **Listen carefully:** Make sure you understand the question before you answer.
- **Repeat or rephrase the question:** This ensures everyone heard it and gives you a moment to think.
- **Answer honestly and briefly:** If you don't know the answer, it's okay to say so. Offer to find out and get back to them. **"That's a very good question. I will need to check the exact figures and I will let you know."**
- **Always be respectful:** Thank the person for their question, even if it is a challenging one.`
                    },
                    {
                        id: 5,
                        title: 'Practice and Preparation',
                        description: 'Put all the skills together with practical exercises and a final checklist for success.',
                        content: `### Practice Makes Permanent

Confidence comes from preparation. You don't need to memorize your speech word-for-word, but you should know your key points inside and out.

### How to Practice Effectively
- **Start by writing your key points:** Use bullet points on a small card or piece of paper. This is better than a full script.
- **Practice out loud:** Say your speech out loud multiple times. This helps you find the right words and timing.
- **Time yourself:** Make sure your speech fits within the allotted time.
- **Practice in front of a mirror or a friend:** This helps you get comfortable with your body language and get valuable feedback.

### Your Final Checklist Before Speaking
- [ ] Have I acknowledged the right people and protocols?
- [ ] Do I have a strong opening hook?
- [ ] Are my main points clear (and are there only 2-3 of them)?
- [ ] Do I have a story or example for each point?
- [ ] Is my conclusion strong and does it have a call to action?
- [ ] Have I practiced my speech out loud at least three times?
- [ ] Have I checked the location and any equipment (like a microphone)?

**Go for it! Your voice is a powerful tool. Use it to inform, to inspire, and to lead.**`
                    }
                ]
            }
        ]
    },
    {
        id: 'ethics',
        name: 'Ethics',
        description: 'Navigate complex ethical landscapes and make principled decisions.',
        icon: ShieldCheckIcon,
        courses: [
            {
                id: 14,
                title: 'Professional Ethics',
                description: 'Explore ethical dilemmas in the modern workplace and learn frameworks for making responsible decisions.',
                icon: ShieldCheckIcon,
                longDescription: 'This course provides a vital foundation for navigating the complex ethical landscape of the modern workplace in Papua New Guinea. We will tackle real-world challenges, from managing the pressures of the Wantok system to standing firm against corruption. This is not just about rules; it is about developing a strong moral compass to guide your professional conduct, build trust, and contribute to a more transparent and prosperous nation.',
                learningObjectives: [
                    'Understand the core principles of professional ethics and their importance in the PNG context.',
                    'Identify and analyze common ethical dilemmas in the workplace, including conflicts of interest and bribery.',
                    'Develop strategies for upholding fairness and meritocracy while respecting cultural obligations.',
                    'Apply a practical framework for making sound, principled decisions under pressure.',
                    'Recognize the role of individual integrity in combating systemic corruption.',
                    'Learn how to contribute to building an ethical culture within your team and organization.'
                ],
                modules: [
                    {
                        id: 1,
                        title: 'Foundations: Your Professional Moral Compass',
                        description: 'Define professional ethics and explore the unique interplay between Melanesian values and modern workplace standards.',
                        content: `### What Are Professional Ethics?

Professional ethics are the moral principles that guide the conduct of individuals in their business and professional life. It's about more than just what is legal; it's about what is **right**. It involves principles like:
- **Honesty:** Telling the truth and not misleading others.
- **Integrity:** Being consistent in your values and actions.
- **Accountability:** Taking responsibility for your decisions.
- **Fairness:** Treating people equitably and without favoritism.
- **Respect:** Valuing the dignity of colleagues, clients, and the community.

### The PNG Context: Custom vs. Corporation
In Papua New Guinea, we often navigate two worlds: the world of our _custom_ and the world of our _profession_.
- **Melanesian values** often emphasize community, reciprocity, and obligation to one's group (the Wantok system). These are powerful and important values.
- **Modern workplace standards** emphasize impartiality, meritocracy, and loyalty to the organization's goals.

An ethical professional in PNG learns to find the balance. They honor their cultural identity while upholding the principles of fairness and transparency that are necessary for professional and national development. This course will help you develop the wisdom to navigate this balance.`
                    },
                    {
                        id: 2,
                        title: 'The Wantok System: A Double-Edged Sword',
                        description: 'A deep dive into the Wantok system, learning to harness its strengths while managing its risks in a professional setting.',
                        content: `### Understanding the Wantok System

The Wantok system is one of the most powerful social forces in PNG. It is a system of reciprocal obligation and support based on shared language and kinship. It is our social safety net and a source of great strength. However, in the workplace, it can create serious ethical dilemmas.

### The Ethical Challenges
- **Nepotism:** Being pressured to hire a family member or wantok, even if they are not the most qualified candidate.
- **Favouritism:** Giving unfair advantages (like promotions, easier tasks, or more resources) to wantoks over other colleagues.
- **Conflict of Interest:** Making a business decision (e.g., awarding a contract) that benefits a wantok, rather than making the best decision for the organization.

### Strategies for Ethical Navigation
Upholding fairness does not mean you must reject your family or culture. It means creating clear and transparent processes.
- **Declare Your Conflicts:** If a family member applies for a job in your department, you must declare this to your supervisor and remove yourself from the hiring panel.
- **Champion Merit-Based Processes:** Advocate for clear, written policies on hiring, procurement, and promotions that are based on skills and performance, not on relationships.
- **Communicate Clearly:** It is possible to explain to your wantoks, respectfully, that in your professional role, you have a duty to be fair to everyone. For example: _"As a family, I will always support you, but in the office, I must follow the company's rules to be fair to all employees."_

**Integrity means applying the same rules fairly to everyone, including your own wantoks.**`
                    },
                    {
                        id: 3,
                        title: 'Standing Against Corruption',
                        description: 'Define corruption in its various forms and understand its devastating impact on the nation and your role in stopping it.',
                        content: `### What is Corruption?

Corruption is the abuse of entrusted power for private gain. It is a major obstacle to Papua New Guinea's development and it harms us all. It takes many forms:
- **Bribery:** Offering or accepting money or a gift to influence a decision. _For example, paying a government clerk to process your application faster._
- **Misappropriation:** The theft or misuse of public funds or company resources for personal use.
- **Graft:** Using your professional position to gain personal wealth through dishonest means.

### The Real Cost of Corruption
When money is stolen through corruption, it is not just numbers on a page. It means:
- **Schools without books and clinics without medicine.**
- **Roads that are not built, or are built poorly and fall apart.**
- **Businesses that cannot compete fairly, which kills jobs.**
- **A loss of trust in our leaders and institutions.**

### Your Role as a Gatekeeper of Integrity
Every single person has a role to play in fighting corruption. It starts with a personal commitment to **zero tolerance**.
- **Refuse to participate:** Never offer or accept a bribe, no matter how small.
- **Report wrongdoing:** If you see corruption, report it. Follow your company's procedures or contact organizations like Transparency International PNG.
- **Be the example:** When you act with integrity, you inspire others to do the same. **Change starts with you.**`
                    },
                    {
                        id: 4,
                        title: 'A Framework for Making Tough Decisions',
                        description: 'Learn a practical, step-by-step model for analyzing an ethical dilemma and arriving at a principled conclusion.',
                        content: `### When You Don't Know What to Do

Sometimes, the right choice is not obvious. When you face a difficult ethical dilemma, having a clear process can help you think through the issues and make a defensible decision.

### A 4-Step Ethical Decision-Making Model

**Step 1: Get the Facts**
- What do you know for sure? What are the assumptions?
- Who are the stakeholders involved (the people who will be affected by your decision)?

**Step 2: Evaluate the Options**
For each possible choice, ask yourself these three critical questions:
- **The Legality Test:** Is it legal? Does it violate company policy?
- **The "Sunlight" Test:** Would you be comfortable if your decision was on the front page of the Post-Courier or The National? If you would feel "shame," it's a red flag.
- **The Fairness Test:** Is this decision fair to all stakeholders? Or does it unfairly benefit one person or group?

**Step 3: Make Your Decision**
- Based on your analysis, choose the option that best aligns with ethical principles and your organization's values.

**Step 4: Act and Reflect**
- Implement your decision. Afterwards, reflect on the outcome. What did you learn from this situation that could help you in the future?

_Let's apply this to a case study: You are a manager, and your supervisor asks you to approve an expense claim for a "business trip" that you know was actually a personal holiday. What do you do?_`
                    },
                    {
                        id: 5,
                        title: 'Building a Culture of Integrity',
                        description: 'Understand how ethical leadership and individual responsibility contribute to creating a workplace where integrity is the norm.',
                        content: `### Integrity is a Team Sport

While individual choices are the foundation of ethics, the culture of an organization has a huge impact on how people behave. An ethical culture is a workplace where doing the right thing is expected, supported, and rewarded.

### The Role of Leadership ("Tone at the Top")
- **Leaders must walk the talk:** The most important factor in creating an ethical culture is for leaders at all levels to model ethical behavior themselves. If leaders are corrupt or dishonest, it sends a message that such behavior is acceptable.
- **Clear communication:** Leaders must constantly communicate the importance of ethics and integrity.

### Essential Building Blocks of an Ethical Workplace
- **A Written Code of Conduct:** A clear, simple document that outlines the organization's ethical expectations for all employees.
- **Training and Awareness:** Regular training (like this course!) to help employees understand the policies and how to navigate ethical dilemmas.
- **Safe Reporting Channels (Whistleblowing):** Employees must have a safe way to report wrongdoing without fear of retaliation. Protecting whistleblowers is essential.
- **Accountability:** When unethical behavior occurs, there must be fair and consistent consequences.

**You are a culture-builder.** Every time you make an ethical choice, speak up against wrongdoing, or encourage a colleague to do the right thing, you are strengthening the culture of integrity in your workplace and in our nation.`
                    }
                ]
            }
        ]
    }
];
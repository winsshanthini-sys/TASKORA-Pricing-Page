# TASKORA

A responsive SaaS pricing page for a fictional productivity and workflow platform.
Built for **InternCircle Project 03 – Responsive Product Pricing Cards**.

## Features
- Three pricing plans: Starter, Professional (Most Popular), Enterprise (Best Value)
- Monthly / Yearly billing switch
- Features, Solutions, expandable FAQ, call-to-action and footer
- Mobile menu, demo dialogs, keyboard focus styles, reduced-motion support

## Technologies
HTML5, CSS3 (Grid, Flexbox, variables) and vanilla JavaScript.

## Folder structure
    TASKORA/
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md

## Run with VS Code Live Server
1. Open the `TASKORA` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Billing toggle
Each price has `data-monthly` and `data-yearly` attributes. `setBilling()` swaps the
price, updates the `/month` or `/year` label and sets `aria-pressed`. Default: Monthly.

| Plan | Monthly | Yearly |
|---|---|---|
| Starter | ₹199 | ₹1,910 |
| Professional | ₹499 | ₹4,790 |
| Enterprise | ₹999 | ₹9,590 |

## Responsive design
- Above 900px: three pricing columns
- 900px and below: single centred column
- 760px and below: collapsible navigation

All prices are fictional. No accounts or payments are connected.

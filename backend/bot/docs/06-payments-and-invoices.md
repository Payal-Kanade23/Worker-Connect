# Worker Connect – Payments and Invoices

## Important: this is a learning project
Worker Connect is a **learning project**. Payments use the **Razorpay test environment (test mode)**. This means:
- No real money is charged from anyone.
- No real money is paid to any worker.
- Payments are only for testing how the payment flow works.

## Payment provider
The platform uses **Razorpay** as its payment gateway.

## Payment options
Razorpay supports several payment methods. In Razorpay test mode, the available options typically include:
- UPI
- Debit and credit cards
- Net banking
- Wallets

The exact options shown depend on how Razorpay is configured for this project. In test mode, special test details provided by Razorpay are used instead of real cards or accounts. Razorpay's documentation lists the official test details.

## How a payment works
1. The customer's job is accepted by the worker.
2. The customer pays through the Razorpay checkout.
3. Razorpay confirms whether the payment succeeded or failed.
4. On success, the worker receives a **payment notification**.
5. An **invoice** is generated for the job.

## Payment notifications
When a payment succeeds, the worker is notified so they know the customer has paid.

## Invoices
An invoice is a record of the job and the amount paid. Workers receive an invoice after payment.

## Frequently asked payment questions

**Is the payment real?**
No. The project uses Razorpay test mode only.

**Which payment gateway is used?**
Razorpay.

**What payment methods are available?**
Razorpay test mode supports options like UPI, cards, net banking and wallets, depending on configuration.

**How does a worker know a payment was made?**
Through a payment notification and an invoice.

**What if a payment fails?**
Razorpay reports the failure, and the customer can try the payment again.

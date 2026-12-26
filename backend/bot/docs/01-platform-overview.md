# Worker Connect – Platform Overview

## What is Worker Connect?
Worker Connect is a web platform that connects customers with skilled workers who offer services. A customer can look at the available workers, see their service category, working times and fees, and send a job request. The worker can then accept or reject that request. After the work, payment is handled through the platform and an invoice is generated.

Worker Connect is a **learning project**. It is built to practise full-stack development and is not a live commercial service. Payments run in the **Razorpay test environment**, so no real money is ever charged or transferred.

## Who uses the platform?
Worker Connect has three types of users:
1. **Customer** – the person who needs a service done.
2. **Worker** – the person who provides the service.
3. **Admin** – the person who manages and monitors the platform.

## What can be done on the platform?
- Customers can view all available workers, their time slots, fees and service categories, and send job requests.
- Workers can receive job requests, accept or reject them, and get payment notifications and invoices.
- Admins can view system logs, analytics and other management information.
- Payments can be made using Razorpay (test mode).

## How a typical job works
1. The customer opens the list of workers and checks category, availability time and fees.
2. The customer sends a job request to a chosen worker.
3. The worker receives the request and chooses to accept or reject it.
4. If the worker accepts, the job goes ahead at the agreed time and fee.
5. Payment is made through Razorpay (test environment in this project).
6. A payment notification is sent and an invoice is generated.

## Technology used
- Frontend: React
- Backend: Node.js
- Database: PostgreSQL
- Payments: Razorpay (test mode)

## Important note about payments
Because this is a learning project, all payments use Razorpay's test mode. Test payments look like real ones in the flow, but no actual money moves. See the document "Payments and Invoices" for details.

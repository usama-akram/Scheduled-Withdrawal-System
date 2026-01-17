
---

# Scheduled Withdrawal System

## Overview

This project implements a **Scheduled Withdrawal System** that allows an admin to configure withdrawal plans for customers. Each plan defines **how much money should be withdrawn**, **on which schedule**, starting from a given date until the end of the year.

A **daily background scheduler** evaluates active plans and creates withdrawals on the correct dates while ensuring:

* Accurate money handling (integer cents only)
* No overdrafts
* No duplicate withdrawals
* Idempotent scheduler execution
* Exact total withdrawal amount over the life of the plan

---

## Tech Stack

* **Backend:** NestJS
* **Frontend (Admin):** Next.js (basic, unstyled)
* **Database:** MongoDB (standalone)
* **ORM:** Mongoose
* **Docker:** Optional (not required)

---

## Core Concepts & Domain Model

### 1. Customers

Represents a user of the system.

**Fields**

* `id`
* `name`
* `email`

A customer can have **one account** and **multiple withdrawal plans**.

---

### 2. Accounts

Represents the customer’s balance from which withdrawals are deducted.

**Key Rules**

* Balance is stored in **integer cents**
* Balance can never go negative
* Withdrawals reduce balance
* Withdrawal is skipped if balance is insufficient

**Why this matters**
This mirrors real financial systems and prevents overdrafts.

---

### 3. Withdrawal Plans

Defines *what* to withdraw and *when*.

**Fields**

* `customerId`
* `totalAmountCents`
* `frequency` (`monthly`, `quarterly`, `semi-annual`, `annual`)
* `startDate`
* `dayOfMonth` (1–28)
* `status` (`active`, `paused`, `completed`)
* `totalRuns`
* `baseAmountCents`
* `remainder`
* `executedRuns`

**Important Design Decisions**

* Plans run **until December 31**
* `totalRuns` is calculated **inclusively**
* `baseAmountCents` is the standard withdrawal
* `remainder` is applied to the **final withdrawal only**

This guarantees:

> **Total withdrawn === plan total amount (exactly)**

---

### 4. Withdrawals

Represents an **immutable ledger record** of a scheduled withdrawal.

**Fields**

* `planId`
* `amountCents`
* `scheduledDate`
* `createdAt`

**Key Constraints**

* One withdrawal per plan per scheduled date
* Enforced via a **unique index** on `(planId, scheduledDate)`

Withdrawals are the **source of truth** for executed runs.

---

### 5. System Date

To simulate time, the system maintains a **controlled system date**.

This allows:

* Jumping forward in time
* Testing scheduler behavior
* Deterministic execution

The scheduler always uses this date instead of real system time.

---

## Scheduler Logic (Core of the System)

The scheduler runs **once per day** (manually triggered via API).

For each active plan:

1. **Check if today is a valid run date**

   * Today ≥ startDate
   * Day of month matches
   * Frequency aligns (monthly / quarterly / etc.)

2. **Ensure idempotency**

   * Skip if a withdrawal already exists for `(planId, today)`

3. **Determine run index**

   * Count existing withdrawals for the plan
   * Withdrawals are the source of truth (not counters)

4. **Calculate withdrawal amount**

   * Normal run → `baseAmountCents`
   * Final run → `baseAmountCents + remainder`

5. **Attempt to deduct account balance**

   * Atomic operation
   * Fails safely if balance is insufficient

6. **Create withdrawal record**

   * Immutable
   * Protected by unique index

7. **Update plan progress**

   * Increment `executedRuns`
   * Mark plan `completed` when all runs are done

---

## Money Accuracy (Critical)

* All money is stored as **integer cents**
* No floating-point math
* Remainder is applied only to the **last withdrawal**

Example:

```
$1,001.00 = 100,100 cents
12 runs

baseAmount = 8,341
remainder = 8

Final withdrawal = 8,349
```

Guarantee:

```
Sum of withdrawals === 100,100 cents
```

---

## Insufficient Balance Behavior (Important)

If the account balance is insufficient for a scheduled withdrawal:

* Withdrawal is **not created**
* Balance is **not modified**
* Plan remains **active**
* Scheduler will retry on future runs

This behavior is **intentional** and mirrors real banking systems.

Example:

* Account balance: 100,000 cents
* Plan total: 100,100 cents
* Final withdrawal fails due to insufficient funds

➡️ Plan remains active until funds are added.

---

## Failure Safety (No Transactions)

MongoDB transactions are not used.

Instead, the system uses:

* Atomic updates (`$inc`, `$gte`)
* Unique indexes
* Compensating actions (credit on failure)

This ensures:

* MongoDB standalone compatibility
* No partial financial state
* Safe retries

---

## API Overview

### Customers

* `POST /customers/create`
* `GET /customers`

### Accounts

* `POST /accounts/create`
* `GET /accounts/:customerId`

### Plans

* `POST /plans/create`
* `GET /plans`
* `POST /plans/:id/pause`
* `POST /plans/:id/resume`

### Withdrawals

* `GET /withdrawals/plan/:planId`

### Scheduler

* `POST /schedular/run`

### System Date

* `POST /system/date`
* `GET /system/date`

---

## How to Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start MongoDB

```bash
mongod
```

### 3. Run backend

```bash
npm run start:dev
```

<!-- ### 4. (Optional) Run frontend

```bash
cd admin
npm install
npm run dev
``` -->

---

## Key Guarantees

✔ Balance never goes negative
✔ No duplicate withdrawals
✔ Exact total withdrawal amount
✔ Scheduler is idempotent
✔ Safe to re-run multiple times
✔ Deterministic time simulation

---

## Design Philosophy

* **Withdrawals are immutable**
* **Money correctness > convenience**
* **Plans describe intent, not guarantees**
* **State transitions are explicit**
* **Simple, readable, and auditable code**

---

## Notes for Reviewers

This system intentionally prioritizes:

* Financial correctness
* Deterministic behavior
* Clear separation of concerns
* Production-grade failure handling

Styling and UI polish were intentionally minimized.

---

## Possible Enhancements (Out of Scope)

* Automatic retries for insufficient funds
* Notifications on failed withdrawals
* Multi-account support
* Currency abstraction
* Transaction support on replica sets

---

## Author

Usama Akram implemented this as ledger-backed scheduler for withdrawal plans as a backend-focused system design and engineering exercise using NestJS and MongoDB.

---

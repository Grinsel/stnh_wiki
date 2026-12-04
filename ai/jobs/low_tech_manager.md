# Supervisor

- **Type:** Job
- **ID:** `low_tech_manager`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_manager](https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_manager)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_low_tech_bureaucrat`
- **File:** `09_first_contact_jobs.txt`

## Description

Our former masters delegated much of their empire's day-to-day administration to indentured assets. The result was a class of highly trained managers.

## Resources

What this job produces and consumes:

- Category: Manager Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +2 Unity
  - +2 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +2, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is Low Tech Start: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `low_tech_bureaucrat = true`
- `RESOURCE1 = true`
- `unity = true`
- `WEIGHT1 = true`
- `0.5 = true`
- `RESOURCE2 = true`
- `trade = true`
- `WEIGHT2 = true`
- `0.5 = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

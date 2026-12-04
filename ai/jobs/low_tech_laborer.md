# Laborer

- **Type:** Job
- **ID:** `low_tech_laborer`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_laborer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_laborer)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_low_tech_laborer`
- **File:** `09_first_contact_jobs.txt`

## Description

As assets they were worked to the bone. With freedom has come renewed purpose, and a vigor that no slave could ever hope to match.

## Resources

What this job produces and consumes:

- Category: Laborer Jobs
- **Produces:**
  - +3 Supplies
  - +1.5 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +1.5, [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +3

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `low_tech_laborer = true`
- `RESOURCE1 = true`
- `consumer_goods = true`
- `WEIGHT1 = true`
- `0.5 = true`
- `RESOURCE2 = true`
- `alloys = true`
- `WEIGHT2 = true`
- `0.5 = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

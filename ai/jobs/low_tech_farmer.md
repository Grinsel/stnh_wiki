# Homesteader

- **Type:** Job
- **ID:** `low_tech_farmer`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_farmer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_farmer)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_low_tech_farmer`
- **File:** `09_first_contact_jobs.txt`

## Description

The agri-worlds of our former masters were scenes of brutal oppression. Now, our homesteaders are free to enjoy the fruits of their labor.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +4 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +4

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

- Base priority: 1
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `low_tech_farmer = true`
- `RESOURCE = true`
- `food = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

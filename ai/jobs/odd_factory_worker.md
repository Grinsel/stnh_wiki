# Odd Factory Worker

- **Type:** Job
- **ID:** `odd_factory_worker`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=odd_factory_worker](https://www.stnewhorizons.org/economy.html?tab=jobs&select=odd_factory_worker)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_odd_factory_worker`
- **File:** `06_event_jobs.txt`

## Description

These workers labor in the ancient and mysterious factory of unknown origin. What could go wrong?

## Resources

What this job produces and consumes:

- Category: Metallurgist Jobs
- **Produces:**
  - +4 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +4

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated

## Possible

Further conditions for a pop to work this job (`possible`):

- Worker Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 999999
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **Less likely (x0.1)** if Can Take Servant Job:
- **Blocked** if
  - **The owner:**
    - Country flag *"odd_factory_pause"* is set

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_odd_factory_worker_add`):

### Deposits (1)

- [Odd Factory](https://www.stnewhorizons.org/ai/deposits/d_odd_factory.md) (`d_odd_factory`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

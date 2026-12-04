# Technician

- **Type:** Job
- **ID:** `technician`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=technician](https://www.stnewhorizons.org/economy.html?tab=jobs&select=technician)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_technician`
- **File:** `STH_jobs.txt`

## Description

Technicians ensure that complex machinery can continue to run.

## Resources

What this job produces and consumes:

- Category: Technician Jobs
- **Produces:**
  - +10 Energy Credits

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +10

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Does not have a drone authority

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `technician = true`
- `RESOURCE = true`
- `energy = true`
- **More likely (x1.2)** if Is Strong Species:
- **More likely (x1.25)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Energy Credits
      - Value: fewer than 10
- **More likely (x1.25)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Energy Credits
      - Value: fewer than 0
- **More likely (x3)** if
  - The planet exists
  - **The planet:**
    - Has Available Jobs: Technician
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Energy Credits
      - Value: fewer than 10

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_technician_add`):

### Deposits (1)

- [Energy Collection Wing](https://www.stnewhorizons.org/ai/deposits/d_helix_energy.md) (`d_helix_energy`): +3 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

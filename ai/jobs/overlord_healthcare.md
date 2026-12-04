# Doctor

- **Type:** Job
- **ID:** `overlord_healthcare`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_healthcare](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_healthcare)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_overlord_healthcare`
- **File:** `08_overlord_jobs.txt`

## Description

The healthcare of a population is in the hands of teams of doctors.

## Resources

What this job produces and consumes:

- Category: Healthcare Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has valid civic: **Pharma State**
  - +4 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +4
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Planet Modifier:**
  - +5% Pop Growth
  - +5% Bonus Pop Growth
  - +0.025 Habitability
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - **Not:** Has valid civic: **Oppressive Autocracy**
  - +500 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x2)** if
  - **The owner:**
    - Has valid civic: **Pharma State**
- **More likely (x1.5)** if
  - **The planet:**
    - Corporate Branch Office: **yes**
    - **Branch Office Owner:**
      - Has valid civic: **Pharma State**
- **Less likely (x0.5)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

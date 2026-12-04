# Treasure Curator

- **Type:** Job
- **ID:** `treasure_gatherer`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=treasure_gatherer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=treasure_gatherer)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_treasure_gatherer`
- **File:** `14_grand_archive_jobs.txt`

## Description

Trained to appraise all manner of rare and valuable goods, they can extract the highest value from treasures found across the galaxy.

## Resources

What this job produces and consumes:

- Category: Treasure Curators
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +10 Energy Credits
  - +4 Minerals
  - +4 Unity
  - +1 Society Research
  - +3 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +10, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +4, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1, [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +3, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Complex Specialist Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `treasure_gatherer = true`
- `RESOURCE1 = true`
- `energy = true`
- `WEIGHT1 = true`
- `1.6 = true`
- `RESOURCE2 = true`
- `minerals = true`
- `WEIGHT2 = true`
- `1.0 = true`
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `treasure_gatherer = true`
- `RESOURCE1 = true`
- `unity = true`
- `WEIGHT1 = true`
- `1 = true`
- `RESOURCE2 = true`
- `society_research = true`
- `WEIGHT2 = true`
- `0.1 = true`
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `treasure_gatherer = true`
- `RESOURCE = true`
- `trade = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

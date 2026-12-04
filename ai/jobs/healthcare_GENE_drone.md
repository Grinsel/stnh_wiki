# Gene Drone

- **Type:** Job
- **ID:** `healthcare_GENE_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_GENE_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_GENE_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_healthcare`
- **File:** `STH_jobs.txt`

## Description

A drone designed to study genetics, the science of genes, heredity, and variation of organisms.

## Resources

What this job produces and consumes:

- Category: Healthcare Jobs
- **Produces:**
  - +3 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +3

## Modifiers

- **Planet Modifier:**
  - +10% Pop Growth
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +300 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Species class is **Non-humanoid**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

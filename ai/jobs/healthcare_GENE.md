# Geneticist

- **Type:** Job
- **ID:** `healthcare_GENE`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_GENE](https://www.stnewhorizons.org/economy.html?tab=jobs&select=healthcare_GENE)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_healthcare`
- **File:** `STH_jobs.txt`

## Description

A biologist who studies genetics, the science of genes, heredity, and variation of organisms.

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
  - +200 Amenities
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

- Medical Job Check Trigger: **yes**
- **Not:** Species class is **Non-humanoid**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **More likely (x3)** if Has trait **Emergency Medical Hologram**
- **More likely (x1.1)** if
  - Has trait **Intelligent** OR Has trait **Logical**
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

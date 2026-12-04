# Criminal

- **Type:** Job
- **ID:** `criminal`
- **Listed in:** [Jobs > criminal](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=criminal](https://www.stnewhorizons.org/economy.html?tab=jobs&select=criminal)

## Info

- **Category:** `criminal`
- **Capped by Modifier:** Yes
- **Icon:** `job_criminal`
- **File:** `00_other_jobs.txt`

## Description

These criminals live outside the bounds of legal society, some by choice and some by circumstance.

## Resources

What this job produces and consumes:

- Category: Criminals

## Modifiers

- **Planet Modifier:**
  - +7.5 Branch Office Criminal Syndicate Value Add
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Corporate Branch Office: **yes**
      - **Branch Office Owner:**
        - **Has Councilor:**
          - Councilor: Syndication Agency Officer
  - +0.25 Branch Office Criminal Syndicate Value Add
  - Mult: Value:Pop Branch Office Councilor Level
  - `TYPE = true`
  - `councilor_criminal_heritage = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **None of the following:**
  - **Has Citizenship Type:**
    - Empire: Owner
    - Type: Servitude
- **The owner:**
  - Is not a Gestalt Consciousness OR Is not an Assimilator

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5
- **Blocked** if Has trait **Ketracel-White Addiction**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

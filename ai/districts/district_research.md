# Education District

- **Type:** District
- **ID:** `district_research`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_research](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_research)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_05_research_districts.txt`

## Description

Many students flock to educational districts, where they can learn from the top minds in their fields, as well as offering a fresh perspective on established research.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
- **Upkeep:**
  - **Trigger:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Is player-controlled
  - +1 Luxuries
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Research Patterns**
  - +1 Physics Research
  - +1 Society Research
  - +1 Engineering Research

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +1, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +1, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1
- **Upkeep:** [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) -1
- **Modifies resources (7):**
  - +4% Output of [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) (`planet_researchers_engineering_research_produces_mult`, planet modifier)
  - -5% Upkeep of [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) (`planet_researchers_engineering_research_upkeep_mult`, planet modifier)
  - +4% Output of [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) (`planet_researchers_physics_research_produces_mult`, planet modifier)
  - -5% Upkeep of [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) (`planet_researchers_physics_research_upkeep_mult`, planet modifier)
  - +4% Output of [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) (`planet_researchers_society_research_produces_mult`, planet modifier)
  - -5% Upkeep of [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) (`planet_researchers_society_research_upkeep_mult`, planet modifier)
  - +5% Output of [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) (`planet_jobs_sr_crew_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +4% Researchers Physics Research Production
  - +4% Researchers Society Research Production
  - +4% Researchers Engineering Research Production
  - -5% Planet Researchers Physics Research Upkeep
  - -5% Planet Researchers Society Research Upkeep
  - -5% Planet Researchers Engineering Research Upkeep
  - +5% Trained Officers Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has researched **Subspace Differential Sensors**
  - **Modifier:**
    - +1% Researchers Physics Research Production
    - +1% Researchers Society Research Production
    - +1% Researchers Engineering Research Production
    - +1% Trained Officers Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has Standard Research District: **yes**
- **Not:** Planet class is **Arkship**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

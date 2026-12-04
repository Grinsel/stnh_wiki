# Research Node

- **Type:** District
- **ID:** `district_research_node`
- **Listed in:** [Districts](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_research_node](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_research_node)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_05_research_districts.txt`

## Description

Calculations and analysis of relevant data passes through these nodes, researching new improvements and advances.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
  - +50 Supplies
- **Upkeep:**
  - +2 Energy Credits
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

- **Produces:** [Engineering Research](../resources/engineering_research.md) (`engineering_research`) +1, [Physics Research](../resources/physics_research.md) (`physics_research`) +1, [Society Research](../resources/society_research.md) (`society_research`) +1
- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -2
- **Modifies resources (3):**
  - +4% Output of [Engineering Research](../resources/engineering_research.md) (`engineering_research`) (`planet_researchers_engineering_research_produces_mult`, planet modifier)
  - +4% Output of [Physics Research](../resources/physics_research.md) (`physics_research`) (`planet_researchers_physics_research_produces_mult`, planet modifier)
  - +4% Output of [Society Research](../resources/society_research.md) (`society_research`) (`planet_researchers_society_research_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +4% Researchers Physics Research Production
  - +4% Researchers Society Research Production
  - +4% Researchers Engineering Research Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has researched **Subspace Differential Sensors**
  - **Modifier:**
    - +1% Researchers Physics Research Production
    - +1% Researchers Society Research Production
    - +1% Researchers Engineering Research Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Has a drone authority

---

[Districts index](index.md) | [All areas](../index.md)

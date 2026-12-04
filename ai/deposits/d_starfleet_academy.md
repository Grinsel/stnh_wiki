# Starfleet Academy

- **Type:** Deposit
- **ID:** `d_starfleet_academy`
- **Listed in:** [Deposits > No category (part 1 of 2)](groups/no-category.part-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_starfleet_academy](https://www.stnewhorizons.org/economy.html?tab=deposits&select=d_starfleet_academy)

## Info

- **Category:** None
- **Null Deposit:** No
- **For Colonizable:** Yes
- **Icon:** `d_starfleet_academy`
- **File:** `sth_deposits.txt`

## Description

Ex astris scientia, From the stars, knowledge, the motto of Starfleet Academy. The main purpose of this department is for the education and training of individuals for service in Starfleet.

## Resources

Production (and cost to clear, for blockers):

- Category: Deposits
- **Produces:**
  - +1 Unity
  - +10 Trained Officers

## Jobs provided (2)

Job slots this deposit adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Head Researcher](../jobs/head_researcher.md) (`head_researcher`): +100 (planet modifier)
- [Academic](../jobs/student.md) (`student`): +500 (planet modifier)

## Resource links

How this deposit appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](../resources/sr_crew.md) (`sr_crew`) +10, [Unity](../resources/unity.md) (`unity`) +1
- **Modifies resources (3):**
  - +2% Output of [Engineering Research](../resources/engineering_research.md) (`engineering_research`) (`planet_buildings_engineering_research_produces_mult`, planet modifier)
  - +2% Output of [Physics Research](../resources/physics_research.md) (`physics_research`) (`planet_buildings_physics_research_produces_mult`, planet modifier)
  - +2% Output of [Society Research](../resources/society_research.md) (`society_research`) (`planet_buildings_society_research_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +2% Buildings Engineering Research Production
  - +2% Buildings Society Research Production
  - +2% Buildings Physics Research Production
  - +100 Head Researcher Jobs
  - +500 Student Jobs

## Drop Weight

How likely the deposit is to be generated (`drop_weight`):

- Base priority: 0

---

[Deposits index](index.md) | [All areas](../index.md)

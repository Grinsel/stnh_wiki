# Embassy Complex

- **Type:** Building
- **ID:** `building_government_1_federation`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_government_1_federation](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_government_1_federation)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `embassy`, `unity`
- **Icon:** `building_embassy_KDF`
- **File:** `STH_buildings.txt`

## Description

Government Facility Every Federation Member sends their ambassadors to the embassy complex, where upon matters that affect the entire Federation can be discussed. This building is equivalent to a level 1 Government Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [The Prime Directive](https://www.stnewhorizons.org/ai/tech/tech_society_the_372.md) (`tech_society_the_372`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Ambassador](https://www.stnewhorizons.org/ai/jobs/ambassador.md) (`ambassador`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Modifies resources (1):**
  - +0.02 Output of [Influence](https://www.stnewhorizons.org/ai/resources/influence.md) (`influence`) (`country_influence_produces_add`, country modifier)

## Modifiers

- **Country Modifier:**
  - +1 Envoys
  - +5% Country Admin Cap Mult
  - +0.02 Influence Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Set variable *"federation_members"* = \[object Object\]
  - **Modifier:**
    - +100 Ambassador Jobs

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
triggered_planet_modifier = {
    potential = {
        exists = owner
        owner = {
            check_variable = {
                which = federation_members
                value >= 1
            }
        }
    }
    modifier = {
        job_ambassador_add = 100
    }
}
```

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has adopted tradition **Tr Federation Adopt**
- The owner exists
- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
- Is the capital world

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

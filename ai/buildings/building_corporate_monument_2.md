# Corporate Site

- **Type:** Building
- **ID:** `building_corporate_monument_2`
- **Listed in:** [Buildings > Unity](groups/unity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_corporate_monument_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_corporate_monument_2)

## Properties

- **Category:** Unity (`unity`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `unity`
- **Icon:** `building_commercial_zone`
- **File:** `STH_buildings.txt`

## Description

Unity Building Large outlets where many corporations have their planetary office are situated within this corporate site, which enjoys low taxation and other perks to attract business. This building is equivalent to a level 2 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Socio-cultural History Preservation](../tech/tech_society_new_worlds_1162.md) (`tech_society_new_worlds_1162`)

## Upgrades To

- [Corporate Forum](building_corporate_monument_3.md) (`building_corporate_monument_3`)

## Upgraded from

- [Corporate Monument](building_corporate_monument_1.md) (`building_corporate_monument_1`)

## Upgrade chain (4 levels)

1. [Corporate Monument](building_corporate_monument_1.md) (`building_corporate_monument_1`)
2. [Corporate Site](building_corporate_monument_2.md) (`building_corporate_monument_2`) (this building)
3. [Corporate Forum](building_corporate_monument_3.md) (`building_corporate_monument_3`)
4. [Corporate Nexus](building_corporate_monument_4.md) (`building_corporate_monument_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2.5 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
  - +2 Unity
  - Multiplier: Owner.Trigger:Num Ascension Perks

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Manager](../jobs/manager.md) (`manager`): +300 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](../resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -2.5

## Modifiers

- **Planet Modifier:**
  - +300 Manager Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"ferengi_alliance"* is set

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having a level 3 capital facility to support it.: **yes**

---

[Buildings index](index.md) | [All areas](../index.md)

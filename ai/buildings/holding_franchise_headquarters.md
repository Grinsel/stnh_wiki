# Franchise Headquarters

- **Type:** Building
- **ID:** `holding_franchise_headquarters`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_franchise_headquarters](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_franchise_headquarters)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_franchise_headquarters`
- **File:** `STH_overlord_holdings.txt`

## Description

These offices allow Corporate Management to realign the Subsidiary's interests with that of their Overlord through mandatory planet-wide training and team-building exercises.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits
- **Produces:**
  - +3 Latinum

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Overlord Manager](https://www.stnewhorizons.org/ai/jobs/overlord_manager.md) (`overlord_manager`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Latinum](https://www.stnewhorizons.org/ai/resources/sr_latinum.md) (`sr_latinum`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2
- **Modifies resources (1):**
  - +15% Output of [Latinum](https://www.stnewhorizons.org/ai/resources/sr_latinum.md) (`sr_latinum`) (`country_sr_latinum_produces_mult`, country modifier)

## Modifiers

- **Planet Modifier:**
  - -2 Monthly Loyalty
  - +200 Overlord Manager Jobs
- **Country Modifier:**
  - +15% Latinum Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The owner -> The overlord:**
      - Has **Fanatic Spiritualist** ethic
  - +100% Pop Ethic Spiritualist Attraction Mult

## Potential

Conditions for the building to appear in the build list (`potential`):

- **The owner -> The overlord:**
  - Is a Megacorp

## Allow

Conditions that must be met to build it (`allow`):

- **The planet:**
  - Corporate Branch Office: Owner.Overlord

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Allow, failure text: "Requires a \[owner.overlord.GetName\] Branch Office." (`no_branch_office`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

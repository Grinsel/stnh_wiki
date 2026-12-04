# Tax Collectors Office

- **Type:** Building
- **ID:** `holding_tax_collectors`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_tax_collectors](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_tax_collectors)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `holding_franchise_headquarters`
- **File:** `STH_overlord_holdings.txt`

## Description

Overlord Building Ensuring a subject's profits are properly taxed is important work. The Overlord's cut of the profit is essential. This building is equivalent to a level 1 Overlord Building.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Tax Collector](https://www.stnewhorizons.org/ai/jobs/overlord_tax_collector.md) (`overlord_tax_collector`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -0.5 Monthly Loyalty
  - +200 Overlord Tax Collector Jobs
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

# Affluence Center

- **Type:** Building
- **ID:** `building_affluence_center`
- **Listed in:** [Buildings > Manufacturing](https://www.stnewhorizons.org/ai/buildings/groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_affluence_center](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_affluence_center)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fallen_empire`
- **Icon:** `building_hyper_entertainment_forum`
- **File:** `13_fallen_empire_buildings.txt`

## Description

This center effortlessly materializes the most outlandish desires at a moment's notice.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Upkeep:**
  - +25 Minerals
  - +10 Energy Credits
- **Produces:**
  - +60 Supplies

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Artisan](https://www.stnewhorizons.org/ai/jobs/artisan.md) (`artisan`): +500 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +60
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -10, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -25

## Modifiers

- **Planet Modifier:**
  - +500 Artisan Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **Any one of:**
  - **The owner:**
    - Is Sth Fallen Empire: **yes**
  - **The owner:**
    - Set variable *"affluence_center_build_count"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    exists = owner
    OR = {
        owner = {
            is_sth_fallen_empire = yes
        }
        owner = {
            check_variable = {
                which = affluence_center_build_count
                value >= 1
            }
        }
    }
    fail_text = ancrel.10004.failtext
}
```

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Potential, failure text: "Requires schematics acquired from Arcane Deciphering" (`ancrel.10004.failtext`)

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

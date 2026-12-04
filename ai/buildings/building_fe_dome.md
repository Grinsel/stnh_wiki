# Empyrean Dome

- **Type:** Building
- **ID:** `building_fe_dome`
- **Listed in:** [Buildings > Amenity](https://www.stnewhorizons.org/ai/buildings/groups/amenity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_fe_dome](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_fe_dome)

## Properties

- **Category:** Amenity (`amenity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fallen_empire`
- **Icon:** `building_paradise_dome`
- **File:** `13_fallen_empire_buildings.txt`

## Description

Suspended by gravimetric nullification, these domes transcend physical limitations, while advanced life support systems seamlessly cater to inhabitants' needs.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Upkeep:**
  - +10 Energy Credits

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -10

## Modifiers

- **Planet Modifier:**
  - +1800 Housing
  - +3000 Amenities

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **Any one of:**
  - **The owner:**
    - Is Sth Fallen Empire: **yes**
  - **The owner:**
    - Set variable *"skydome_build_count"* = \[object Object\]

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
                which = skydome_build_count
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

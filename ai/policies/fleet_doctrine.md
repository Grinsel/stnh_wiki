# Fleet Doctrine

- **Type:** Policy
- **ID:** `fleet_doctrine`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=fleet_doctrine](https://www.stnewhorizons.org/governments.html?tab=policies&select=fleet_doctrine)

## Properties

- **Options:** 6
- **File:** `06_policies_fleets_and_starbases.txt`
- **Name key:** `policy_fleet_doctrine`

## Description

Determine the tactical roles your fleet is designed to fill. Affects automated ship designs and the auto-complete function in the ship designer. Changing policies in this category will force an update of all auto-designed ships and starbases.

(Text from localisation key `policy_fleet_doctrine_desc`; the interactive page looks up `fleet_doctrine_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country type is **Fail text**

## Options (6)

Exactly one option of a policy is active at a time.

### Option 1: Spearhead Doctrine

- **Option ID:** `spearhead_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_spearhead`

Description (not shown on the interactive page):

Automated ship designs close to point-blank range, the vanguard pressing a close-quarters attack while the main body provides direct fire support.

No modifiers listed.

#### AI weight of Spearhead Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_spearhead"* is set

### Option 2: Battle Line Doctrine

- **Option ID:** `battleline_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_battleline`

Description (not shown on the interactive page):

Automated ship designs form a battle line for sustained mid-range fire, a flexible all-purpose formation.

No modifiers listed.

#### AI weight of Battle Line Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_battleline"* is set

### Option 3: Barrage Doctrine

- **Option ID:** `barrage_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_barrage`

Description (not shown on the interactive page):

Automated ship designs stand off to deliver long-range bombardment, with a screen shielding the firing line.

No modifiers listed.

#### AI weight of Barrage Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_barrage"* is set

### Option 4: Strike Wing Doctrine

- **Option ID:** `strike_wing_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_strike_wing`

Description (not shown on the interactive page):

Automated ship designs launch strike craft in waves, with a screen guarding the formation.

No modifiers listed.

#### AI weight of Strike Wing Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_strike_wing"* is set

### Option 5: Ambush Doctrine

- **Option ID:** `ambush_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_ambush`

Description (not shown on the interactive page):

Automated ship designs strike from concealment, leading with a heavy opening salvo backed by long-range fire.

No modifiers listed.

#### AI weight of Ambush Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_ambush"* is set

### Option 6: Phalanx Doctrine

- **Option ID:** `phalanx_fleet_doctrine`
- **Policy flags:** `fleet_doctrine_phalanx`

Description (not shown on the interactive page):

Automated ship designs hold a resilient defensive screen backed by supporting fire, prevailing through attrition.

No modifiers listed.

#### AI weight of Phalanx Doctrine

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x10)** if Country flag *"preferred_fleet_doctrine_phalanx"* is set

## Set flags

- preferred_fleet_doctrine_ambush
- preferred_fleet_doctrine_barrage
- preferred_fleet_doctrine_battleline
- preferred_fleet_doctrine_phalanx
- preferred_fleet_doctrine_spearhead
- preferred_fleet_doctrine_strike_wing

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

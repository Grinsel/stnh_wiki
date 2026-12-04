# Pre-FTL Interference

- **Type:** Policy
- **ID:** `interference`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=interference](https://www.stnewhorizons.org/governments.html?tab=policies&select=interference)

## Properties

- **Options:** 4
- **File:** `00_policies.txt`
- **Name key:** `policy_interference`

## Description

We can set policies regulating our interactions with pre-FTL empires.

(Text from localisation key `policy_interference_desc`; the interactive page looks up `interference_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is a normal country OR Has Met Primitives: OR Is an Assimilator empire OR Country type is **Ufp Member World**

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Non-Interference

- **Option ID:** `interference_not_allowed`
- **Policy flags:** `interference_not_allowed`

Description (not shown on the interactive page):

It is not our place to influence the development of another society. Watch, but do not interfere. - Pre-FTL civilizations may only be passively observed - Cannot target Pre-FTL Civilizations with Espionage operations - Cannot reveal our presence to Pre-FTL Civilizations - Cannot invade Pre-FTL Civilizations

No modifiers listed.

### Option 2: Subtle Interference

- **Option ID:** `interference_subtle`
- **Policy flags:** `interference_subtle`

Description (not shown on the interactive page):

We can nudge their development in the right direction, but our touch must remain subtle. - Pre-FTL civilizations may only be passively observed - Can target Pre-FTL Civilizations with certain Espionage operations - Can only reveal our presence to Pre-FTL Civilizations with High Awareness - Cannot invade Pre-FTL Civilizations

No modifiers listed.

#### AI weight of Subtle Interference

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Infiltrator
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **Not:** Has Ai Personality Behaviour: Infiltrator

### Option 3: Active Interference

- **Option ID:** `interference_active`
- **Policy flags:** `interference_active`

Description (not shown on the interactive page):

To unlock the secrets of the universe, any subject of interest must be made freely available for study. - Pre-FTL civilizations may be passively observed or actively studied - Can target Pre-FTL Civilizations with all Espionage operations - Can reveal our presence to Pre-FTL Civilizations - Cannot invade Pre-FTL Civilizations

No modifiers listed.

#### AI weight of Active Interference

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if
  - Has Valid Ai Personality: **yes**
  - Has Ai Personality Behaviour: Infiltrator OR Has Ai Personality Behaviour: Dominator
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Infiltrator
    - Has Ai Personality Behaviour: Dominator

### Option 4: Aggressive Interference

- **Option ID:** `interference_aggressive`
- **Policy flags:** `interference_aggressive`

Description (not shown on the interactive page):

The strong hold dominion over the weak. The fate of less developed societies is ours to command. - Pre-FTL civilizations are subject to active study and Aggressive Observation - Can target Pre-FTL Civilizations with certain Espionage operations - Can reveal our presence to Pre-FTL Civilizations - Can invade Pre-FTL Civilizations

No modifiers listed.

#### AI weight of Aggressive Interference

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x3)** if
  - Has Valid Ai Personality: **yes**
  - Has Ai Personality Behaviour: Infiltrator OR Has Ai Personality Behaviour: Dominator
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Infiltrator
    - Has Ai Personality Behaviour: Dominator
- **Blocked** if
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic

## Set flags

- encountered_first_primitive

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

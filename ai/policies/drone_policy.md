# Production Policy

- **Type:** Policy
- **ID:** `drone_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=drone_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=drone_policy)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_drone_policy`

## Description

The synaptic capabilities of our vast Mind are immense, but not limitless. We must decide where to best put these cerebral resources to use.

(Text from localisation key `policy_drone_policy_desc`; the interactive page looks up `drone_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has **Gestalt Consciousness** ethic

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Balanced Production

- **Option ID:** `drone_policy_balanced`

Description (not shown on the interactive page):

The Mind dedicates itself equally to the production of raw resources and finished goods. No bonuses or penalties to resource production.

No modifiers listed.

#### AI weight of Balanced Production

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 2: Extraction Focus

- **Option ID:** `drone_policy_worker`

Description (not shown on the interactive page):

The Menial Drones that extract raw resources are given priority by the Mind, becoming more productive at the expense of the Complex Drones.

#### Modifiers of Extraction Focus

Effects while this option is active:

- **Modifier:**
  - +20% Simple Drone Production
  - -20% Complex Drone Production

#### AI weight of Extraction Focus

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

### Option 3: Manufacturing Focus

- **Option ID:** `drone_policy_thinker`

Description (not shown on the interactive page):

The Complex Drones that manufacture finished goods are given priority by the Mind, becoming more productive at the expense of the Menial Drones.

#### Modifiers of Manufacturing Focus

Effects while this option is active:

- **Modifier:**
  - -20% Simple Drone Production
  - +20% Complex Drone Production

#### AI weight of Manufacturing Focus

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

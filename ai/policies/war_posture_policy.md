# War Posture Policy

- **Type:** Policy
- **ID:** `war_posture_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=war_posture_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=war_posture_policy)

## Properties

- **Options:** 4
- **File:** `STH_policies.txt`
- **Name key:** `policy_war_posture_policy`

## Description

This Policy defines our empires stance during war time.

## Potential

Conditions for this policy to exist for an empire (potential):

- The owner exists
- **The owner:**
  - Is a normal country
  - Is not an Assimilator
  - Is Undine Empire: **no**

## Allow

Conditions to change this policy (allow; not shown on the interactive page):

- *Always*

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: No Stance

- **Option ID:** `policy_war_posture_normal`

Description (not shown on the interactive page):

No stance is taking during war.

No modifiers listed.

#### Potential of No Stance

Conditions for this option to be available (potential; not shown on the interactive page):

- *Always*

#### AI weight of No Stance

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10

### Option 2: Emergency War time Powers

- **Option ID:** `policy_war_posture_emergency_powers`
- **Policy flags:** `war_posture_policy_emergency_powers`

Description (not shown on the interactive page):

Grant Emergency Powers to the governing body to handle the war time situation.

#### Modifiers of Emergency War time Powers

Effects while this option is active:

- **Modifier:**
  - +5 Stability
  - -10 Crime
  - +90% War Exhaustion
  - -5% Unity Production

#### Potential of Emergency War time Powers

Conditions for this option to be available (potential; not shown on the interactive page):

- **The owner:**
  - Is at war

#### AI weight of Emergency War time Powers

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 5
- **More likely (x2)** if
  - **The owner:**
    - Has **Authoritarian** ethic
- **Less likely (x0.5)** if
  - **The owner:**
    - Has **Egalitarian** ethic

### Option 3: Full Mobilisation

- **Option ID:** `policy_war_posture_total_mobilisation`
- **Policy flags:** `war_posture_policy_total_mobilisation`

Description (not shown on the interactive page):

Full mobilisation of our war time efforts.

#### Modifiers of Full Mobilisation

Effects while this option is active:

- **Modifier:**
  - +10% Shipclass Military Build Speed
  - -5% Shipyard Build Cost
  - +5% Planet Districts Consumer Goods Upkeep

#### Potential of Full Mobilisation

Conditions for this option to be available (potential; not shown on the interactive page):

- **The owner:**
  - Is at war

#### AI weight of Full Mobilisation

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 4
- **More likely (x2)** if
  - **The owner:**
    - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Option 4: Seek Peace

- **Option ID:** `policy_war_posture_seek_peace`
- **Policy flags:** `war_posture_policy_seek_peace`

Description (not shown on the interactive page):

We will aim to seak a peaceful resolution.

#### Modifiers of Seek Peace

Effects while this option is active:

- **Modifier:**
  - +90% War Exhaustion
  - -5% Unity Production
  - -5% Influence Production

#### Potential of Seek Peace

Conditions for this option to be available (potential; not shown on the interactive page):

- **The owner:**
  - Is at war

#### AI weight of Seek Peace

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1
- **More likely (x3)** if
  - **The owner:**
    - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Anti-Borg Combat Policy

- **Type:** Policy
- **ID:** `anti_borg_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=anti_borg_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=anti_borg_policy)

## Properties

- **Options:** 4
- **File:** `STH_policies.txt`
- **Name key:** `policy_anti_borg_policy`

## Description

This policy dictates our empire's investment into anti-Borg tactics and technologies. Greater investment comes at the cost of our standard research efforts.

(Text from localisation key `policy_anti_borg_policy_desc`; the interactive page looks up `anti_borg_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is not an Assimilator
- Country flag *"previous_borg_victim"* is set OR Country flag *"faced_borg_adaptation"* is set

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: None

- **Option ID:** `policy_anti_borg_none`
- **Policy flags:** `anti_borg_none`

Description (not shown on the interactive page):

We will not have access to any Anti-Borg Edicts while this policy is in effect.

No modifiers listed.

### Option 2: Minimal

- **Option ID:** `policy_anti_borg_1`
- **Policy flags:** `anti_borg_1`

Description (not shown on the interactive page):

We may enact a maximum of 1 Anti-Borg Edict while this policy is in effect.

#### Modifiers of Minimal

Effects while this option is active:

- **Modifier:**
  - -1% Research Speed

### Option 3: Moderate

- **Option ID:** `policy_anti_borg_2`
- **Policy flags:** `anti_borg_2`

Description (not shown on the interactive page):

We may enact a maximum of 2 Anti-Borg Edicts while this policy is in effect, and the Influence cost of each is slightly reduced.

#### Modifiers of Moderate

Effects while this option is active:

- **Modifier:**
  - -2% Research Speed

### Option 4: Aggressive

- **Option ID:** `policy_anti_borg_3`
- **Policy flags:** `anti_borg_3`

Description (not shown on the interactive page):

We may enact all 3 Anti-Borg Edicts while this policy is in effect, and the Influence cost of each is significantly reduced.

#### Modifiers of Aggressive

Effects while this option is active:

- **Modifier:**
  - -5% Research Speed

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

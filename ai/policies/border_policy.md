# Initial Border Status

- **Type:** Policy
- **ID:** `border_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=border_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=border_policy)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_border_policy`

## Description

The borders of our empire represent our very grasp on the galaxy itself. We must decide if they are to be open and welcoming or shut and guarded to other civilizations we might encounter.

(Text from localisation key `policy_border_policy_desc`; the interactive page looks up `border_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is Nomadic: **no**

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Open

- **Option ID:** `border_policy_open`
- **Policy flags:** `border_policy_open`

Description (not shown on the interactive page):

Isolation invites suspicion, and suspicion invites conflict. Let us show our neighbors that we have nothing to hide. Borders will be open to other empires by default.

No modifiers listed.

#### AI weight of Open

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 100`
- **Blocked** if
  - **Not:** Country type is **Neutral Zone**

### Option 2: Closed

- **Option ID:** `border_policy_closed`
- **Policy flags:** `border_policy_closed`

Description (not shown on the interactive page):

The borders of our empire must be well guarded, lest we fall victim to insidious influences. Only those who have proven themselves worthy may enter our space. Borders will be closed to other empires by default.

No modifiers listed.

#### AI weight of Closed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Isolationist
    - Has Ai Personality Behaviour: Attack Neutrals
- **Blocked** if
  - Has Valid Ai Personality: **no**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

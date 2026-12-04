# Robotic Workers

- **Type:** Policy
- **ID:** `robot_pop_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=robot_pop_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=robot_pop_policy)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_robot_pop_policy`

## Description

The mere concept of autonomous robots leads to the idea that workers of our species may one day be supplanted and perhaps, in time, surpassed. We must decide our stance on such large-scale automation.

(Text from localisation key `policy_robot_pop_policy_desc`; the interactive page looks up `robot_pop_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **None of these:**
  - Has **Gestalt Consciousness** ethic

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Outlawed

- **Option ID:** `robot_pops_outlawed`
- **Policy flags:** `robots_outlawed`

Description (not shown on the interactive page):

Robotic automatons are a threat to not only our people's livelihoods, but to the very fabric of society itself. We must not allow ourselves to be made obsolete. Robotic Pops and Armies will automatically be disassembled.

No modifiers listed.

#### AI weight of Outlawed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **Blocked** if
  - Has **Materialist** ethic OR Has **Fanatic Materialist** ethic
- **More likely (x10)** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Robot Exploiter
    - Has Ai Personality Behaviour: Robot Liberator

### Option 2: Allowed

- **Option ID:** `robot_pops_allowed`
- **Policy flags:** `robots_allowed`

Description (not shown on the interactive page):

The benefits of automation are obvious and immense. For the future of our people, we cannot afford to ignore the opportunities presented to us by technology.

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 2`

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

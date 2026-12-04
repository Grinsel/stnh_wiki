# Genome Tailoring

- **Type:** Policy
- **ID:** `homogenous_class`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=homogenous_class](https://www.stnewhorizons.org/governments.html?tab=policies&select=homogenous_class)

## Properties

- **Options:** 3
- **File:** `03_policies_biogenesis.txt`
- **Name key:** `policy_homogenous_class`

## Description

Careful tailoring of the base genome used to maintain the clones of our leaders allows for the optimization of a select cadre.

(Text from localisation key `policy_homogenous_class_desc`; the interactive page looks up `homogenous_class_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is Dictatorial Authority: **yes**
- Is Cloning Authority: **yes**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Scientific Codex

- **Option ID:** `homogenous_class_scientists`
- **Policy flags:** `homogenous_class_scientists`

Description (not shown on the interactive page):

Effects for Backup Clones of Scientists: $t$- Society Research Upkeep: +$@homogenous_clone_upkeep|0$ $TABBED_NEW_LINE$- Have reduced \['concept_clone_leader_degradation', Degradation\]

#### Modifiers of Scientific Codex

Effects while this option is active:

- **Modifier:**
  - +0.15 Scientist Exp Gain

#### AI weight of Scientific Codex

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1
- **More likely (x5)** if Government Prefers Scientists:
- **More likely (x5)** if
  - ruler exists
  - **Ruler:**
    - Leader Class: Scientist

### Option 2: Administrative Records

- **Option ID:** `homogenous_class_officials`
- **Policy flags:** `homogenous_class_officials`

Description (not shown on the interactive page):

Effects for Backup Clones of Officials: $t$- Society Research Upkeep: +$@homogenous_clone_upkeep|0$ $TABBED_NEW_LINE$- Have reduced \['concept_clone_leader_degradation', Degradation\]

#### Modifiers of Administrative Records

Effects while this option is active:

- **Modifier:**
  - +0.15 Official Exp Gain

#### AI weight of Administrative Records

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1
- **More likely (x5)** if Government Prefers Officials:
- **More likely (x5)** if
  - ruler exists
  - **Ruler:**
    - Leader Class: Official

### Option 3: Martial Protocol

- **Option ID:** `homogenous_class_commanders`
- **Policy flags:** `homogenous_class_commanders`

Description (not shown on the interactive page):

Effects for Backup Clones of Commanders: $t$- Society Research Upkeep: +$@homogenous_clone_upkeep|0$ $TABBED_NEW_LINE$- Have reduced \['concept_clone_leader_degradation', Degradation\]

#### Modifiers of Martial Protocol

Effects while this option is active:

- **Modifier:**
  - +0.15 Commander Exp Gain

#### AI weight of Martial Protocol

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1
- **More likely (x5)** if Government Prefers Commanders:
- **More likely (x5)** if
  - ruler exists
  - **Ruler:**
    - Leader Class: Commander

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

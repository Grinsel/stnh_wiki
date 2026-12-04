# Counter-Espionage

- **Type:** Policy
- **ID:** `counter_espionage_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=counter_espionage_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=counter_espionage_policy)

## Properties

- **Options:** 3
- **File:** `STH_policies.txt`
- **Name key:** `policy_counter_espionage_policy`

## Description

Espionage is an unavoidable aspect of interstellar relations. Resources can be expended to limit the effectiveness of hostile actions, but the social cost can be high.

(Text from localisation key `policy_counter_espionage_policy_desc`; the interactive page looks up `counter_espionage_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country flag *"espionageDetected"* is set

## Allow

Conditions to change this policy (allow; not shown on the interactive page):

- Country flag *"espionageDetected"* is set

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Minimal Security Checks

- **Option ID:** `counter_espionage_1`
- **Policy flags:** `counter_espionage_1`

Description (not shown on the interactive page):

Minimal security checks on our populace.

#### Modifiers of Minimal Security Checks

Effects while this option is active:

- **Modifier:**
  - +1 Intel Encryption
  - +1 Espionage Hostile Operation Difficulty Add
  - +10% Espionage Hostile Operation Cost

### Option 2: Moderate Security Checks

- **Option ID:** `counter_espionage_2`
- **Policy flags:** `counter_espionage_2`

Description (not shown on the interactive page):

Moderate security checks on our populace, balancing disrupting lives with internal security.

#### Modifiers of Moderate Security Checks

Effects while this option is active:

- **Modifier:**
  - +5 Stability
  - -5 Crime
  - -2% Energy Production
  - +2 Intel Encryption
  - +2 Espionage Hostile Operation Difficulty Add
  - +25% Espionage Hostile Operation Cost

### Option 3: Maximum Security Checks

- **Option ID:** `counter_espionage_3`
- **Policy flags:** `counter_espionage_3`

Description (not shown on the interactive page):

Maximum security checks on our populace, offering the most protection but also disrupting lives.

#### Modifiers of Maximum Security Checks

Effects while this option is active:

- **Modifier:**
  - +10 Stability
  - -10 Crime
  - -5% Energy Production
  - +3 Intel Encryption
  - +3 Espionage Hostile Operation Difficulty Add
  - +40% Espionage Hostile Operation Cost

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Internal Security Policy

- **Type:** Policy
- **ID:** `internal_security_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=internal_security_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=internal_security_policy)

## Properties

- **Options:** 3
- **File:** `STH_policies.txt`
- **Name key:** `policy_internal_security_policy`

## Description

Our internal security services work hard to prevent outside threats from harming our state.

(Text from localisation key `policy_internal_security_policy_desc`; the interactive page looks up `internal_security_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has Advanced Espionage: **no**

## Allow

Conditions to change this policy (allow; not shown on the interactive page):

- Has researched **Improved Encryption Protocols**

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Low Internal Security

- **Option ID:** `internal_security_1`
- **Policy flags:** `internal_security_1`

Description (not shown on the interactive page):

Low funding and focus on preventing external threats.

#### Modifiers of Low Internal Security

Effects while this option is active:

- **Modifier:**
  - +1 Intel Encryption
  - +1 Espionage Hostile Operation Difficulty Add
  - +10% Espionage Hostile Operation Cost

### Option 2: Moderate Internal Security

- **Option ID:** `internal_security_2`
- **Policy flags:** `internal_security_2`

Description (not shown on the interactive page):

Moderate funding and focus on preventing external threats.

#### Modifiers of Moderate Internal Security

Effects while this option is active:

- **Modifier:**
  - +5 Stability
  - -5 Crime
  - -2% Energy Production
  - -5% Counter Intel Gain Speed
  - +2 Intel Encryption
  - +2 Espionage Hostile Operation Difficulty Add
  - +25% Espionage Hostile Operation Cost

### Option 3: Heavy surveillance

- **Option ID:** `internal_security_3`
- **Policy flags:** `internal_security_3`

Description (not shown on the interactive page):

Heavy surveillance and checks for external threats that impact on the liberties of the population.

#### Modifiers of Heavy surveillance

Effects while this option is active:

- **Modifier:**
  - +10 Stability
  - -10 Crime
  - -5% Energy Production
  - -10% Counter Intel Gain Speed
  - +3 Intel Encryption
  - +3 Espionage Hostile Operation Difficulty Add
  - +40% Espionage Hostile Operation Cost
  - -0.05 Happiness

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Improved Encryption Protocols](https://www.stnewhorizons.org/ai/tech/tech_espionage_encrypt_2.md) (`tech_espionage_encrypt_2`) - in: allow

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

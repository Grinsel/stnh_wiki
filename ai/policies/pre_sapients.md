# Pre-Sapients

- **Type:** Policy
- **ID:** `pre_sapients`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=pre_sapients](https://www.stnewhorizons.org/governments.html?tab=policies&select=pre_sapients)

## Properties

- **Options:** 4
- **File:** `00_policies.txt`
- **Name key:** `policy_pre_sapients`

## Description

We can decide whether or not we want pre-sapient species living on our colonies.

(Text from localisation key `policy_pre_sapients_desc`; the interactive page looks up `pre_sapients_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Any one of:**
  - Has **Merged Awareness** ethic
  - Country flag *"found_presapients"* is set
  - **Any Planet Within Border:**
    - **Any Owned Pop Group:**
      - Is not sapient

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Protected

- **Option ID:** `pre_sapients_protect`
- **Policy flags:** `pre_sapients_protect`

Description (not shown on the interactive page):

Though still only simple animals, these beings are no less than what we ourselves once were. We should ensure their preservation. Pre-sapients cannot be selectively purged, and planets containing pre-sapients cannot be terraformed. Alien Zoos may be constructed on planets with pre-sapients. Changing away from this policy will remove any Alien Zoos on planets without an Isolated Valley deposit or any livestock present!

No modifiers listed.

#### Potential of Protected

Conditions for this option to be available (potential; not shown on the interactive page):

- **None of these:**
  - Has valid civic: **Determined Exterminator**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**
- Is not an Assimilator

#### AI weight of Protected

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if Values Others:

### Option 2: Tolerated

- **Option ID:** `pre_sapients_allow`
- **Policy flags:** `pre_sapients_allow`

Description (not shown on the interactive page):

Intelligent animals are still just animals. They can safely be ignored.

No modifiers listed.

#### Potential of Tolerated

Conditions for this option to be available (potential; not shown on the interactive page):

- Country flag *"the_dominion"* is set
- **None of these:**
  - Has valid civic: **Determined Exterminator**
  - Has valid civic: **Devouring Swarm**
  - Has valid civic: **Fanatic Purifiers**
- Is not an Assimilator

#### AI weight of Tolerated

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`
- **More likely (x100)** if Species class is **Morphogenic**

### Option 3: Hunted

- **Option ID:** `pre_sapients_eat`
- **Policy flags:** `pre_sapients_eat`

Description (not shown on the interactive page):

An animal without sapience can hardly be considered to be part of our empire, but perhaps they can help our growth in other ways... Pre-sapients living on our colonies will be used for food, slowly depleting their population.

No modifiers listed.

#### Potential of Hunted

Conditions for this option to be available (potential; not shown on the interactive page):

- *Never*

#### AI weight of Hunted

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - **Not:** Has authority type **Hive Mind**

### Option 4: Extermination

- **Option ID:** `pre_sapients_purge`
- **Policy flags:** `pre_sapients_purge`

Description (not shown on the interactive page):

All rights spring from the capacity for reason. An animal is just an animal, and an animal that stands in our way is just a pest. Pre-sapients living on our colonies will be purged

No modifiers listed.

#### AI weight of Extermination

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`
- **Blocked** if
  - Is a normal country
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - **All of:**
      - Has authority type **Machine Intelligence**
      - **None of these:**
        - Has valid civic: **Rogue Servitor**
        - Has valid civic: **Driven Assimilator**

## Mentioned in this entry (7)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (5)

- [Determined Exterminator](https://www.stnewhorizons.org/ai/civics/civic_machine_terminator.md) (`civic_machine_terminator`) - in: policy options
- [Devouring Swarm](https://www.stnewhorizons.org/ai/civics/civic_hive_devouring_swarm.md) (`civic_hive_devouring_swarm`) - in: policy options
- [Driven Assimilator](https://www.stnewhorizons.org/ai/civics/civic_machine_assimilator.md) (`civic_machine_assimilator`) - in: policy options
- [Fanatic Purifiers](https://www.stnewhorizons.org/ai/civics/civic_fanatic_purifiers.md) (`civic_fanatic_purifiers`) - in: policy options
- [Rogue Servitor](https://www.stnewhorizons.org/ai/civics/civic_machine_servitor.md) (`civic_machine_servitor`) - in: policy options

### Authorities (2)

- [Hive Mind](https://www.stnewhorizons.org/ai/authorities/auth_hive_mind.md) (`auth_hive_mind`) - in: policy options
- [Machine Intelligence](https://www.stnewhorizons.org/ai/authorities/auth_machine_intelligence.md) (`auth_machine_intelligence`) - in: policy options

## Set flags

- found_presapients

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

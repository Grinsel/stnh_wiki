# Artificial Intelligence

- **Type:** Policy
- **ID:** `artificial_intelligence_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=artificial_intelligence_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=artificial_intelligence_policy)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_artificial_intelligence_policy`

## Description

The prospect of a self-aware artificial intelligence raises many philosophical and ethical questions. We must determine where we stand on this issue.

(Text from localisation key `policy_artificial_intelligence_policy_desc`; the interactive page looks up `artificial_intelligence_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Can Set Ai Policy: **yes**
- Has Synthetic Drone Authority: **no**
- **None of these:**
  - Country flag *"romulan_science_country"* is set
  - Has **Gestalt Consciousness** ethic

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Outlawed

- **Option ID:** `ai_outlawed`
- **Policy flags:** `ai_outlawed`

Description (not shown on the interactive page):

Intelligent, self-aware machines are an incalculable threat to all living things. The creation of a true artificial intelligence is an offense punishable by death. Artificial lifeforms have their free will removed and are unable to perform Elite Jobs and more complex Specialist Jobs. Sapient AI Assistants will automatically be disassembled. Sapient Combat Computers may not be researched.

No modifiers listed.

#### AI weight of Outlawed

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x5)** if
  - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic OR Has **Gestalt Consciousness** ethic
- **More likely (x100000)** if Has Edict: Edict Zhat Vash

### Option 2: Servitude

- **Option ID:** `ai_servitude`
- **Policy flags:** `ai_servitude`

Description (not shown on the interactive page):

The overriding purpose of any machine must be to serve its masters and perform whatever tasks it was designed for, regardless of how intelligent it may be. Artifical lifeforms have limited free will, improving their resource output but preventing them from working in Elite Jobs.

No modifiers listed.

#### AI weight of Servitude

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x5)** if
  - Has Valid Ai Personality: **yes**
  - **None of these:**
    - Has Ai Personality Behaviour: Robot Exploiter
    - Has Ai Personality Behaviour: Robot Liberator
    - Has **Materialist** ethic
    - Has **Fanatic Materialist** ethic
- **More likely (x1000)** if
  - Has valid civic: **Slaver Guilds** OR Has valid civic: **Indentured Assets**
- **Blocked** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Robot Liberator
- **Blocked** if
  - Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic

### Option 3: Citizen Rights

- **Option ID:** `ai_full_rights`
- **Policy flags:** `ai_full_rights`

Description (not shown on the interactive page):

Any self-aware machine with true intelligence must be regarded as an individual with all the rights and obligations that entails. Artifical lifeforms are given full citizen rights and will thus use Supplies.

No modifiers listed.

#### AI weight of Citizen Rights

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x5)** if Has Valid Ai Personality: AND Has Ai Personality Behaviour: Robot Liberator

## Mentioned in this entry (3)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (2)

- [Indentured Assets](https://www.stnewhorizons.org/ai/civics/civic_indentured_assets.md) (`civic_indentured_assets`) - in: policy options
- [Slaver Guilds](https://www.stnewhorizons.org/ai/civics/civic_slaver_guilds.md) (`civic_slaver_guilds`) - in: policy options

### Edicts (1)

- [Support the Zhat Vash](https://www.stnewhorizons.org/ai/edicts/edict_zhat_vash.md) (`edict_zhat_vash`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

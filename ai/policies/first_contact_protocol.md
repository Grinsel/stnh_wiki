# First Contact Protocol

- **Type:** Policy
- **ID:** `first_contact_protocol`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=first_contact_protocol](https://www.stnewhorizons.org/governments.html?tab=policies&select=first_contact_protocol)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_first_contact_protocol`

## Description

As we travel the stars there is a definite possibility of finding other lifeforms, and we need to have a clear stance on how to approach them.

(Text from localisation key `policy_first_contact_protocol_desc`; the interactive page looks up `first_contact_protocol_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- *Always*

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Proactive

- **Option ID:** `first_contact_proactive`
- **Policy flags:** `first_contact_proactive`

Description (not shown on the interactive page):

Meeting alien civilizations presents an exciting opportunity to make new friends and fresh discoveries. We shall do our utmost to ensure that first contact happens smoothly, hailing unknown ships with a cordially-phrased greeting and a copy of our Official Standard Encyclopedia, along with its audio-visual companion dossier. - Cannot attack neutral entities - Other empires will find it easier to establish communications with us - Gain 50% more Influence from each successful first contact process

#### Modifiers of Proactive

Effects while this option is active:

- **Modifier:**
  - +10% First Contact Speed

#### AI weight of Proactive

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if Is Pacifist
- **More likely (x2)** if Is Xenophile
- **More likely (x2)** if Has valid civic: **Rogue Servitor**

### Option 2: Cautious

- **Option ID:** `first_contact_cautious`
- **Policy flags:** `first_contact_cautious`

Description (not shown on the interactive page):

We will take every measure to prevent information about ourselves from falling into alien hands before we have decided whether they will be friend or foe. - Cannot attack neutral entities - Other nations will find it harder to establish communications with us - Negative first contact events are less likely to happen to us

#### Modifiers of Cautious

Effects while this option is active:

- **Modifier:**
  - +2 First Contact Defense Add

### Option 3: Aggressive

- **Option ID:** `first_contact_attack_allowed`
- **Policy flags:** `first_contact_attack_allowed`

Description (not shown on the interactive page):

Unknown dangers may hide among the stars. To ensure our continued survival we must be ready to strike without hesitation. - Can attack neutral entities - Enables hostile first contact options, such as abduction and dissection

No modifiers listed.

#### AI weight of Aggressive

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic
- **More likely (x2)** if
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [Rogue Servitor](https://www.stnewhorizons.org/ai/civics/civic_machine_servitor.md) (`civic_machine_servitor`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

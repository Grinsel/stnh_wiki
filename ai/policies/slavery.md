# Slavery

- **Type:** Policy
- **ID:** `slavery`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=slavery](https://www.stnewhorizons.org/governments.html?tab=policies&select=slavery)

## Properties

- **Options:** 2
- **File:** `00_policies.txt`
- **Name key:** `policy_slavery`

## Description

We can decide whether or not slavery should be legal in our empire.

(Text from localisation key `policy_slavery_desc`; the interactive page looks up `slavery_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Not:** Has **Fanatic Collectivist** ethic

## Options (2)

Exactly one option of a policy is active at a time.

### Option 1: Prohibited

- **Option ID:** `slavery_not_allowed`
- **Policy flags:** `slavery_not_allowed`

Description (not shown on the interactive page):

The enslavement of sapient beings is an abomination and will not be tolerated within our Empire. Can not Enslave Pops

#### Modifiers of Prohibited

Effects while this option is active:

- **Modifier:**
  - +100% Slave Market Cost

### Option 2: Allowed

- **Option ID:** `slavery_allowed`
- **Policy flags:** `slavery_allowed`

Description (not shown on the interactive page):

Allows the enslavement of Pops within our Empire. Can Enslave Pops

No modifiers listed.

#### AI weight of Allowed

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - Has Valid Ai Personality: **yes**
  - **Not:** Has Ai Personality Behaviour: Slaver
- **Blocked** if
  - Has Valid Ai Personality: **no**
  - **None of these:**
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
- **More likely (x10)** if
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has civic **Police State**
- **More likely (x10000)** if
  - **Any one of:**
    - Has civic **The Weak will Perish**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has civic **Slaver Guilds**
    - Has civic **Slave Masters**
    - Has civic **Reclaiming the Glory**
    - Has civic **Tal Shiar**
    - Has civic **The Ocean becomes the Drop**
    - Has civic **Meritocracy**
    - Country flag *"trabe_alliance"* is set
    - Has trait **Decadent**
    - Is Historical Slaver Empire: **yes**
- **Blocked** if
  - Has Valid Ai Personality: **no**
  - Is AI-controlled
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Militarist** ethic
    - Has **Fanatic Militarist** ethic
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic
  - **None of these:**
    - Has valid civic: **Slaver Guilds**
    - Has valid civic: **Slave Masters**
    - Has trait **Decadent**

## Mentioned in this entry (9)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (8)

- [Meritocracy](https://www.stnewhorizons.org/ai/civics/civic_meritocracy.md) (`civic_meritocracy`) - in: policy options
- [Police State](https://www.stnewhorizons.org/ai/civics/civic_police_state.md) (`civic_police_state`) - in: policy options
- [Reclaiming the Glory](https://www.stnewhorizons.org/ai/civics/civic_reclaim_the_glory.md) (`civic_reclaim_the_glory`) - in: policy options
- [Slave Masters](https://www.stnewhorizons.org/ai/civics/civic_slaver_superior.md) (`civic_slaver_superior`) - in: policy options
- [Slaver Guilds](https://www.stnewhorizons.org/ai/civics/civic_slaver_guilds.md) (`civic_slaver_guilds`) - in: policy options
- [Tal Shiar](https://www.stnewhorizons.org/ai/civics/civic_born_of_order.md) (`civic_born_of_order`) - in: policy options
- [The Ocean becomes the Drop](https://www.stnewhorizons.org/ai/civics/civic_river_1.md) (`civic_river_1`) - in: policy options
- [The Weak will Perish](https://www.stnewhorizons.org/ai/civics/civic_the_weak_will_perish.md) (`civic_the_weak_will_perish`) - in: policy options

### Traits (1)

- [Decadent](https://www.stnewhorizons.org/ai/traits/trait_decadent.md) (`trait_decadent`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

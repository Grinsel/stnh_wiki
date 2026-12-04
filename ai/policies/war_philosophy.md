# War Philosophy

- **Type:** Policy
- **ID:** `war_philosophy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=war_philosophy](https://www.stnewhorizons.org/governments.html?tab=policies&select=war_philosophy)

## Properties

- **Options:** 5
- **File:** `00_policies.txt`
- **Name key:** `policy_war_philosophy`

## Description

War is a complex matter, war between stellar nations even more so. How we approach armed conflict is of critical importance to external affairs.

(Text from localisation key `policy_war_philosophy_desc`; the interactive page looks up `war_philosophy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is a normal country

## Allow

Conditions to change this policy (allow; not shown on the interactive page):

- Is at peace

## Options (5)

Exactly one option of a policy is active at a time.

### Option 1: Total War

- **Option ID:** `total_wars`
- **Policy flags:** `unrestricted_wars`

Description (not shown on the interactive page):

There will be no peace, no negotiation, and no mercy. Military power is the only determinant of our borders. Gain access to war goals that allow conquest of systems and planets without prior claims or occupation. Conflict of this type always applies to both sides of a war!

No modifiers listed.

#### Potential of Total War

Conditions for this option to be available (potential; not shown on the interactive page):

- Is an Assimilator empire OR Has **Fanatic Collectivist** ethic OR Has valid civic: **The Weak will Perish**

### Option 2: Unrestricted Wars

- **Option ID:** `unrestricted_wars`
- **Policy flags:** `unrestricted_wars`

Description (not shown on the interactive page):

War is a dish best served frequently, and to those who will not cook for themselves. No restrictions on claiming systems

No modifiers listed.

#### Potential of Unrestricted Wars

Conditions for this option to be available (potential; not shown on the interactive page):

- **Not:** Has **Fanatic Collectivist** ethic

#### AI weight of Unrestricted Wars

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x10)** if
  - Has Valid Ai Personality: OR Is player-controlled
  - **None of the following:**
    - Has **Pacifist** ethic
    - Has **Fanatic Pacifist** ethic
- **More likely (x10)** if
  - Has Valid Ai Personality: **yes**
  - Is AI-controlled
  - Has Ai Personality Behaviour: Conqueror OR Has Ai Personality Behaviour: Subjugator OR Has Ai Personality Behaviour: Purger
- **Blocked** if
  - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
- **More likely (x1000)** if
  - **Any one of:**
    - Country flag *"klingon_cardassian_alliance"* is set
    - Country flag *"terran_empire"* is set
    - Country flag *"cardassian_union"* is set
    - Country flag *"klingon_empire"* is set
    - Country flag *"kzinti_empire"* is set
    - Country flag *"gorn_empire"* is set
    - Country flag *"the_dominion"* is set
    - Country flag *"the_borg_collective"* is set
    - Country flag *"hirogen_hunters"* is set
    - Country flag *"kazon_sects"* is set

### Option 3: Ideological Wars

- **Option ID:** `ideological_wars`
- **Policy flags:** `ideological_wars`

Description (not shown on the interactive page):

We must further our own interests, even when they run contrary to the interests of others. Claiming others' systems is only allowed during defensive wars or against Merged Awareness empires. Unlocks the 'Ideology' Casus Belli on all empires with differing Ethics.

No modifiers listed.

#### Potential of Ideological Wars

Conditions for this option to be available (potential; not shown on the interactive page):

- Is not an Assimilator
- **None of these:**
  - Has **Gestalt Consciousness** ethic
  - Has **Fanatic Collectivist** ethic
- **Any one of:**
  - **Not all of these:**
    - Country flag *"united_federation_of_planets"* is set OR Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
    - **Not:** Has adopted tradition **Righteous minds**

#### AI weight of Ideological Wars

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if
  - Has Valid Ai Personality: OR Is player-controlled
  - Has **Pacifist** ethic
- **More likely (x2)** if
  - Has Valid Ai Personality: **yes**
  - Is AI-controlled
  - Has Ai Personality Behaviour: Conqueror OR Has Ai Personality Behaviour: Subjugator OR Has Ai Personality Behaviour: Liberator

### Option 4: Liberation Wars

- **Option ID:** `sth_liberation_wars`
- **Policy flags:** `liberation_wars`

Description (not shown on the interactive page):

We fight to liberate those who cannot fight for themselves.

No modifiers listed.

#### Potential of Liberation Wars

Conditions for this option to be available (potential; not shown on the interactive page):

- Is not an Assimilator
- **None of these:**
  - Has **Gestalt Consciousness** ethic
  - Has **Fanatic Collectivist** ethic

#### AI weight of Liberation Wars

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x2)** if
  - Has Valid Ai Personality: OR Is player-controlled
  - Has **Pacifist** ethic
- **More likely (x2)** if
  - Has Valid Ai Personality: **yes**
  - Is AI-controlled
  - Has Ai Personality Behaviour: Conqueror OR Has Ai Personality Behaviour: Subjugator OR Has Ai Personality Behaviour: Liberator

### Option 5: Defensive Wars

- **Option ID:** `no_wars`
- **Policy flags:** `no_wars`

Description (not shown on the interactive page):

Violence is a last resort to ensure the integrity of our nation. Claiming of systems is only allowed during defensive wars

No modifiers listed.

#### Potential of Defensive Wars

Conditions for this option to be available (potential; not shown on the interactive page):

- **Not:** Has **Fanatic Collectivist** ethic

#### AI weight of Defensive Wars

How strongly the AI prefers this option (not shown on the interactive page):

- **More likely (x5)** if Has **Fanatic Pacifist** ethic
- **Blocked** if
  - **Not:** Has **Fanatic Pacifist** ethic

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (1)

- [The Weak will Perish](https://www.stnewhorizons.org/ai/civics/civic_the_weak_will_perish.md) (`civic_the_weak_will_perish`) - in: policy options

### Traditions (1)

- [Righteous minds](https://www.stnewhorizons.org/ai/traditions/tr_might_5.md) (`tr_might_5`) - in: policy options

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

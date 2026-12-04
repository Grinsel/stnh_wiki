# Diplomatic Stance

- **Type:** Policy
- **ID:** `diplomatic_stance`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=diplomatic_stance](https://www.stnewhorizons.org/governments.html?tab=policies&select=diplomatic_stance)

## Properties

- **Options:** 23
- **File:** `00_policies.txt`
- **Icon:** `diplomatic_stance_belligerent`
- **Name key:** `policy_diplomatic_stance`

## Description

We can set our general diplomatic agenda, changing how we interact with the rest of the galaxy.

(Text from localisation key `policy_diplomatic_stance_desc`; the interactive page looks up `diplomatic_stance_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- **Any one of:**
  - Is a normal country
  - Country type is **Unaffected Race**
  - Country flag *"stnh_sleeping_giant"* is set
  - Country type is **Primitive**
  - Country type is **Static Primitive**
  - Country type is **Rebel**
  - Is Member World: **yes**
  - Country type is **Great House**
  - Has civic **The Ocean becomes the Drop**
  - **None of these:**
    - Country type is **Construct**
    - Country type is **Pirate**

## Allow

Conditions to change this policy (allow; not shown on the interactive page):

- Is at peace

## Options (23)

Exactly one option of a policy is active at a time.

### Option 1: Belligerent

- **Option ID:** `diplo_stance_belligerent`
- **Policy flags:** `diplo_stance_belligerent`
- **Icon:** `diplomatic_stance_belligerent`

Description (not shown on the interactive page):

This empire will attempt to bully weaker empires into submission to their will. Sending an envoy to Improve Relations costs 0.25 per month.

#### Modifiers of Belligerent

Effects while this option is active:

- **Modifier:**
  - -10% War Exhaustion
  - +5% Naval Capacity
  - -10% Claim Influence Cost
  - -1 External Leader Pool Add

#### Potential of Belligerent

Conditions for this option to be available (potential; not shown on the interactive page):

- *Always*
- Is not homicidal
- Is Nomadic: **no**

#### AI weight of Belligerent

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Has **Fanatic Pacifist** ethic
  - **None of these:**
    - Is at war
    - **For any neighboring country where:**
      - Is Rival: Root
- **Less likely (x0.5)** if
  - Has **Pacifist** ethic
  - **None of these:**
    - Is at war
    - **For any neighboring country where:**
      - Is Rival: Root
- **Less likely (x0.5)** if Is Pacifist
- **More likely (x2)** if Has **Fanatic Militarist** ethic
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.5)** if Has **Fanatic Authoritarian** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x5)** if Is Slaver:
- **More likely (x1.5)** if Has valid civic: **Nationalistic Zeal**
- **More likely (x1.5)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture**
- **More likely (x1.5)** if Has Ai Personality Behaviour: Conqueror
- **More likely (x1.5)** if Has Ai Personality Behaviour: Subjugator
- **More likely (x3)** if Has Ai Expansion Plan: AND Has Ai Personality Behaviour: Propagator

### Option 2: Cooperative

- **Option ID:** `diplo_stance_cooperative`
- **Policy flags:** `diplo_stance_cooperative`
- **Icon:** `diplomatic_stance_cooperative`

Description (not shown on the interactive page):

This empire will attempt to find common ground and negotiate with other empires in the name of friendship. Sending an envoy to Harm Relations costs 0.25 per month.

#### Modifiers of Cooperative

Effects while this option is active:

- **Modifier:**
  - +25% Diplomatic Weight
  - +50% Improve Relations Speed
  - -50% Border Friction
  - +25% Operations Cost
  - +25% Operations Upkeep
  - +1 External Leader Pool Add

#### Potential of Cooperative

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Unfriendly: **no**
- **Not:** Has valid civic: **Inward Perfection**
- Is Nomadic: **no**

#### AI weight of Cooperative

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if Has **Fanatic Xenophobe** ethic
- **Less likely (x0.1)** if Has **Xenophobe** ethic
- **Less likely (x0.5)** if Has **Fanatic Authoritarian** ethic
- **Less likely (x0.75)** if Has **Authoritarian** ethic
- **More likely (x2)** if Has **Fanatic Xenophile** ethic
- **More likely (x1.5)** if Has **Xenophile** ethic
- **More likely (x1.3)** if Has **Fanatic Pacifist** ethic
- **More likely (x1.15)** if Has **Pacifist** ethic
- **More likely (x1.3)** if Has **Fanatic Egalitarian** ethic
- **More likely (x1.15)** if Has **Egalitarian** ethic
- **More likely (x1.1)** if Has **Fanatic Materialist** ethic
- **More likely (x1.05)** if Has **Materialist** ethic
- **More likely (x1.25)** if Has Ai Personality Behaviour: Multispecies
- **More likely (x3)** if Has Ai Personality: Federation Builders
- **More likely (x3.5)** if Has Ai Personality: Federation Founders

### Option 3: Isolationist

- **Option ID:** `diplo_stance_isolationist`
- **Policy flags:** `diplo_stance_isolationist`
- **Icon:** `diplomatic_stance_isolationist`

Description (not shown on the interactive page):

This empire wishes to be left alone to their own affairs. Sending an envoy to Improve Relations or Harm Relations costs 0.25 per month.

#### Modifiers of Isolationist

Effects while this option is active:

- **Modifier:**
  - +10% Unity Production
  - -25% Diplomatic Weight
  - +100% Diplomacy Upkeep
  - +0.25 Governing Ethics Attraction
  - +200% Border Friction
  - -2 External Leader Pool Add

#### Potential of Isolationist

Conditions for this option to be available (potential; not shown on the interactive page):

- **Any one of:**
  - Is a normal country
  - Country type is **Unaffected Race**
  - Country flag *"stnh_sleeping_giant"* is set
  - Country type is **Primitive**
  - Country type is **Static Primitive**
  - Country type is **Rebel**
  - Is Member World: **yes**
  - Country type is **Great House**
- Is not homicidal
- Is not a Megacorp
- Is Nomadic: **no**

#### AI weight of Isolationist

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Less likely (x0.25)** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Has Ai Personality: Federation Builders OR Has Ai Personality: Fanatic Befrienders
- **More likely (x100)** if Has valid civic: **Inward Perfection**
- **More likely (x3)** if Has Ai Personality Behaviour: Isolationist
- **More likely (x2)** if Is Xenophobe AND Is not Militarist AND Is not Authoritarian

### Option 4: Expansionist

- **Option ID:** `diplo_stance_expansionist`
- **Policy flags:** `diplo_stance_expansionist`
- **Icon:** `diplomatic_stance_expansionist`

Description (not shown on the interactive page):

This empire seeks to grow peacefully, but has no specific diplomatic focus.

#### Modifiers of Expansionist

Effects while this option is active:

- **Modifier:**
  - -10% Outpost Cost
  - +15% Planet Colony Development Speed
  - +100% Border Friction

#### Potential of Expansionist

Conditions for this option to be available (potential; not shown on the interactive page):

- Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set OR Has civic **The Ocean becomes the Drop**
- Is Nomadic: **no**

#### AI weight of Expansionist

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **More likely (x2)** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set

### Option 5: Mercantile

- **Option ID:** `diplo_stance_mercantile`
- **Policy flags:** `diplo_stance_mercantile`
- **Icon:** `diplomatic_stance_mercantile`

Description (not shown on the interactive page):

This empire desires the facilitation of trade above all else. Using the Close Borders diplomatic action against non-Rivals costs 0.25 per month.

#### Modifiers of Mercantile

Effects while this option is active:

- **Modifier:**
  - +25% Diplomatic Weight (Economy)
  - +10% Trade Value
  - +1 External Leader Pool Add

#### Potential of Mercantile

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Fail text** OR Country flag *"stnh_sleeping_giant"* is set
- Is a Megacorp OR Has civic **Corporate Dominion** OR Has civic **Merchant Guilds**
- **Not:** Has valid civic: **Inward Perfection**

#### AI weight of Mercantile

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **More likely (x3)** if Is a Megacorp
- **More likely (x1.25)** if Has valid civic: **Free Traders**
- **Less likely (x0.65)** if
  - Has valid civic: **Private Prospectors** OR Has valid civic: **Private Military Companies**

### Option 6: Supremacist

- **Option ID:** `diplo_stance_supremacist`
- **Policy flags:** `diplo_stance_supremacist`
- **Icon:** `diplomatic_stance_supremacy`

Description (not shown on the interactive page):

This empire demands that all will bow before them. This Diplomatic Stance will harm relations with all other Empires in the Supremacist Diplomatic Stance. Restrictions on the Rival action are relaxed both for and against us. Sending an envoy to Improve Relations costs 0.25 per month.

#### Modifiers of Supremacist

Effects while this option is active:

- **Modifier:**
  - +100% Diplomatic Weight (Fleet)
  - -20% War Exhaustion
  - -50% Diplomatic Weight (Economy)
  - -50% Diplomatic Weight (Technology)
  - +10% Naval Capacity
  - -10% Claim Influence Cost

#### Potential of Supremacist

Conditions for this option to be available (potential; not shown on the interactive page):

- Is a normal country OR Country flag *"stnh_sleeping_giant"* is set
- Has adopted tradition **Supremacy Traditions Finished**
- Is not homicidal
- Is Nomadic: **no**
- **Not:** Has valid civic: **Inward Perfection**

#### AI weight of Supremacist

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if Is Pacifist
- **More likely (x10)** if Country flag *"stnh_sleeping_giant"* is set
- **More likely (x2)** if Has **Fanatic Militarist** ethic
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.5)** if Has **Fanatic Authoritarian** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x1.25)** if Is Slaver:
- **More likely (x2)** if Has valid civic: **Nationalistic Zeal**
- **More likely (x3)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture**
- **More likely (x1.5)** if Has Ai Personality Behaviour: Conqueror
- **More likely (x1.5)** if Has Ai Personality Behaviour: Subjugator
- **Blocked** if
  - **For any relation where:**
    - Has communications with The root scope
    - Has policy: *"diplo_stance_supremacist"*
    - Country type is **Fail text**
    - Is independent
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":"overwhelming"}\]
- **Less likely (x0.25)** if
  - **For any neighboring country where:**
    - Has communications with The root scope
    - Country type is **Fail text**
    - Is independent
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>":"equivalent"}}\]

### Option 7: Antagonistic

- **Option ID:** `diplo_stance_animosity`
- **Policy flags:** `diplo_stance_animosity`
- **Icon:** `diplomatic_stance_animosity`

Description (not shown on the interactive page):

This empire wants to compete against all possible rivals. This Diplomatic Stance will increase the Negative Opinion impact of being Rivals by 100. Restrictions on the Rival action against empires more powerful than us are removed. Restrictions on the Rival action are relaxed both for and against us.

#### Modifiers of Antagonistic

Effects while this option is active:

- **Modifier:**
  - +2 Max Rivalries
  - +10% Rivalries Influence Production
  - +100% Border Friction
  - +5% Diplo Weight Rivals Mult

#### Potential of Antagonistic

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Fail text**
- Is Nomadic: **no**

#### AI weight of Antagonistic

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Has **Fanatic Xenophile** ethic OR Has valid civic: **Empath**
- **Blocked** if +0 Num Rivals
- **More likely (x2)** if Is Fanatic:
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x2)** if
  - Has valid civic: **Nationalistic Zeal** OR Has valid civic: **Pompous Purists**
- **More likely (x3)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture**
- **More likely (x1.5)** if
  - Has Ai Personality Behaviour: Subjugator OR Has Ai Personality Behaviour: Opportunist OR Has Ai Personality Behaviour: Propagator
- **More likely (x20)** if Has Ai Personality: Metalhead

### Option 8: Hunger

- **Option ID:** `diplo_stance_hunger`
- **Policy flags:** `diplo_stance_hunger`
- **Icon:** `diplomatic_stance_rest`

Description (not shown on the interactive page):

This empire hungers and consumes.

No modifiers listed.

#### Potential of Hunger

Conditions for this option to be available (potential; not shown on the interactive page):

- Has valid civic: **Devouring Swarm**

#### AI weight of Hunger

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 9: Extermination

- **Option ID:** `diplo_stance_extermination`
- **Policy flags:** `diplo_stance_extermination`
- **Icon:** `diplomatic_stance_recompiling`

Description (not shown on the interactive page):

This empire's purpose is to destroy all biological life.

No modifiers listed.

#### Potential of Extermination

Conditions for this option to be available (potential; not shown on the interactive page):

- Has valid civic: **Determined Exterminator**

#### AI weight of Extermination

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 10: Purification

- **Option ID:** `diplo_stance_purification`
- **Policy flags:** `diplo_stance_purification`
- **Icon:** `diplomatic_stance_withdrawn`

Description (not shown on the interactive page):

This empire believes that enemies exist solely to be destroyed, and that they are the ones chosen to do so.

No modifiers listed.

#### Potential of Purification

Conditions for this option to be available (potential; not shown on the interactive page):

- Has valid civic: **Fanatic Purifiers**

#### AI weight of Purification

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 11: Dormant

- **Option ID:** `diplo_stance_isolationist_fallen_empire`
- **Policy flags:** `diplo_stance_isolationist_fallen_empire`
- **Icon:** `diplomatic_stance_isolationist`

Description (not shown on the interactive page):

This empire fell into a dark age long ago, and largely isolates itself from the rest of the galaxy.

No modifiers listed.

#### Potential of Dormant

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Unaffected Race**

#### AI weight of Dormant

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 12: Ignorant

- **Option ID:** `diplo_stance_ignorant`
- **Policy flags:** `diplo_stance_ignorant`
- **Icon:** `diplomatic_stance_isolationist`

Description (not shown on the interactive page):

This pre-FTL civilization is ignorant of the reality that exists beyond its gravity well.

No modifiers listed.

#### Potential of Ignorant

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- Current Awareness Level: fewer than medium
- **For any owned planet where:**
  - Is the capital world
  - **Not:** Has active modifier **Stellar Culture Shock**

#### AI weight of Ignorant

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 13: Questioning

- **Option ID:** `diplo_stance_questioning`
- **Policy flags:** `diplo_stance_questioning`
- **Icon:** `diplomatic_stance_expansionist`

Description (not shown on the interactive page):

This pre-FTL civilization is beginning to question what might exist beyond their star system.

No modifiers listed.

#### Potential of Questioning

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- Current Awareness Level: Medium
- **The capital planet:**
  - **Not:** Has active modifier **Stellar Culture Shock**

#### AI weight of Questioning

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 14: Eager

- **Option ID:** `diplo_stance_eager`
- **Policy flags:** `diplo_stance_eager`
- **Icon:** `diplomatic_stance_cooperative`

Description (not shown on the interactive page):

This pre-FTL civilization is eager to set out to the stars and meet the rest of the galaxy.

No modifiers listed.

#### Potential of Eager

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- Current Awareness Level: at least high
- Is Xenophile
- **For any owned planet where:**
  - Is the capital world
  - **Not:** Has active modifier **Stellar Culture Shock**

#### AI weight of Eager

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 15: Fearful

- **Option ID:** `diplo_stance_fearful`
- **Policy flags:** `diplo_stance_fearful`
- **Icon:** `diplomatic_stance_withdrawn`

Description (not shown on the interactive page):

This pre-FTL civilization is afraid of the alien dangers that exist in the galaxy.

No modifiers listed.

#### Potential of Fearful

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- Current Awareness Level: at least high
- Is Xenophobe
- **For any owned planet where:**
  - Is the capital world
  - **Not:** Has active modifier **Stellar Culture Shock**

#### AI weight of Fearful

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 16: Uncertain

- **Option ID:** `diplo_stance_uncertain`
- **Policy flags:** `diplo_stance_uncertain`
- **Icon:** `diplomatic_stance_isolationist`

Description (not shown on the interactive page):

This pre-FTL civilization is uncertain as to how to approach alien societies.

No modifiers listed.

#### Potential of Uncertain

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- Current Awareness Level: at least high
- Is not Xenophile
- Is not Xenophobe
- **For any owned planet where:**
  - Is the capital world
  - Has active modifier **Stellar Culture Shock**

#### AI weight of Uncertain

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 1

### Option 17: Stellar Culture Shock

- **Option ID:** `diplo_stance_culture_shock`
- **Policy flags:** `diplo_stance_culture_shock`
- **Icon:** `diplomatic_stance_belligerent`

Description (not shown on the interactive page):

This pre-FTL civilization is still adjusting to the knowledge that they are not alone in the galaxy.

#### Modifiers of Stellar Culture Shock

Effects while this option is active:

- **Modifier:**
  - -100 Diplo Action Acceptance Add

#### Potential of Stellar Culture Shock

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Primitive**
- **Not:** Country flag *"coppelius_council"* is set
- **For any owned planet where:**
  - Is the capital world
  - Has active modifier **Stellar Culture Shock**

#### AI weight of Stellar Culture Shock

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 18: Devastators

- **Option ID:** `diplo_stance_devastators`
- **Policy flags:** `diplo_stance_purification`
- **Icon:** `diplomatic_stance_devastators`

Description (not shown on the interactive page):

This empire seeks to thoroughly devastate alien planets.

No modifiers listed.

#### Potential of Devastators

Conditions for this option to be available (potential; not shown on the interactive page):

- Has valid civic: **Scorched World Heralds** OR Has valid civic: **Pyromanic Instinct**

#### AI weight of Devastators

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 100

### Option 19: Belligerent

- **Option ID:** `diplo_stance_belligerent_nomad`
- **Policy flags:** `diplo_stance_belligerent`
- **Icon:** `diplomatic_stance_belligerent`

Description (not shown on the interactive page):

This empire will attempt to bully weaker empires into submission to their will. Sending an envoy to Improve Relations costs 0.25 per month.

#### Modifiers of Belligerent

Effects while this option is active:

- **Modifier:**
  - -10% War Exhaustion
  - +10% Naval Capacity
  - -20% Waystations Upkeep
  - -20% Waystation Modules Upkeep
  - -1 External Leader Pool Add

#### Potential of Belligerent

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Nomadic: **yes**

#### AI weight of Belligerent

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Has **Fanatic Pacifist** ethic
  - **None of the following:**
    - **For any neighboring country where:**
      - Is Rival: Root
- **Less likely (x0.5)** if
  - Has **Pacifist** ethic
  - **None of the following:**
    - **For any neighboring country where:**
      - Is Rival: Root
- **Less likely (x0.5)** if Is Pacifist
- **More likely (x2)** if Has **Fanatic Militarist** ethic
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.5)** if Has **Fanatic Authoritarian** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x5)** if Is Slaver:
- **More likely (x1.5)** if Has valid civic: **Nationalistic Zeal**
- **More likely (x1.5)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture**
- **More likely (x1.5)** if Has Ai Personality Behaviour: Conqueror
- **More likely (x1.5)** if Has Ai Personality Behaviour: Subjugator
- **More likely (x3)** if Has Ai Expansion Plan: AND Has Ai Personality Behaviour: Propagator

### Option 20: Cooperative

- **Option ID:** `diplo_stance_cooperative_nomad`
- **Policy flags:** `diplo_stance_cooperative`
- **Icon:** `diplomatic_stance_cooperative`

Description (not shown on the interactive page):

This empire will attempt to find common ground and negotiate with other empires in the name of friendship. Sending an envoy to Harm Relations costs 0.25 per month.

#### Modifiers of Cooperative

Effects while this option is active:

- **Modifier:**
  - +25% Diplomatic Weight
  - +50% Improve Relations Speed
  - -50% Unlicensed Waystations Scaling Mult
  - +25% Operations Cost
  - +25% Operations Upkeep
  - +1 External Leader Pool Add

#### Potential of Cooperative

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Nomadic: **yes**

#### AI weight of Cooperative

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Less likely (x0.01)** if Has ascension perk **The Weak will Perish**
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if Is Fanatic Xenophobe:
- **Less likely (x0.1)** if Has **Xenophobe** ethic
- **Less likely (x0.5)** if Has **Fanatic Authoritarian** ethic
- **Less likely (x0.75)** if Has **Authoritarian** ethic
- **More likely (x2)** if Has **Fanatic Xenophile** ethic
- **More likely (x1.5)** if Has **Xenophile** ethic
- **More likely (x1.3)** if Has valid civic: **Exploration Protocols**
- **More likely (x1.3)** if Has **Fanatic Pacifist** ethic
- **More likely (x1.15)** if Has **Pacifist** ethic
- **More likely (x1.3)** if Has **Fanatic Egalitarian** ethic
- **More likely (x1.15)** if Has **Egalitarian** ethic
- **More likely (x1.1)** if Has **Fanatic Materialist** ethic
- **More likely (x1.05)** if Has **Materialist** ethic
- **More likely (x1.25)** if Has Ai Personality Behaviour: Multispecies
- **More likely (x3)** if Has Ai Personality: Federation Builders
- **More likely (x3)** if Has Ai Personality: Hive Mind Friend
- **More likely (x3)** if Country flag *"fallen_empire_hive_control"* is set

### Option 21: Isolationist

- **Option ID:** `diplo_stance_isolationist_nomad`
- **Policy flags:** `diplo_stance_isolationist`
- **Icon:** `diplomatic_stance_isolationist`

Description (not shown on the interactive page):

This empire wishes to be left alone to their own affairs. Sending an envoy to Improve Relations or Harm Relations costs 0.25 per month.

#### Modifiers of Isolationist

Effects while this option is active:

- **Modifier:**
  - +10% Unity Production
  - -25% Diplomatic Weight
  - +100% Diplomacy Upkeep
  - +0.25 Governing Ethics Attraction
  - +200% Unlicensed Waystations Scaling Mult
  - -2 External Leader Pool Add

#### Potential of Isolationist

Conditions for this option to be available (potential; not shown on the interactive page):

- Is Nomadic: **yes**

#### AI weight of Isolationist

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Less likely (x0.01)** if Has ascension perk **The Weak will Perish**
- **Less likely (x0.25)** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Has Ai Personality: Federation Builders OR Has Ai Personality: Fanatic Befrienders
- **More likely (x100)** if Has valid civic: **Inward Perfection**
- **More likely (x3)** if Has Ai Personality Behaviour: Isolationist
- **More likely (x2)** if Is Xenophobe AND Is not Militarist AND Is not Authoritarian

### Option 22: Supremacist

- **Option ID:** `diplo_stance_supremacist_nomad`
- **Policy flags:** `diplo_stance_supremacist`
- **Icon:** `diplomatic_stance_supremacy`

Description (not shown on the interactive page):

This empire demands that all will bow before them. This Diplomatic Stance will harm relations with all other Empires in the Supremacist Diplomatic Stance. Restrictions on the Rival action are relaxed both for and against us. Sending an envoy to Improve Relations costs 0.25 per month.

#### Modifiers of Supremacist

Effects while this option is active:

- **Modifier:**
  - +100% Diplomatic Weight (Fleet)
  - -50% Diplomatic Weight (Economy)
  - -50% Diplomatic Weight (Technology)
  - -20% War Exhaustion
  - +20% Naval Capacity
  - -20% Waystations Upkeep
  - -20% Waystation Modules Upkeep

#### Potential of Supremacist

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Unaffected Race** OR Country type is **Awakened Marauders** OR Country type is **Fail text** OR Country type is **Mirrored Country**
- Is Nomadic: **yes**

#### AI weight of Supremacist

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if Is Pacifist
- **More likely (x10)** if
  - Country type is **Unaffected Race** OR Country type is **Awakened Marauders**
- **More likely (x2)** if Has **Fanatic Militarist** ethic
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.5)** if Has **Fanatic Authoritarian** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x1.25)** if Is Slaver:
- **More likely (x2)** if Has valid civic: **Nationalistic Zeal**
- **More likely (x3)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture** OR Country flag *"fallen_empire_hive_war"* is set
- **More likely (x1.5)** if Has Ai Personality Behaviour: Conqueror
- **More likely (x1.5)** if Has Ai Personality Behaviour: Subjugator
- **Blocked** if
  - **For any relation where:**
    - Has communications with The root scope
    - Has policy: *"diplo_stance_supremacist"*
    - Country type is **Fail text**
    - Is independent
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":"overwhelming"}\]
- **Less likely (x0.25)** if
  - **For any neighboring country where:**
    - Has communications with The root scope
    - Country type is **Fail text**
    - Is independent
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>":"equivalent"}}\]

### Option 23: Antagonistic

- **Option ID:** `diplo_stance_animosity_nomad`
- **Policy flags:** `diplo_stance_animosity`
- **Icon:** `diplomatic_stance_animosity`

Description (not shown on the interactive page):

This empire wants to compete against all possible rivals. This Diplomatic Stance will increase the Negative Opinion impact of being Rivals by 100. Restrictions on the Rival action against empires more powerful than us are removed. Restrictions on the Rival action are relaxed both for and against us.

#### Modifiers of Antagonistic

Effects while this option is active:

- **Modifier:**
  - +2 Max Rivalries
  - +10 Rivalries Unity Production
  - +100% Unlicensed Waystations Scaling Mult
  - +5% Diplo Weight Rivals Mult

#### Potential of Antagonistic

Conditions for this option to be available (potential; not shown on the interactive page):

- Country type is **Fail text**
- Is Nomadic: **yes**

#### AI weight of Antagonistic

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Blocked** if
  - **Not:** Country flag *"has_encountered_other_empire"* is set
- **Blocked** if
  - Is Fanatic Xenophile: OR Has valid civic: **Empath**
- **Blocked** if +0 Num Rivals
- **More likely (x2)** if Is Fanatic:
- **More likely (x1.5)** if Has **Militarist** ethic
- **More likely (x1.25)** if Has **Authoritarian** ethic
- **More likely (x2)** if
  - Has valid civic: **Nationalistic Zeal** OR Has valid civic: **Pompous Purists**
- **More likely (x3)** if
  - Has valid civic: **Strength of Legions** OR Has valid civic: **Warbots** OR Has valid civic: **Private Military Companies** OR Has valid civic: **Warrior Culture** OR Has origin **Payback**
- **More likely (x1.5)** if
  - Has Ai Personality Behaviour: Subjugator OR Has Ai Personality Behaviour: Opportunist OR Has Ai Personality Behaviour: Propagator
- **More likely (x20)** if Has Ai Personality: Metalhead

## Mentioned in this entry (22)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Civics (19)

- [Corporate Dominion](https://www.stnewhorizons.org/ai/civics/civic_corporate_dominion.md) (`civic_corporate_dominion`) - in: policy options
- [Determined Exterminator](https://www.stnewhorizons.org/ai/civics/civic_machine_terminator.md) (`civic_machine_terminator`) - in: policy options
- [Devouring Swarm](https://www.stnewhorizons.org/ai/civics/civic_hive_devouring_swarm.md) (`civic_hive_devouring_swarm`) - in: policy options
- [Empath](https://www.stnewhorizons.org/ai/civics/civic_hive_empath.md) (`civic_hive_empath`) - in: policy options
- [Exploration Protocols](https://www.stnewhorizons.org/ai/civics/civic_machine_exploration_protocol.md) (`civic_machine_exploration_protocol`) - in: policy options
- [Fanatic Purifiers](https://www.stnewhorizons.org/ai/civics/civic_fanatic_purifiers.md) (`civic_fanatic_purifiers`) - in: policy options
- [Free Traders](https://www.stnewhorizons.org/ai/civics/civic_free_traders.md) (`civic_free_traders`) - in: policy options
- [Inward Perfection](https://www.stnewhorizons.org/ai/civics/civic_inwards_perfection.md) (`civic_inwards_perfection`) - in: policy options
- [Merchant Guilds](https://www.stnewhorizons.org/ai/civics/civic_merchant_guilds.md) (`civic_merchant_guilds`) - in: policy options
- [Nationalistic Zeal](https://www.stnewhorizons.org/ai/civics/civic_nationalistic_zeal.md) (`civic_nationalistic_zeal`) - in: policy options
- [Pompous Purists](https://www.stnewhorizons.org/ai/civics/civic_pompous_purists.md) (`civic_pompous_purists`) - in: policy options
- [Private Military Companies](https://www.stnewhorizons.org/ai/civics/civic_private_military_companies.md) (`civic_private_military_companies`) - in: policy options
- [Private Prospectors](https://www.stnewhorizons.org/ai/civics/civic_private_prospectors.md) (`civic_private_prospectors`) - in: policy options
- [Pyromanic Instinct](https://www.stnewhorizons.org/ai/civics/civic_hive_scorched_earth.md) (`civic_hive_scorched_earth`) - in: policy options
- [Scorched World Heralds](https://www.stnewhorizons.org/ai/civics/civic_scorched_earth.md) (`civic_scorched_earth`) - in: policy options
- [Strength of Legions](https://www.stnewhorizons.org/ai/civics/civic_hive_strength_of_legions.md) (`civic_hive_strength_of_legions`) - in: policy options
- [The Ocean becomes the Drop](https://www.stnewhorizons.org/ai/civics/civic_river_1.md) (`civic_river_1`) - in: policy options, potential
- [Warbots](https://www.stnewhorizons.org/ai/civics/civic_machine_warbots.md) (`civic_machine_warbots`) - in: policy options
- [Warrior Culture](https://www.stnewhorizons.org/ai/civics/civic_warrior_culture.md) (`civic_warrior_culture`) - in: policy options

### Traditions (1)

- [Supremacy Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_supremacy_finish.md) (`tr_supremacy_finish`) - in: policy options

### Ascension perks (1)

- [The Weak will Perish](https://www.stnewhorizons.org/ai/ascension_perks/ap_become_the_crisis.md) (`ap_become_the_crisis`) - in: policy options

### Ship types (1)

- [Construct](https://www.stnewhorizons.org/ai/ships/edo_god.md) (`edo_god`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

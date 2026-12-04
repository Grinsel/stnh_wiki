# Subjugation War Terms

- **Type:** Policy
- **ID:** `subjugation_war_terms`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=subjugation_war_terms](https://www.stnewhorizons.org/governments.html?tab=policies&select=subjugation_war_terms)

## Properties

- **Options:** 4
- **File:** `00_policies.txt`
- **Name key:** `policy_subjugation_war_terms`

## Description

Our stance regarding the initial Agreement Terms for Vassals or Subsidiaries we subjugate via war.

(Text from localisation key `policy_subjugation_war_terms_desc`; the interactive page looks up `subjugation_war_terms_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set

## Options (4)

Exactly one option of a policy is active at a time.

### Option 1: Oppressive Vassalage

- **Option ID:** `oppressive_terms`
- **Policy flags:** `oppressive_terms`

Description (not shown on the interactive page):

Those we subjugate are inferior to us, we tolerate them only because they remain silent and shower us with their pathetic gifts. Initial Vassal Agreement Terms: $t$Integration Permitted $t$Limited Diplomacy $t$Expansion Prohibited $t$Joins Overlord Wars: All $t$Joins Subject Wars: Defensive $t$Subject Holdings Limit: 1

No modifiers listed.

#### AI weight of Oppressive Vassalage

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Less likely (x0.1)** if Has **Fanatic Xenophile** ethic
- **Less likely (x0.5)** if Has **Xenophile** ethic
- **Less likely (x0.1)** if Has **Fanatic Pacifist** ethic
- **Less likely (x0.5)** if Has **Pacifist** ethic
- **More likely (x1.3)** if Has **Fanatic Xenophobe** ethic
- **More likely (x1.15)** if Has **Xenophobe** ethic
- **More likely (x1.3)** if Has **Fanatic Authoritarian** ethic
- **More likely (x1.15)** if Has **Authoritarian** ethic

### Option 2: Balanced Vassalage

- **Option ID:** `balanced_terms`
- **Policy flags:** `balanced_terms`

Description (not shown on the interactive page):

We believe in treating our subjects fairly. Perhaps in time, they will see the wisdom of our ways and the errors of theirs. Initial Vassal Agreement Terms: $t$Integration Prohibited $t$Restricted Voting $t$Expansion Regulated $t$Joins Overlord Wars: Defensive $t$Joins Subject Wars: Defensive $t$Subject Holdings Limit: 1

No modifiers listed.

#### AI weight of Balanced Vassalage

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **More likely (x1.3)** if Has **Fanatic Egalitarian** ethic
- **More likely (x1.15)** if Has **Egalitarian** ethic
- **More likely (x1.3)** if Has **Fanatic Materialist** ethic
- **More likely (x1.15)** if Has **Materialist** ethic

### Option 3: Dominion Membership

- **Option ID:** `dominion_member_terms`
- **Policy flags:** `dominion_member_terms`

Description (not shown on the interactive page):

Force all subjects to comply with the terms of Dominion Membership and to pay fealty to the Founders.

No modifiers listed.

#### AI weight of Dominion Membership

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **More likely (x10000)** if Country flag *"the_dominion"* is set

### Option 4: Benevolent Vassalage

- **Option ID:** `benevolent_terms`
- **Policy flags:** `benevolent_terms`

Description (not shown on the interactive page):

Our subjects are as much part of us as we are of them, their success is our victory, and we shall move forward as one. Initial Vassal Agreement Terms: $t$Integration Prohibited $t$Independent Diplomacy $t$Expansion Permitted $t$Joins Overlord Wars: Defensive $t$Joins Subject Wars: Defensive $t$Subject Holdings Limit: 1

No modifiers listed.

#### AI weight of Benevolent Vassalage

How strongly the AI prefers this option (not shown on the interactive page):

- Base priority: 10
- **Less likely (x0.1)** if Has **Fanatic Xenophobe** ethic
- **Less likely (x0.5)** if Has **Xenophobe** ethic
- **Less likely (x0.1)** if Has **Fanatic Authoritarian** ethic
- **Less likely (x0.5)** if Has **Authoritarian** ethic
- **More likely (x1.3)** if Has **Fanatic Xenophile** ethic
- **More likely (x1.15)** if Has **Xenophile** ethic
- **More likely (x1.3)** if Has **Fanatic Pacifist** ethic
- **More likely (x1.15)** if Has **Pacifist** ethic

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Food Policy

- **Type:** Policy
- **ID:** `food_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=food_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=food_policy)

## Properties

- **Options:** 3
- **File:** `00_policies.txt`
- **Name key:** `policy_food_policy`

## Description

Our empire has a plethora of hungry mouths to feed. To ensure food security does not become a problem, we must balance the needs of the population with our need for growth.

(Text from localisation key `policy_food_policy_desc`; the interactive page looks up `food_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Country flag *"economic_policy_unlocked"* is set
- Has researched **Planetary Economic Forum**
- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"cravic_imperative"* is set
  - Country flag *"pralor_auxiliary"* is set
- Is a normal country
- Is not an Assimilator

## Options (3)

Exactly one option of a policy is active at a time.

### Option 1: Strict Rationing

- **Option ID:** `food_policy_rationing`
- **Policy flags:** `food_policy_rationing`

Description (not shown on the interactive page):

In times of need, we all must sacrifice for the greater good. What is a little starvation now, when our glorious future awaits?

#### Modifiers of Strict Rationing

Effects while this option is active:

- **Modifier:**
  - -25% Organic Pop Food Upkeep
  - -25% Planet Pops Organics Minerals Upkeep
  - -0.1 Happiness
  - -10% Pop Growth
  - -10% Bonus Pop Growth

#### AI weight of Strict Rationing

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

### Option 2: Dietary Balance

- **Option ID:** `food_policy_normal`
- **Policy flags:** `food_policy_normal`

Description (not shown on the interactive page):

Our population will have all their nutritional needs met, but food is a precious resource and frivolous waste should be avoided. Organic Pops have normal food use and growth speed.

No modifiers listed.

#### AI weight of Dietary Balance

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 3: Nutritional Plenitude

- **Option ID:** `food_policy_generous`
- **Policy flags:** `food_policy_generous`

Description (not shown on the interactive page):

It is the fundamental right of each of our citizens to enter hibernation with a full digestive organ. Easy access to plentiful, nutritional fare will be the fuel that spurs our growth among the stars.

#### Modifiers of Nutritional Plenitude

Effects while this option is active:

- **Modifier:**
  - +25% Organic Pop Food Upkeep
  - +25% Planet Pops Organics Minerals Upkeep
  - +0.05 Happiness
  - +10% Pop Growth
  - +10% Bonus Pop Growth

#### AI weight of Nutritional Plenitude

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 0`

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Planetary Economic Forum](https://www.stnewhorizons.org/ai/tech/tech_society_12457.md) (`tech_society_12457`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

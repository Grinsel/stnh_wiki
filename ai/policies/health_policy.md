# Healthcare Policy

- **Type:** Policy
- **ID:** `health_policy`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=health_policy](https://www.stnewhorizons.org/governments.html?tab=policies&select=health_policy)

## Properties

- **Options:** 8
- **File:** `STH_policies.txt`
- **Name key:** `policy_health_policy`

## Description

This policy dictates how our galactic medical facilities can be accessed by the general population. Changing this policy setting will change the resource outputs of our clinics and hospitals across the empire.

(Text from localisation key `policy_health_policy_desc`; the interactive page looks up `health_policy_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has researched **Frontier Health**

## Options (8)

Exactly one option of a policy is active at a time.

### Option 1: University Hospitals

- **Option ID:** `policy_health_university`
- **Policy flags:** `policy_flag_health_university`

Description (not shown on the interactive page):

Every Healthcare Job will produce an additional 5 Society Research.

No modifiers listed.

#### AI weight of University Hospitals

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 5`

### Option 2: Privatised Healthcare

- **Option ID:** `policy_health_private`
- **Policy flags:** `policy_flag_health_private`

Description (not shown on the interactive page):

Every Healthcare Job will produce an additional 2 Trade due to the privatised nature.

No modifiers listed.

### Option 3: Free Medical Access

- **Option ID:** `policy_health_social`
- **Policy flags:** `policy_flag_health_social`

Description (not shown on the interactive page):

Every Healthcare Job will produce an additional 2 Unity.

No modifiers listed.

### Option 4: Birth Clinics

- **Option ID:** `policy_health_growth`
- **Policy flags:** `policy_flag_health_growth`

Description (not shown on the interactive page):

The focus of our healthcare system is to increase the welfare of our offsprings and to promote the growth of our population. Every Healthcare Job will produce an additional +5% Pop Growth.

No modifiers listed.

### Option 5: Modernised Infrastructure

- **Option ID:** `policy_health_infrastructure`
- **Policy flags:** `policy_flag_health_infrastructure`

Description (not shown on the interactive page):

Healthcare is focused on modernising all equipment with autonomous functions, reducing the overall burden on repair and replacement. This increases available Amenities by 2.

No modifiers listed.

### Option 6: Biological Testing

- **Option ID:** `policy_health_testing`
- **Policy flags:** `policy_flag_health_testing`

Description (not shown on the interactive page):

The healthcare system utilises forced testing of new medicines and drugs on patients, without their consent. Every Healthcare Job will produce an additional 10 Society Research at the expense of stability.

No modifiers listed.

#### AI weight of Biological Testing

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 4`
- **More likely (x10)** if Is AI-controlled

### Option 7: Calming Pharmaceuticals

- **Option ID:** `policy_health_drugs`
- **Policy flags:** `policy_flag_health_drugs`

Description (not shown on the interactive page):

Calming pharmaceuticals are issued to most of the populace, resulting in increased stability on each planet with a Healthcare building.

No modifiers listed.

### Option 8: Boost Clone Production

- **Option ID:** `policy_health_clones`
- **Policy flags:** `policy_flag_health_clones`

Description (not shown on the interactive page):

The focus of our healthcare system is to provide every colony with a full supply of clones ready to maintain our empire. Every Healthcare Job will produce an additional +5% Pop Assembly Speed.

No modifiers listed.

#### Potential of Boost Clone Production

Conditions for this option to be available (potential; not shown on the interactive page):

- Country flag *"the_dominion"* is set

#### AI weight of Boost Clone Production

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 100`
- **More likely (x1000)** if Is AI-controlled

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Technologies (1)

- [Frontier Health](https://www.stnewhorizons.org/ai/tech/tech_frontier_health.md) (`tech_frontier_health`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

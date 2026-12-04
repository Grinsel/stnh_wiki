# War Doctrine

- **Type:** Policy
- **ID:** `war_doctrine`
- **Listed in:** [Policies](https://www.stnewhorizons.org/ai/policies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=policies&select=war_doctrine](https://www.stnewhorizons.org/governments.html?tab=policies&select=war_doctrine)

## Properties

- **Options:** 6
- **File:** `00_policies.txt`
- **Name key:** `policy_war_doctrine`

## Description

There are many ways to prosecute a war to a successful conclusion. We must choose the doctrine that best plays to our strengths and weaknesses.

(Text from localisation key `policy_war_doctrine_desc`; the interactive page looks up `war_doctrine_desc` and shows no description for this entry.)

## Potential

Conditions for this policy to exist for an empire (potential):

- Has adopted tradition **Supremacy Traditions Finished**

## Options (6)

Exactly one option of a policy is active at a time.

### Option 1: Defense in Depth

- **Option ID:** `defense_in_depth_doctrine`

Description (not shown on the interactive page):

Let the enemy come to us. We shall fight them for every planet, every moon, every asteroid that lies within our space. We shall never surrender.

#### Modifiers of Defense in Depth

Effects while this option is active:

- **Modifier:**
  - +10% Home Territory Fire Rate

#### AI weight of Defense in Depth

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 2: Hit and Run

- **Option ID:** `hit_and_run_doctrine`

Description (not shown on the interactive page):

A superior foe can be gradually whittled down by repeated hit and run attacks. The killing blow is delivered only when the odds are favorable.

#### Modifiers of Hit and Run

Effects while this option is active:

- **Modifier:**
  - +2 Ship Disengage Opportunities Add
  - +33% Disengage Chance
  - -25% Emergency FTL

#### AI weight of Hit and Run

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - **None of these:**
    - Has **Pacifist** ethic
    - Has **Fanatic Pacifist** ethic

### Option 3: Rapid Deployment

- **Option ID:** `rapid_deployment_doctrine`

Description (not shown on the interactive page):

We must move quickly to strike where the enemy is weakest, and defend where the enemy means to attack. Maneuver is the key to success.

#### Modifiers of Rapid Deployment

Effects while this option is active:

- **Modifier:**
  - +25% Ship Speed
  - +10% Weapon Range

#### AI weight of Rapid Deployment

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 10`
- **Blocked** if
  - **Not:** Is Preferred Weapons: Torpedo

### Option 4: No Retreat

- **Option ID:** `no_retreat_doctrine`

Description (not shown on the interactive page):

Our ships are expected to fight to the bitter end. We will tolerate no withdrawals, no retreats, no routs. For our fleet there is only victory or death. Not one step back!

#### Modifiers of No Retreat

Effects while this option is active:

- **Modifier:**
  - +1 Ship Disengage Chance Reduction
  - +50% Ship Emergency Ftl Min Days Mult
  - +33% Fire Rate

#### AI weight of No Retreat

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 100`
- **Blocked** if
  - **None of these:**
    - Has Ai Personality: Honorbound Warriors
    - Has Ai Personality: Devouring Swarm

### Option 5: Rip and Tear

- **Option ID:** `rip_and_tear`
- **Policy flags:** `debris_destruction`

Description (not shown on the interactive page):

The presence of the Eater of Worlds can be manifested into fleet weaponry itself, with no regard for the safety of the rest of the ship. Destroys any ship debris left behind.

#### Modifiers of Rip and Tear

Effects while this option is active:

- **Modifier:**
  - +7% Fire Rate
  - +7% Weapon Damage
  - -15% Hull Points

#### Potential of Rip and Tear

Conditions for this option to be available (potential; not shown on the interactive page):

- Country flag *"hunger_accord"* is set

#### AI weight of Rip and Tear

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

### Option 6: Ravenous Onslaught

- **Option ID:** `ravenous_onslaught`

Description (not shown on the interactive page):

The hunger of the Eater of Worlds drives our fleets into frenzied close quarter engagements. Whatever vessels remain functional in the aftermath of the carnage we claim as our own.

#### Modifiers of Ravenous Onslaught

Effects while this option is active:

- **Modifier:**
  - +0.05 Ship Steal Defeated Ship Chance
  - +33% Disengage Chance
  - -25% Weapon Range

#### Potential of Ravenous Onslaught

Conditions for this option to be available (potential; not shown on the interactive page):

- Country flag *"hunger_accord"* is set

#### AI weight of Ravenous Onslaught

How strongly the AI prefers this option (not shown on the interactive page):

- `factor = 1`

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Traditions (1)

- [Supremacy Traditions Finished](https://www.stnewhorizons.org/ai/traditions/tr_supremacy_finish.md) (`tr_supremacy_finish`) - in: potential

---

[Policies index](https://www.stnewhorizons.org/ai/policies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

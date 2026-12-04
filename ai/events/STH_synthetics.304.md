# The Star Gazer

- **Type:** Event
- **ID:** `STH_synthetics.304`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.304](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.304)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Star Gazer (text key `STH_hero_mechanics.208.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_LaSirena` ([image](https://www.stnewhorizons.org/pictures/la_sirena.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Raffi has served loyally under Jean-Luc Picard for many years, becoming his new number one and whilst certain temptations always remain close to the surface, few have as keen an eye as Raffi for spotting suspicious activity. If 'J.L' believes she is ready to take the next step, perhaps a greater role in the fleet has been earned.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"raffaelamusiker"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Raffi.
2. They should remain in their post.

## Option 1 of 2: Recruit Raffi.

Button text key: `STH_hero_mechanics.208.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Raffaela Musiker
  - Gender: Female
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Militarist
  - Custom Catch Phrase: There Has To Be Something. Some Last, Desperate, Wild Solution.
  - Custom Description: Served under Admiral Jean-Luc Picard until the end of the Romulan Rescue effort, overcoming addiction and paranoia, but remaining a talented officer and intelligence operative.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Engineer
    - Trait: Unyielding
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"raffaelamusiker"*
    - Change Leader Portrait: Raffi Musiker
    - Hero Recruit Message: **yes**
    - Change Background Job: Intelligence Officer
    - **If the following is true:**
      - Has Tng Era Scenario: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2353
    - **If the following is true:**
      - Has Tng Era Scenario: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2353
- Set country flag *"raffaelamusiker_spawned"*
- *Log: "Raffi Spawned"*

### Flags set

`raffaelamusiker`, `raffaelamusiker_spawned`

## Option 2 of 2: They should remain in their post.

Button text key: `STH_hero_mechanics.201.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`)
- depth 9: [The Star Gazer](https://www.stnewhorizons.org/ai/events/STH_synthetics.304.md) (`STH_synthetics.304`) <- **this event**

## Flags set by this event

`raffaelamusiker`, `raffaelamusiker_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

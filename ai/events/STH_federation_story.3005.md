# STH_federation_story.3005

- **Type:** Event
- **ID:** `STH_federation_story.3005`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3005](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3005)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"vger_arrives_jupiter"* is set
- Fleet flag *"vger_probe_fleet"* is set
- **FROM:**
  - Has Carrier Flag: Sol Jupiter OR Star flag *"star_sol"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Jupiter
  - Remember this as target *"sol_jupiter_target"*
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - **If the following is true:**
    - **Not:** Has Special Project: Make contact with V'Ger
    - **Not:** Country flag *"vger_probe_crisis_resolved_peacefully"* is set
    - **Not:** Country flag *"vger_probe_crisis_resolved_forcefully"* is set
  - **Then do:**
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - **Pick a random owned fleet:**
        - **Where:**
          - The leader exists
          - Ship class is **Military Ship**
          - Is Fleet Idle: **yes**
        - Trigger event [STH_federation_story.3007](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) after 10 days
        - Set global flag *"vger_arrives_jupiter"*
    - **Otherwise:**
      - **Enable special project:**
        - Name: Make contact with V'Ger
        - Location: Event Target:Sol Jupiter Target
        - Owner: This
      - **If the following is true:**
        - **For any owned leader where:**
          - Leader Class: Legendary Leader
      - **Then do:**
        - **Enable special project:**
          - Name: Make contact with V'Ger
          - Location: Event Target:Sol Jupiter Target
          - Owner: This
      - Trigger event [STH_federation_story.3006](https://www.stnewhorizons.org/ai/events/STH_federation_story.3006.md) after 1 days
      - Set global flag *"vger_arrives_jupiter"*
- Trigger event [STH_federation_story.3005](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md) after 45 days (random delay up to 30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

## Triggered By (2)

Events that fire this event:

- [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md) - via its own effects (not a specific option)
- [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md) - from the event's own effects (not a specific option)
- [V'Ger at a standstill](https://www.stnewhorizons.org/ai/events/STH_federation_story.3006.md) (`STH_federation_story.3006`) - from the event's own effects (not a specific option)
- [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md) <- **this event**

## Flags set by this event

`vger_arrives_jupiter`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

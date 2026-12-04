# Zhat Vash - Mission Failure

- **Type:** Event
- **ID:** `STH_admonition.17`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.17](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - Mission Failure (text key `STH_admonition.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid5` ([image](https://www.stnewhorizons.org/pictures/theAndroid5.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Despite our most persuasive efforts the scientist is refusing to be moved from their interest in AI and before we could use our more hands on methods of convincing our operatives were disturbed by the local security forces. We managed to make a clean escape and our cover remains intact. It will be costly to make a reattempt or to end their life, but it could be done with the appropriate resources.

## Options (2)

1. Abandon the mission.
2. Dispose of the Scientist.

## Option 1 of 2: Abandon the mission.

Button text key: `STH_admonition.17.a`

### Effects

- **Target "zhat vash sci target country":**
  - Trigger event [STH_admonition.18](https://www.stnewhorizons.org/ai/events/STH_admonition.18.md) after 3 days
  - Remove country flag *"zhat_vash_sci_target_country"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"zhat_vash_sci_target_leader2"* is set
    - Remove leader flag *"zhat_vash_sci_target_leader2"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [Scientist approached by mysterious figure](https://www.stnewhorizons.org/ai/events/STH_admonition.18.md) (`STH_admonition.18`)

## Option 2 of 2: Dispose of the Scientist.

Button text key: `STH_admonition.17.b`

### Effects

- Large Plus Fixed Minerals Reward: **yes**
- **Target "zhat vash sci target country":**
  - Trigger event [STH_admonition.16](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) after 3 days
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"zhat_vash_sci_target_leader2"* is set
    - **Kill leader:**
      - Show Notification: **yes**

### Triggers events

- [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`)

## Triggered By (1)

Events that fire this event:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`) - via option 1 "Send an operative.", option 2 "Send an operative.", option 3 "Send an operative."

## Triggers (2)

Events this event fires:

- [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`) - from option 2
- [Scientist approached by mysterious figure](https://www.stnewhorizons.org/ai/events/STH_admonition.18.md) (`STH_admonition.18`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)
- depth 8: [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

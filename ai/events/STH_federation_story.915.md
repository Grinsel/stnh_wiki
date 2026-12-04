# Incoming Hail

- **Type:** Event
- **ID:** `STH_federation_story.915`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.915](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.915)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Incoming Hail (text key `STH_federation_story.915.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[Root.GetRulerTitle\], I am contacting you from the Genesis Project research station, forgive the intrusion but I must speak to you on an important matter. I must formally complain about the conduct of your Starfleet officers. As you know this projet, codenamed Genesis is a top secret highly important project to the United Federation of Planets and yet one of your ships is interfering with our operation.

You need to take action to allow us to continue our research undisturbed.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10000`
      - Leader flag *"carolmarcus"* is set
  - Remember this as target *"genesis_leader"*
- **Random Planet Within Border:**
  - **Where:**
    - Has Carrier Flag: Wok Planet
  - Remember this as target *"wok_planet2"*

## Options (4)

1. Refresh us on the Genesis Project.
2. Send a ship to investigate.
3. Send a Science Flagship.
4. We have more important things to focus on.

## Option 1 of 4: Refresh us on the Genesis Project.

Button text key: `STH_federation_story.915.a`

### Effects

- **Response text:** This is a top secret project investigating the unique effects of protomatter, the art of creating life from nothing.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Send a ship to investigate.

Button text key: `STH_federation_story.915.b`

### Effects

- **Enable special project:**
  - Name: Investigate Project Genesis
  - Location: Event Target:Wok Planet2

## Option 3 of 4: Send a Science Flagship.

Button text key: `STH_federation_story.915.d`

### Effects

- **Enable special project:**
  - Name: Investigate Project Genesis
  - Location: Event Target:Wok Planet2

## Option 4 of 4: We have more important things to focus on.

Button text key: `STH_federation_story.915.c`

## Triggered By (1)

Events that fire this event:

- [Contact lost with \[wok_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_story.903.md) (`STH_federation_story.903`) - via option 1 "Request an update shortly."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Contact lost with \[wok_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_story.903.md) (`STH_federation_story.903`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact lost with \[wok_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_story.903.md) (`STH_federation_story.903`)
- depth 1: [Incoming Hail](https://www.stnewhorizons.org/ai/events/STH_federation_story.915.md) (`STH_federation_story.915`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

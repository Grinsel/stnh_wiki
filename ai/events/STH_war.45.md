# Defector successfully retrieved

- **Type:** Event
- **ID:** `STH_war.45`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.45](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.45)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector successfully retrieved (text key `STH_war.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defectorRomulan` ([image](https://www.stnewhorizons.org/pictures/defectorRomulan.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our extraction team have successfully retrieved the scientist without being detected by the \[war_country_defector.GetName\], they are being treated by our doctors and should be ready to speak with us shortly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - **Set Timed Leader Flag:**
    - Flag: Sth War Scientist Leader Defector
    - `days = 400`
- **The owner:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:Defector Species
    - Name:
    - Gender: Male
    - +21 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Paranoid
      - Trait: Spark of Genius
      - Trait: Brutal Engineer
  - **The newly created leader:**
    - Remember this globally as target *"defectorLeader2"*

## Options (1)

1. Let's speak with him.

## Option 1 of 1: Let's speak with him.

Button text key: `STH_war.44.a`

### Effects

- **The owner:**
  - Trigger event [STH_war.47](https://www.stnewhorizons.org/ai/events/STH_war.47.md) after 1 days

### Triggers events

- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)

## Triggers (1)

Events this event fires:

- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`) <- **this event**
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Flags set by this event

`sth_war_scientist_leader_defector`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

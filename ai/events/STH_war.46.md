# Defector wishes to talk to us

- **Type:** Event
- **ID:** `STH_war.46`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.46](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Defector wishes to talk to us (text key `STH_war.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_war_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I humbly thank you for the rescue and extracting me. This war has gone on for too long and innocent lives are being put at risk, my work is being used to prolong the war effort and I cannot see my life's work used in this manner. Thank you for the assist.

## Options (4)

1. Why have you chosen now to defect?
2. How can you help us?
3. Please join our science team.
4. The intel you provide will aid us.

## Option 1 of 4: Why have you chosen now to defect?

Button text key: `STH_war.46.a`

### Effects

- **Response text:** I can no longer stand by and allow my research be used by my former government, it was designed to help people, but in the hands of the military it will only prolong the war.
- *Dialog only - no gameplay effects*

## Option 2 of 4: How can you help us?

Button text key: `STH_war.46.b`

### Effects

- **Response text:** Despite my defection I am a loyal to my people, and will not see them hurt. I can provide intel and research or I will join your science roster, However I will not take up arms against my own people.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Please join our science team.

Button text key: `STH_war.46.c`

### Effects

- **The owner:**
  - Set country flag *"sth_war_defector_join"*
- Trigger event [STH_war.48](https://www.stnewhorizons.org/ai/events/STH_war.48.md) after 3 days

### Triggers events

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)

### Flags set

`sth_war_defector_join`

## Option 4 of 4: The intel you provide will aid us.

Button text key: `STH_war.46.d`

### Effects

- **The owner:**
  - Set country flag *"sth_war_defector_intel"*
- Trigger event [STH_war.49](https://www.stnewhorizons.org/ai/events/STH_war.49.md) after 3 days

### Triggers events

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)

### Flags set

`sth_war_defector_intel`

## Triggered By (1)

Events that fire this event:

- [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`) - via option 1 "Let's speak with him."

## Triggers (2)

Events this event fires:

- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`) - from option 3
- [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`) - from option 4

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`) <- **this event**
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Flags set by this event

`sth_war_defector_intel`, `sth_war_defector_join`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

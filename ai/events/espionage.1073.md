# Extorted for Espionage

- **Type:** Event
- **ID:** `espionage.1073`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1073](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1073)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Extorted for Espionage (text key `espionage.1073.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

Our recent targets of espionage, the \[from.GetName\], have caught us in the act and demanded political favors. In doing so, they have agreed not to expose our covert actions to the wider galaxy.

It's possible that no actual evidence backs up their claims - the accusation alone could cause us enough damage anyway. Whatever their motivation is, the \[from.GetName\] have claimed political leverage on us.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

### Effects

- Apply opinion modifier *"opinion_blackmailed_espionage"* towards The source

## Triggered By (1)

Events that fire this event:

- [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`) - via option 3 "Let them buy our silence in this matter."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Extorted for Espionage](https://www.stnewhorizons.org/ai/events/espionage.1073.md) (`espionage.1073`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

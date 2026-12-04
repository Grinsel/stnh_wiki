# Division 14

- **Type:** Event
- **ID:** `STH_traditions.86`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.86](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.86)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Division 14 (text key `STH_traditions.86.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

The Osler-type Federation starship was in use by Division 14 in the early 2380s. This ship type was smaller than California-class in size, and capable of atmospheric entry and landing. The Osler had a black hull with a darkened interior and was typically used in circumstances where a classically designed Federation ship would draw too much attention.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"starfleet_osler_unlocked"* is set
  - Has researched **Division 14**
- **All of:**
  - Has Active Tradition: The Art of Observation OR Has adopted tradition **The Art of Observation**
  - Has researched **Galaxy Project Design Principles**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starfleet_osler_unlocked"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Add Research Option: Division 14

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`starfleet_osler_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

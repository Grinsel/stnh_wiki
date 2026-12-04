# Voidworms

- **Type:** Event
- **ID:** `grand_archive.2006`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.2006](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.2006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** Voidworms (text key `grand_archive.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_unidentified_voidworms` ([image](https://www.stnewhorizons.org/pictures/unidentified_voidworms.webp))
- **Source file:** `grand_archive_events.txt`

## Description

We have discovered that the far-reaching signals originate from a simple spaceborne organism we have taken to calling "Voidworms". It appears that the galaxy is riddled with these creatures. From the varying wavelengths of the signals, we have determined that the creatures develop through several stages of growth before reaching final maturity. Though they do not appear outwardly aggressive, their patterns of communication indicate coordination on a galactic scale.

## Trigger Conditions

The event can only fire if:

- Target "voidworms country" exists
- **Not:** Has communications with Target "voidworms country"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Voidworms Country

## Options (2)

1. Easy prey.
2. Fascinating creatures.

## Option 1 of 2: Easy prey.

Button text key: `story.101.aa`

### Effects

- Apply modifier **"Voidworms Hunter"** for -1 days
- Increase Hunted Fauna Count: **yes**

## Option 2 of 2: Fascinating creatures.

Button text key: `story.101.bb`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Trigger event [grand_archive.200](https://www.stnewhorizons.org/ai/events/grand_archive.200.md) after 30 days

## Triggers (1)

Events this event fires:

- [`grand_archive.200`](https://www.stnewhorizons.org/ai/events/grand_archive.200.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Voidworms](https://www.stnewhorizons.org/ai/events/grand_archive.2006.md) (`grand_archive.2006`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Voidworms](https://www.stnewhorizons.org/ai/events/grand_archive.2006.md) (`grand_archive.2006`) <- **this event**
- depth 1: [`grand_archive.200`](https://www.stnewhorizons.org/ai/events/grand_archive.200.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
